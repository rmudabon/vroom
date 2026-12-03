import { fetchVehicle } from "@/lib/vehicles";
import Link from "next/link";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import DeleteVehicleButton from "../button/delete-vehicle";

export default async function VehicleDetails({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  await connection();
  const { id } = await params;
  const result = await fetchVehicle(id);
  if (!result.ok) {
    if (result.message === "Not found.") notFound();
    return <p>{result.message}</p>;
  }

  return (
    <article className="text-background">
      <h1>{result.data.model}</h1>
      <div>
        <Link
          href={`/vehicles/${id}/update/`}
          className="rounded-lg border p-2"
        >
          Update
        </Link>
        <DeleteVehicleButton id={id} />
      </div>
    </article>
  );
}
