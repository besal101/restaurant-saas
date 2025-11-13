"use client";

import React, { useState, useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import { toast } from "sonner";
import { useActiveRestaurant } from "@/context/restaurant-context";
import { trpc } from "@/utils/trpc";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Plus } from "lucide-react";
import Loader from "@/components/loader";
import { useRouter } from "next/navigation";
import CategorySection from "@/components/menu/category-section";
import CreateCategoryDialog from "@/components/menu/create-category-dialog";
import CreateMenuItemDialog from "@/components/menu/create-menu-item-dialog";

export default function MenuManagerPageClient() {
  const router = useRouter();
  const { activeRestaurantId, isLoading: restaurantLoading } =
    useActiveRestaurant();

  const [showCreateCategoryDialog, setShowCreateCategoryDialog] =
    useState(false);
  const [showCreateMenuItemDialog, setShowCreateMenuItemDialog] =
    useState(false);

  if (restaurantLoading || !activeRestaurantId) {
    return (
      <div className="flex items-center justify-center h-96">
        <Loader />
      </div>
    );
  }

  const { data: categoriesData, isLoading: categoriesLoading } = useQuery(
    trpc.category.list.queryOptions({
      restaurantId: activeRestaurantId,
      limit: 100,
      active: true,
    })
  );

  const { data: menuItemsData, isLoading: menuItemsLoading } = useQuery(
    trpc.menuItem.list.queryOptions({
      restaurantId: activeRestaurantId,
      limit: 200,
      active: true,
    })
  );

  const categories = categoriesData?.data || [];
  const menuItems = menuItemsData?.data || [];

  // Group menu items by category
  const itemsByCategory = useMemo(() => {
    const grouped: Record<string, (typeof menuItems)[0][]> = {};

    // Create entry for uncategorized
    grouped["uncategorized"] = [];

    // Create entries for each category
    categories.forEach((cat) => {
      grouped[cat.id] = [];
    });

    // Distribute items
    menuItems.forEach((item) => {
      if (item.categoryId) {
        if (grouped[item.categoryId]) {
          grouped[item.categoryId].push(item);
        }
      } else {
        grouped["uncategorized"].push(item);
      }
    });

    return grouped;
  }, [categories, menuItems]);

  const isLoading = categoriesLoading || menuItemsLoading;

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-96">
        <Loader />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Menu Management</h1>
          <p className="text-muted-foreground mt-2">
            Manage your menu categories and items
          </p>
        </div>
        <div className="flex gap-2">
          <Button
            onClick={() => setShowCreateCategoryDialog(true)}
            variant="outline"
          >
            <Plus className="mr-2 h-4 w-4" />
            Add Category
          </Button>
          <Button onClick={() => setShowCreateMenuItemDialog(true)}>
            <Plus className="mr-2 h-4 w-4" />
            Add Item
          </Button>
        </div>
      </div>

      {/* No categories */}
      {categories.length === 0 && menuItems.length === 0 ? (
        <Card className="border-dashed">
          <CardContent className="pt-6">
            <div className="text-center">
              <p className="text-muted-foreground mb-4">
                No menu items or categories yet. Start by creating a category.
              </p>
              <Button onClick={() => setShowCreateCategoryDialog(true)}>
                Create First Category
              </Button>
            </div>
          </CardContent>
        </Card>
      ) : (
        /* Categories and items */
        <div className="space-y-4">
          {/* Uncategorized items */}
          {itemsByCategory["uncategorized"].length > 0 && (
            <CategorySection
              categoryId="uncategorized"
              categoryName="Uncategorized"
              items={itemsByCategory["uncategorized"]}
              onAddItem={() => setShowCreateMenuItemDialog(true)}
            />
          )}

          {/* Categorized items */}
          {categories.map((category) => (
            <CategorySection
              key={category.id}
              categoryId={category.id}
              categoryName={category.name}
              categoryDescription={category.description}
              items={itemsByCategory[category.id] || []}
              onAddItem={() => setShowCreateMenuItemDialog(true)}
              isCategory={true}
            />
          ))}
        </div>
      )}

      {/* Dialogs */}
      <CreateCategoryDialog
        open={showCreateCategoryDialog}
        onOpenChange={setShowCreateCategoryDialog}
        restaurantId={activeRestaurantId}
      />

      <CreateMenuItemDialog
        open={showCreateMenuItemDialog}
        onOpenChange={setShowCreateMenuItemDialog}
        restaurantId={activeRestaurantId}
        categories={categories}
      />
    </div>
  );
}
