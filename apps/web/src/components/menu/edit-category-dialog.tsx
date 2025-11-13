"use client";

import React from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { useForm } from "@tanstack/react-form";
import { zodValidator } from "@tanstack/zod-form-adapter";
import { createCategoryFormSchema } from "@pos/api/schemas/category.schema";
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
import Loader from "@/components/loader";

interface EditCategoryDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  categoryId: string;
}

export default function EditCategoryDialog({
  open,
  onOpenChange,
  categoryId,
}: EditCategoryDialogProps) {
  const queryClient = useQueryClient();

  const { data: categoryData, isLoading } = useQuery(
    trpc.category.getById.queryOptions({ id: categoryId })
  );

  const category = categoryData;

  const updateCategoryMutation = useMutation({
    mutationFn: async (data: {
      name?: string;
      description?: string;
      image?: string;
    }) => {
      return trpcClient.category.update.mutate({
        id: categoryId,
        ...data,
      });
    },
    onSuccess: () => {
      toast.success("Category updated successfully");
      onOpenChange(false);
      queryClient.invalidateQueries({
        queryKey: ["trpc.category.list"],
      });
      queryClient.invalidateQueries({
        queryKey: ["trpc.category.getById"],
      });
    },
    onError: (error: any) => {
      toast.error(error?.message || "Failed to update category");
    },
  });

  const form = useForm({
    defaultValues: {
      name: category?.name || "",
      description: category?.description || "",
      image: category?.image || "",
    },
    onSubmit: async ({ value }) => {
      await updateCategoryMutation.mutateAsync(value);
    },
    validatorAdapter: zodValidator(),
    validators: {
      onChange: createCategoryFormSchema,
    },
  });

  React.useEffect(() => {
    if (category && open) {
      form.setFieldValue("name", category.name);
      form.setFieldValue("description", category.description || "");
      form.setFieldValue("image", category.image || "");
    }
  }, [category, open]);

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

  if (!category) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>Edit Category</DialogTitle>
          <DialogDescription>
            Update the category details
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
                <Label htmlFor="name">Category Name *</Label>
                <Input
                  id="name"
                  placeholder="e.g., Appetizers, Main Courses"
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
                  placeholder="Optional description for this category"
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
              disabled={updateCategoryMutation.isPending}
            >
              {updateCategoryMutation.isPending
                ? "Updating..."
                : "Update Category"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
