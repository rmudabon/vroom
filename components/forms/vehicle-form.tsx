"use client";

import { VehicleFormData, vehicleFormSchema } from "@/lib/schema/vehicle";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";

export default function VehicleForm() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(vehicleFormSchema),
    defaultValues: {
      name: "My Car",
      model: "",
      year: "2020",
    },
  });

  const onSubmit = async (data: VehicleFormData) => {
    console.log(data);
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="flex flex-col items-center justify-center space-y-2 bg-foreground text-background rounded-lg p-8"
    >
      <h1 className="text-xl font-bold text-background">Add Vehicle</h1>
      <div className="flex flex-col p-2 space-y-1">
        <label htmlFor="name">Name</label>
        <input
          id="name"
          {...register("name")}
          className="border-2 p-2 rounded-lg text-background"
        />
        {errors.name && (
          <p className="text-red-500 text-xs">{errors.name.message}</p>
        )}
      </div>
      <div className="flex flex-col p-2 space-y-1">
        <label htmlFor="model">Model</label>
        <input
          id="model"
          {...register("model")}
          className="border-2 p-2 rounded-lg"
        />
        {errors.model && (
          <p className="text-red-500 text-xs">{errors.model.message}</p>
        )}
      </div>
      <div className="flex flex-col p-2 space-y-1">
        <label htmlFor="year" className="font-semibold">
          Year
        </label>
        <input
          id="year"
          {...register("year")}
          className="border-2 p-2 rounded-lg"
        />
        {errors.year && (
          <p className="text-red-500 text-xs">{errors.year.message}</p>
        )}
      </div>
      <div className="p-2 w-full">
        <button
          type="submit"
          className="p-2 w-full bg-amber-700 text-foreground rounded-lg cursor-pointer hover:bg-amber-800 transition-colors"
        >
          Submit
        </button>
      </div>
    </form>
  );
}
