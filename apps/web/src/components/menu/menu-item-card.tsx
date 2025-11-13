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
import { Button } from "@/components/ui/button";
import { Edit, Trash2 } from "lucide-react";
import EditMenuItemDialog from "./edit-menu-item-dialog";
import DeleteMenuItemDialog from "./delete-menu-item-dialog";

interface MenuItemCardProps {
  item: {
    id: string;
    name: string;
    description?: string | null;
    price: string;
    image?: string | null;
    active: boolean;
    inStock: boolean;
  };
}

export default function MenuItemCard({ item }: MenuItemCardProps) {
  const [showEditDialog, setShowEditDialog] = useState(false);
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);

  const formatPrice = (price: string | number) => {
    const numPrice =
      typeof price === "string" ? parseFloat(price) : price;
    return `$${numPrice.toFixed(2)}`;
  };

  return (
    <>
      <Card className="relative overflow-hidden">
        {item.image && (
          <div className="w-full h-48 bg-muted overflow-hidden">
            <img
              src={item.image}
              alt={item.name}
              className="w-full h-full object-cover"
            />
          </div>
        )}
        <CardHeader className="pb-2">
          <div className="flex items-start justify-between gap-2">
            <div className="flex-1">
              <CardTitle className="text-lg">{item.name}</CardTitle>
              <div className="mt-2 flex gap-2">
                {!item.active && (
                  <Badge variant="outline" className="bg-gray-100">
                    Inactive
                  </Badge>
                )}
                {!item.inStock && (
                  <Badge variant="destructive">Out of Stock</Badge>
                )}
              </div>
            </div>
          </div>
          {item.description && (
            <CardDescription className="mt-2 text-sm line-clamp-2">
              {item.description}
            </CardDescription>
          )}
        </CardHeader>
        <CardContent>
          <div className="flex items-end justify-between">
            <div className="text-2xl font-bold">
              {formatPrice(item.price)}
            </div>
            <div className="flex gap-2">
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
            </div>
          </div>
        </CardContent>
      </Card>

      <EditMenuItemDialog
        open={showEditDialog}
        onOpenChange={setShowEditDialog}
        itemId={item.id}
      />

      <DeleteMenuItemDialog
        open={showDeleteDialog}
        onOpenChange={setShowDeleteDialog}
        itemId={item.id}
        itemName={item.name}
      />
    </>
  );
}
