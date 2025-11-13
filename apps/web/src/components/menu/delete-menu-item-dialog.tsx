"use client";

import React from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { trpcClient } from "@/utils/trpc";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";

interface DeleteMenuItemDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  itemId: string;
  itemName: string;
}

export default function DeleteMenuItemDialog({
  open,
  onOpenChange,
  itemId,
  itemName,
}: DeleteMenuItemDialogProps) {
  const queryClient = useQueryClient();

  const deleteMenuItemMutation = useMutation({
    mutationFn: async () => {
      return trpcClient.menuItem.delete.mutate({ id: itemId });
    },
    onSuccess: () => {
      toast.success("Menu item deleted successfully");
      onOpenChange(false);
      queryClient.invalidateQueries({
        queryKey: ["trpc.menuItem.list"],
      });
    },
    onError: (error: any) => {
      toast.error(error?.message || "Failed to delete menu item");
    },
  });

  return (
    <AlertDialog open={open} onOpenChange={onOpenChange}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Delete Menu Item</AlertDialogTitle>
          <AlertDialogDescription>
            Are you sure you want to delete "{itemName}"? This action cannot be undone.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <div className="flex justify-end gap-2">
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <AlertDialogAction
            onClick={() => deleteMenuItemMutation.mutate()}
            disabled={deleteMenuItemMutation.isPending}
            className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
          >
            {deleteMenuItemMutation.isPending ? "Deleting..." : "Delete"}
          </AlertDialogAction>
        </div>
      </AlertDialogContent>
    </AlertDialog>
  );
}
