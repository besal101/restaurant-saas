"use client";

import { useContext } from "react";
import { ActiveRestaurantContext } from "@/components/active-restaurant-provider";

export function useActiveRestaurant() {
  const context = useContext(ActiveRestaurantContext);

  if (context === undefined) {
    throw new Error(
      "useActiveRestaurant must be used within an ActiveRestaurantProvider"
    );
  }

  return context;
}
