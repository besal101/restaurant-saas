"use client";

import React, { useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import MenuItemCard from "./menu-item-card";
import { Button } from "@/components/ui/button";
import { Plus, Edit, Trash2 } from "lucide-react";
import EditCategoryDialog from "./edit-category-dialog";
import DeleteCategoryDialog from "./delete-category-dialog";

interface CategorySectionProps {
  categoryId: string;
  categoryName: string;
  categoryDescription?: string | null;
  items: Array<{
    id: string;
    name: string;
    description?: string | null;
    price: string;
    image?: string | null;
    active: boolean;
    inStock: boolean;
  }>;
  onAddItem: () => void;
  isCategory?: boolean;
}

export default function CategorySection({
  categoryId,
  categoryName,
  categoryDescription,
  items,
  onAddItem,
  isCategory,
}: CategorySectionProps) {
  const [showEditDialog, setShowEditDialog] = useState(false);
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);

  return (
    <>
      <Card>
        <CardHeader className="pb-3">
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <CardTitle className="flex items-center gap-2">
                {categoryName}
                {isCategory && (
                  <Badge variant="secondary">
                    {items.length} item{items.length !== 1 ? "s" : ""}
                  </Badge>
                )}
              </CardTitle>
              {categoryDescription && (
                <CardDescription className="mt-2">
                  {categoryDescription}
                </CardDescription>
              )}
            </div>
            <div className="flex gap-1 ml-2">
              <Button
                size="sm"
                variant="outline"
                onClick={onAddItem}
              >
                <Plus className="h-4 w-4" />
              </Button>
              {isCategory && (
                <>
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => setShowEditDialog(true)}
                  >
                    <Edit className="h-4 w-4" />
                  </Button>
                  <Button
                    size="sm"
                    variant="ghost"
                    className="text-destructive hover:text-destructive"
                    onClick={() => setShowDeleteDialog(true)}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </>
              )}
            </div>
          </div>
        </CardHeader>
      <CardContent>
        {items.length === 0 ? (
          <div className="text-center py-8">
            <p className="text-muted-foreground">
              No items in this {categoryId === "uncategorized" ? "section" : "category"}
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {items.map((item) => (
              <MenuItemCard key={item.id} item={item} />
            ))}
          </div>
        )}
      </CardContent>
    </Card>

    {isCategory && (
      <>
        <EditCategoryDialog
          open={showEditDialog}
          onOpenChange={setShowEditDialog}
          categoryId={categoryId}
        />

        <DeleteCategoryDialog
          open={showDeleteDialog}
          onOpenChange={setShowDeleteDialog}
          categoryId={categoryId}
          categoryName={categoryName}
        />
      </>
    )}
  </>
  );
}
