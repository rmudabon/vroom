import { fetchVehicle } from "@/lib/vehicles";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import VehicleForm from "./vehicle-form";
import { VehicleFormInput } from "@/lib/schema/vehicle";

export async function VehicleUpdateForm({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  await connection();
  const { id } = await params;
  const { data, ok, message } = await fetchVehicle(id);

  if (!ok) {
    if (message === "Not found.") notFound();
    return <p>{message}</p>;
  }

  const transformedValues: VehicleFormInput = {
    name: data.name,
    model: data.model,
    year: data.year.toString(),
  };

  return <VehicleForm currentValues={transformedValues} id={data.id} />;
}
