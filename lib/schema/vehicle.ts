import { z } from "zod";

export const vehicleSchema = z.object({
  id: z.number(),
  name: z.string().min(1, "Must not be empty"),
  model: z.string().min(1, "Must not be empty"),
  year: z
    .string()
    .trim()
    .min(1, "Required")
    .transform((value) => (value ? Number(value) : undefined))
    .pipe(z.number().min(1900, "Must be later than 1900")),
});

export const vehicleFormSchema = vehicleSchema.omit({ id: true });

export type Vehicle = z.infer<typeof vehicleSchema>;
export type VehicleFormData = z.infer<typeof vehicleFormSchema>;
