"use client";

import { addVehicle, updateVehicle } from "@/app/vehicles/actions";
import {
  VehicleFormData,
  VehicleFormInput,
  vehicleFormSchema,
} from "@/lib/schema/vehicle";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState, useTransition } from "react";
import { useForm } from "react-hook-form";

export default function VehicleForm({
  currentValues,
  id,
}: {
  currentValues?: VehicleFormInput;
  id?: string;
}) {
  const [isPending, startTransition] = useTransition();
  const [bannerMessage, setBannerMessage] = useState<string | null>(null);
  const defaultValues: VehicleFormInput = currentValues
    ? {
        name: currentValues.name,
        model: currentValues.model,
        year: currentValues.year,
      }
    : {
        name: "My Car",
        model: "",
        year: "2020",
      };

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<VehicleFormInput, unknown, VehicleFormData>({
    resolver: zodResolver(vehicleFormSchema),
    defaultValues,
  });

  const handleAddVehicle = (data: VehicleFormData) => {
    startTransition(async () => {
      const { ok, message } = await addVehicle(data);
      setBannerMessage(message);
      if (!ok) {
        return;
      }
      reset();
    });
  };

  const handleUpdateVehicle = (data: VehicleFormData, id: string) => {
    startTransition(async () => {
      const { message } = await updateVehicle(data, id);
      setBannerMessage(message);
    });
  };

  const onSubmit = (data: VehicleFormData) => {
    setBannerMessage(null);
    if (id) {
      handleUpdateVehicle(data, id);
      return;
    }
    handleAddVehicle(data);
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="flex flex-col items-center justify-center space-y-2 bg-foreground text-background rounded-lg p-8"
    >
      {bannerMessage && (
        <div className="p-2 bg-indigo-400">{bannerMessage}</div>
      )}
      <h1 className="text-xl font-bold text-background">
        {id ? "Update Vehicle" : "Add Vehicle"}
      </h1>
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
          disabled={isPending}
          type="submit"
          className="p-2 w-full bg-amber-700 text-foreground rounded-lg cursor-pointer hover:bg-amber-800 transition-colors"
        >
          {id ? "Save changes" : "Submit"}
        </button>
      </div>
    </form>
  );
}
