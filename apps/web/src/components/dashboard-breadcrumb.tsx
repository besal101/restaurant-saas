"use client";

import * as React from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";

interface BreadcrumbItem {
  label: string;
  href?: string;
}

const routeLabels: Record<string, string> = {
  dashboard: "Dashboard",
  menu: "Menu",
  category: "Category",
  create: "Create",
  edit: "Edit",
};

export function DashboardBreadcrumb() {
  const pathname = usePathname();

  // Parse the pathname to generate breadcrumb items
  const generateBreadcrumbs = (): BreadcrumbItem[] => {
    const segments = pathname.split("/").filter(Boolean);
    const breadcrumbs: BreadcrumbItem[] = [];

    // Always start with Dashboard
    if (segments.length === 0 || segments[0] !== "dashboard") {
      return [{ label: "Dashboard", href: "/dashboard" }];
    }

    // Add Dashboard as first item
    breadcrumbs.push({ label: "Dashboard", href: "/dashboard" });

    // Process remaining segments
    for (let i = 1; i < segments.length; i++) {
      const segment = segments[i];
      const label =
        routeLabels[segment] ||
        segment.charAt(0).toUpperCase() + segment.slice(1);

      // Build href up to current segment
      const href = `/${segments.slice(0, i + 1).join("/")}`;

      // Last item doesn't have href (it's the current page)
      if (i === segments.length - 1) {
        breadcrumbs.push({ label });
      } else {
        breadcrumbs.push({ label, href });
      }
    }

    return breadcrumbs;
  };

  const breadcrumbs = generateBreadcrumbs();

  if (breadcrumbs.length === 0) {
    return null;
  }

  return (
    <Breadcrumb>
      <BreadcrumbList>
        {breadcrumbs.map((item, index) => (
          <React.Fragment key={index}>
            {index > 0 && <BreadcrumbSeparator className="hidden md:block" />}
            <BreadcrumbItem className={index === 0 ? "hidden md:block" : ""}>
              {item.href ? (
                <BreadcrumbLink asChild>
                  <Link href={item.href as any}>{item.label}</Link>
                </BreadcrumbLink>
              ) : (
                <BreadcrumbPage>{item.label}</BreadcrumbPage>
              )}
            </BreadcrumbItem>
          </React.Fragment>
        ))}
      </BreadcrumbList>
    </Breadcrumb>
  );
}
