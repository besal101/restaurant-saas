"use client";

import { useForm } from "@tanstack/react-form";
import { useMutation } from "@tanstack/react-query";
import { toast } from "sonner";
import z from "zod";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "./ui/card";
import { queryClient, trpcClient } from "@/utils/trpc";
import { useRouter } from "next/navigation";

interface CreateRestaurantModalProps {
  onSuccess?: () => void;
  onSkip?: () => void;
}

export default function CreateRestaurantModal({
  onSuccess,
  onSkip,
}: CreateRestaurantModalProps) {
  const router = useRouter();
  const createRestaurant = useMutation({
    mutationFn: async (data: {
      name: string;
      description?: string;
      address?: string;
      city?: string;
      state?: string;
      zipCode?: string;
      country?: string;
      phone?: string;
      email?: string;
      website?: string;
    }) => {
      return await trpcClient.restaurant.create.mutate(data);
    },
  });

  const form = useForm({
    defaultValues: {
      name: "",
      description: "",
      address: "",
      city: "",
      state: "",
      zipCode: "",
      country: "",
      phone: "",
      email: "",
      website: "",
    },
    onSubmit: async ({ value }) => {
      try {
        await createRestaurant.mutateAsync({
          name: value.name,
          description: value.description || undefined,
          address: value.address || undefined,
          city: value.city || undefined,
          state: value.state || undefined,
          zipCode: value.zipCode || undefined,
          country: value.country || undefined,
          phone: value.phone || undefined,
          email: value.email || undefined,
          website: value.website || undefined,
        });
        await queryClient.invalidateQueries();
        toast.success("Restaurant created successfully!");
        if (onSuccess) {
          onSuccess();
        } else {
          router.push("/dashboard");
        }
      } catch (error: unknown) {
        const errorMessage =
          error instanceof Error
            ? error.message
            : "Failed to create restaurant";
        toast.error(errorMessage);
      }
    },
    validators: {
      onSubmit: z.object({
        name: z.string().min(1, "Restaurant name is required"),
        description: z.string(),
        address: z.string(),
        city: z.string(),
        state: z.string(),
        zipCode: z.string(),
        country: z.string(),
        phone: z.string(),
        email: z.string().email("Invalid email address").or(z.literal("")),
        website: z.string().url("Invalid URL").or(z.literal("")),
      }),
    },
  });

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
      <Card className="w-full max-w-2xl max-h-[90vh] overflow-y-auto mx-4">
        <CardHeader>
          <CardTitle>Create Your Restaurant</CardTitle>
          <CardDescription>
            Get started by creating your first restaurant. You can add more
            later.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              e.stopPropagation();
              form.handleSubmit();
            }}
            className="space-y-4"
          >
            <div>
              <form.Field name="name">
                {(field) => (
                  <div className="space-y-2">
                    <Label htmlFor={field.name}>
                      Restaurant Name <span className="text-red-500">*</span>
                    </Label>
                    <Input
                      id={field.name}
                      name={field.name}
                      value={field.state.value}
                      onBlur={field.handleBlur}
                      onChange={(e) => field.handleChange(e.target.value)}
                      placeholder="My Restaurant"
                    />
                    {field.state.meta.errors.map((error) => (
                      <p key={error?.message} className="text-red-500 text-sm">
                        {error?.message}
                      </p>
                    ))}
                  </div>
                )}
              </form.Field>
            </div>

            <div>
              <form.Field name="description">
                {(field) => (
                  <div className="space-y-2">
                    <Label htmlFor={field.name}>Description</Label>
                    <Input
                      id={field.name}
                      name={field.name}
                      value={field.state.value}
                      onBlur={field.handleBlur}
                      onChange={(e) => field.handleChange(e.target.value)}
                      placeholder="A brief description of your restaurant"
                    />
                  </div>
                )}
              </form.Field>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <form.Field name="address">
                  {(field) => (
                    <div className="space-y-2">
                      <Label htmlFor={field.name}>Address</Label>
                      <Input
                        id={field.name}
                        name={field.name}
                        value={field.state.value}
                        onBlur={field.handleBlur}
                        onChange={(e) => field.handleChange(e.target.value)}
                        placeholder="123 Main St"
                      />
                    </div>
                  )}
                </form.Field>
              </div>

              <div>
                <form.Field name="city">
                  {(field) => (
                    <div className="space-y-2">
                      <Label htmlFor={field.name}>City</Label>
                      <Input
                        id={field.name}
                        name={field.name}
                        value={field.state.value}
                        onBlur={field.handleBlur}
                        onChange={(e) => field.handleChange(e.target.value)}
                        placeholder="New York"
                      />
                    </div>
                  )}
                </form.Field>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <form.Field name="state">
                  {(field) => (
                    <div className="space-y-2">
                      <Label htmlFor={field.name}>State</Label>
                      <Input
                        id={field.name}
                        name={field.name}
                        value={field.state.value}
                        onBlur={field.handleBlur}
                        onChange={(e) => field.handleChange(e.target.value)}
                        placeholder="NY"
                      />
                    </div>
                  )}
                </form.Field>
              </div>

              <div>
                <form.Field name="zipCode">
                  {(field) => (
                    <div className="space-y-2">
                      <Label htmlFor={field.name}>Zip Code</Label>
                      <Input
                        id={field.name}
                        name={field.name}
                        value={field.state.value}
                        onBlur={field.handleBlur}
                        onChange={(e) => field.handleChange(e.target.value)}
                        placeholder="10001"
                      />
                    </div>
                  )}
                </form.Field>
              </div>
            </div>

            <div>
              <form.Field name="country">
                {(field) => (
                  <div className="space-y-2">
                    <Label htmlFor={field.name}>Country</Label>
                    <Input
                      id={field.name}
                      name={field.name}
                      value={field.state.value}
                      onBlur={field.handleBlur}
                      onChange={(e) => field.handleChange(e.target.value)}
                      placeholder="United States"
                    />
                  </div>
                )}
              </form.Field>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <form.Field name="phone">
                  {(field) => (
                    <div className="space-y-2">
                      <Label htmlFor={field.name}>Phone</Label>
                      <Input
                        id={field.name}
                        name={field.name}
                        type="tel"
                        value={field.state.value}
                        onBlur={field.handleBlur}
                        onChange={(e) => field.handleChange(e.target.value)}
                        placeholder="+1 (555) 123-4567"
                      />
                    </div>
                  )}
                </form.Field>
              </div>

              <div>
                <form.Field name="email">
                  {(field) => (
                    <div className="space-y-2">
                      <Label htmlFor={field.name}>Email</Label>
                      <Input
                        id={field.name}
                        name={field.name}
                        type="email"
                        value={field.state.value}
                        onBlur={field.handleBlur}
                        onChange={(e) => field.handleChange(e.target.value)}
                        placeholder="restaurant@example.com"
                      />
                      {field.state.meta.errors.map((error) => (
                        <p
                          key={error?.message}
                          className="text-red-500 text-sm"
                        >
                          {error?.message}
                        </p>
                      ))}
                    </div>
                  )}
                </form.Field>
              </div>
            </div>

            <div>
              <form.Field name="website">
                {(field) => (
                  <div className="space-y-2">
                    <Label htmlFor={field.name}>Website</Label>
                    <Input
                      id={field.name}
                      name={field.name}
                      type="url"
                      value={field.state.value}
                      onBlur={field.handleBlur}
                      onChange={(e) => field.handleChange(e.target.value)}
                      placeholder="https://www.example.com"
                    />
                    {field.state.meta.errors.map((error) => (
                      <p key={error?.message} className="text-red-500 text-sm">
                        {error?.message}
                      </p>
                    ))}
                  </div>
                )}
              </form.Field>
            </div>

            <div className="flex gap-4 pt-4">
              <form.Subscribe>
                {(state) => (
                  <Button
                    type="submit"
                    className="flex-1"
                    disabled={
                      !state.canSubmit ||
                      state.isSubmitting ||
                      createRestaurant.isPending
                    }
                  >
                    {state.isSubmitting || createRestaurant.isPending
                      ? "Creating..."
                      : "Create Restaurant"}
                  </Button>
                )}
              </form.Subscribe>
              {onSkip && (
                <Button
                  type="button"
                  variant="outline"
                  onClick={onSkip}
                  disabled={createRestaurant.isPending}
                >
                  Skip for Now
                </Button>
              )}
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
