import { z } from "zod";

export const vehicleSchema = z.object({
  _id: z.string(),
  name: z.string().trim().min(1, "Must not be empty"),
  model: z.string().trim().min(1, "Must not be empty"),
  year: z
    .string()
    .trim()
    .min(1, "Required")
    .transform((value) => Number(value))
    .pipe(z.int().min(1900, "Must be later than 1900")),
});

export const vehicleFormSchema = vehicleSchema.omit({ _id: true });
export const vehicleActionValidationSchema = vehicleSchema
  .omit({ _id: true, year: true })
  .extend({
    year: z.int().min(1900),
  });

export type Vehicle = z.infer<typeof vehicleSchema>;
export type VehicleFormInput = z.input<typeof vehicleFormSchema>;
export type VehicleFormData = z.output<typeof vehicleFormSchema>;
