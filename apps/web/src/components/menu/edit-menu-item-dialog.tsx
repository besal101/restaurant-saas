"use client";

import React from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { useForm } from "@tanstack/react-form";
import { zodValidator } from "@tanstack/zod-form-adapter";
import { createMenuItemFormSchema } from "@pos/api/schemas/menu-item.schema";
import { trpc, trpcClient } from "@/utils/trpc";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import Loader from "@/components/loader";

interface EditMenuItemDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  itemId: string;
}

export default function EditMenuItemDialog({
  open,
  onOpenChange,
  itemId,
}: EditMenuItemDialogProps) {
  const queryClient = useQueryClient();

  const { data: itemData, isLoading } = useQuery(
    trpc.menuItem.getById.queryOptions({ id: itemId })
  );

  const item = itemData;

  const { data: categoriesData } = useQuery(
    trpc.category.list.queryOptions({
      restaurantId: item?.restaurantId || "",
      limit: 100,
    })
  );

  const categories = categoriesData?.data || [];

  const updateMenuItemMutation = useMutation({
    mutationFn: async (data: {
      name?: string;
      description?: string;
      price?: string | number;
      cost?: string | number;
      sku?: string;
      categoryId?: string;
      image?: string;
      active?: boolean;
      inStock?: boolean;
    }) => {
      return trpcClient.menuItem.update.mutate({
        id: itemId,
        ...data,
        price: data.price ? String(data.price) : undefined,
        cost: data.cost ? String(data.cost) : undefined,
      });
    },
    onSuccess: () => {
      toast.success("Menu item updated successfully");
      onOpenChange(false);
      queryClient.invalidateQueries({
        queryKey: ["trpc.menuItem.list"],
      });
      queryClient.invalidateQueries({
        queryKey: ["trpc.menuItem.getById"],
      });
    },
    onError: (error: any) => {
      toast.error(error?.message || "Failed to update menu item");
    },
  });

  const form = useForm({
    defaultValues: {
      name: item?.name || "",
      description: item?.description || "",
      price: item?.price || "",
      cost: item?.cost || "",
      sku: item?.sku || "",
      categoryId: item?.categoryId || "",
      image: item?.image || "",
      active: item?.active ?? true,
      inStock: item?.inStock ?? true,
    },
    onSubmit: async ({ value }) => {
      await updateMenuItemMutation.mutateAsync(value);
    },
    validatorAdapter: zodValidator(),
    validators: {
      onChange: createMenuItemFormSchema,
    },
  });

  React.useEffect(() => {
    if (item && open) {
      form.setFieldValue("name", item.name);
      form.setFieldValue("description", item.description || "");
      form.setFieldValue("price", item.price);
      form.setFieldValue("cost", item.cost || "");
      form.setFieldValue("sku", item.sku || "");
      form.setFieldValue("categoryId", item.categoryId || "");
      form.setFieldValue("image", item.image || "");
      form.setFieldValue("active", item.active);
      form.setFieldValue("inStock", item.inStock);
    }
  }, [item, open]);

  if (isLoading) {
    return (
      <Dialog open={open} onOpenChange={onOpenChange}>
        <DialogContent>
          <div className="flex items-center justify-center p-4">
            <Loader />
          </div>
        </DialogContent>
      </Dialog>
    );
  }

  if (!item) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[600px] max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Edit Menu Item</DialogTitle>
          <DialogDescription>
            Update the item details
          </DialogDescription>
        </DialogHeader>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            form.handleSubmit();
          }}
          className="space-y-4"
        >
          <form.Field
            name="name"
            children={(field) => (
              <div className="space-y-2">
                <Label htmlFor="name">Item Name *</Label>
                <Input
                  id="name"
                  placeholder="e.g., Grilled Salmon"
                  value={field.state.value}
                  onChange={(e) => field.handleChange(e.target.value)}
                  onBlur={field.handleBlur}
                />
                {field.state.meta.errors && (
                  <p className="text-sm text-destructive">
                    {field.state.meta.errors[0]}
                  </p>
                )}
              </div>
            )}
          />

          <form.Field
            name="description"
            children={(field) => (
              <div className="space-y-2">
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  placeholder="Optional description"
                  value={field.state.value}
                  onChange={(e) => field.handleChange(e.target.value)}
                  onBlur={field.handleBlur}
                  rows={3}
                />
                {field.state.meta.errors && (
                  <p className="text-sm text-destructive">
                    {field.state.meta.errors[0]}
                  </p>
                )}
              </div>
            )}
          />

          <div className="grid grid-cols-2 gap-4">
            <form.Field
              name="price"
              children={(field) => (
                <div className="space-y-2">
                  <Label htmlFor="price">Price *</Label>
                  <Input
                    id="price"
                    type="number"
                    step="0.01"
                    min="0"
                    placeholder="0.00"
                    value={field.state.value}
                    onChange={(e) => field.handleChange(e.target.value)}
                    onBlur={field.handleBlur}
                  />
                  {field.state.meta.errors && (
                    <p className="text-sm text-destructive">
                      {field.state.meta.errors[0]}
                    </p>
                  )}
                </div>
              )}
            />

            <form.Field
              name="cost"
              children={(field) => (
                <div className="space-y-2">
                  <Label htmlFor="cost">Cost (Optional)</Label>
                  <Input
                    id="cost"
                    type="number"
                    step="0.01"
                    min="0"
                    placeholder="0.00"
                    value={field.state.value}
                    onChange={(e) => field.handleChange(e.target.value)}
                    onBlur={field.handleBlur}
                  />
                  {field.state.meta.errors && (
                    <p className="text-sm text-destructive">
                      {field.state.meta.errors[0]}
                    </p>
                  )}
                </div>
              )}
            />
          </div>

          <form.Field
            name="categoryId"
            children={(field) => (
              <div className="space-y-2">
                <Label htmlFor="categoryId">Category</Label>
                <Select
                  value={field.state.value || ""}
                  onValueChange={(value) =>
                    field.handleChange(value === "" ? undefined : value)
                  }
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select a category (optional)" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="">Uncategorized</SelectItem>
                    {categories.map((cat) => (
                      <SelectItem key={cat.id} value={cat.id}>
                        {cat.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {field.state.meta.errors && (
                  <p className="text-sm text-destructive">
                    {field.state.meta.errors[0]}
                  </p>
                )}
              </div>
            )}
          />

          <form.Field
            name="sku"
            children={(field) => (
              <div className="space-y-2">
                <Label htmlFor="sku">SKU (Optional)</Label>
                <Input
                  id="sku"
                  placeholder="Stock keeping unit"
                  value={field.state.value}
                  onChange={(e) => field.handleChange(e.target.value)}
                  onBlur={field.handleBlur}
                />
                {field.state.meta.errors && (
                  <p className="text-sm text-destructive">
                    {field.state.meta.errors[0]}
                  </p>
                )}
              </div>
            )}
          />

          <form.Field
            name="image"
            children={(field) => (
              <div className="space-y-2">
                <Label htmlFor="image">Image URL</Label>
                <Input
                  id="image"
                  type="url"
                  placeholder="https://example.com/image.jpg"
                  value={field.state.value}
                  onChange={(e) => field.handleChange(e.target.value)}
                  onBlur={field.handleBlur}
                />
                {field.state.meta.errors && (
                  <p className="text-sm text-destructive">
                    {field.state.meta.errors[0]}
                  </p>
                )}
              </div>
            )}
          />

          <div className="grid grid-cols-2 gap-4">
            <form.Field
              name="active"
              children={(field) => (
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="active"
                    checked={field.state.value}
                    onCheckedChange={(checked) =>
                      field.handleChange(Boolean(checked))
                    }
                  />
                  <Label htmlFor="active" className="font-normal">
                    Active
                  </Label>
                </div>
              )}
            />

            <form.Field
              name="inStock"
              children={(field) => (
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="inStock"
                    checked={field.state.value}
                    onCheckedChange={(checked) =>
                      field.handleChange(Boolean(checked))
                    }
                  />
                  <Label htmlFor="inStock" className="font-normal">
                    In Stock
                  </Label>
                </div>
              )}
            />
          </div>

          <div className="flex justify-end gap-2 pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={updateMenuItemMutation.isPending}
            >
              {updateMenuItemMutation.isPending
                ? "Updating..."
                : "Update Item"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
