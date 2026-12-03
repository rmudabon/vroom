"use client";

import { deleteVehicle } from "@/app/vehicles/actions";
import { useState } from "react";

export default function DeleteVehicleButton({ id }: { id: string }) {
  const [isPending, setIsPending] = useState(false);
  const handleDelete = async () => {
    try {
      setIsPending(true);
      await deleteVehicle(id);
    } finally {
      setIsPending(false);
    }
  };

  return (
    <button
      className="rounded-lg bg-red-600 text-white p-2 font-bold cursor-pointer"
      onClick={handleDelete}
      disabled={isPending}
      type="button"
    >
      {isPending ? "Deleting..." : "Delete"}
    </button>
  );
}
