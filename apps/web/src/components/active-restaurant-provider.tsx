"use client";

import React, { createContext, useEffect, useState } from "react";
import type { ReactNode } from "react";
import { useQuery } from "@tanstack/react-query";
import { trpc } from "@/utils/trpc";

interface Restaurant {
  id: string;
  name: string;
  description?: string | null;
  address?: string | null;
  city?: string | null;
  state?: string | null;
  zipCode?: string | null;
  country?: string | null;
  phone?: string | null;
  email?: string | null;
  website?: string | null;
  logo?: string | null;
  active: boolean;
  ownerId: string;
  createdAt: Date | string;
  updatedAt: Date | string;
}

interface ActiveRestaurantContextType {
  restaurants: Restaurant[];
  activeRestaurantId: string | null;
  setActiveRestaurantId: (id: string) => void;
  isLoading: boolean;
}

export const ActiveRestaurantContext = createContext<
  ActiveRestaurantContextType | undefined
>(undefined);

export function ActiveRestaurantProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [activeRestaurantId, setActiveRestaurantIdState] = useState<
    string | null
  >(null);

  // Fetch restaurants
  const { data: restaurantsData, isLoading } = useQuery(
    trpc.restaurant.list.queryOptions({
      page: 1,
      limit: 10,
      active: true,
    })
  );

  const restaurants = (restaurantsData?.data || []) as Restaurant[];

  // Initialize activeRestaurantId from first restaurant or localStorage
  useEffect(() => {
    if (restaurants.length > 0 && !activeRestaurantId) {
      // Try to restore from localStorage first
      const stored = localStorage.getItem("activeRestaurantId");
      if (stored && restaurants.some((r) => r.id === stored)) {
        setActiveRestaurantIdState(stored);
      } else {
        // Default to first restaurant
        setActiveRestaurantIdState(restaurants[0].id);
        localStorage.setItem("activeRestaurantId", restaurants[0].id);
      }
    }
  }, [restaurants, activeRestaurantId]);

  const handleSetActiveRestaurantId = (id: string) => {
    setActiveRestaurantIdState(id);
    localStorage.setItem("activeRestaurantId", id);
  };

  return (
    <ActiveRestaurantContext.Provider
      value={{
        restaurants,
        activeRestaurantId,
        setActiveRestaurantId: handleSetActiveRestaurantId,
        isLoading,
      }}
    >
      {children}
    </ActiveRestaurantContext.Provider>
  );
}
