"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { trpc } from "@/utils/trpc";

interface RestaurantContextType {
  activeRestaurantId: string | null;
  setActiveRestaurantId: (id: string | null) => void;
  restaurants: Array<{ id: string; name: string; city?: string | null }>;
  isLoading: boolean;
}

const RestaurantContext = createContext<RestaurantContextType | undefined>(
  undefined
);

export function RestaurantProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [activeRestaurantId, setActiveRestaurantId] = useState<string | null>(
    null
  );

  const { data: restaurantsData, isLoading } = useQuery(
    trpc.restaurant.list.queryOptions({
      page: 1,
      limit: 10,
      active: true,
    })
  );

  const restaurants = restaurantsData?.data || [];

  useEffect(() => {
    if (restaurants.length > 0 && !activeRestaurantId) {
      setActiveRestaurantId(restaurants[0].id);
    }
  }, [restaurants, activeRestaurantId]);

  return (
    <RestaurantContext.Provider
      value={{
        activeRestaurantId,
        setActiveRestaurantId,
        restaurants,
        isLoading,
      }}
    >
      {children}
    </RestaurantContext.Provider>
  );
}

export function useActiveRestaurant() {
  const context = useContext(RestaurantContext);
  if (!context) {
    throw new Error(
      "useActiveRestaurant must be used within RestaurantProvider"
    );
  }
  return context;
}
