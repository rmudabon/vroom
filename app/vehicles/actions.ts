"use server";

import { DB_NAME, VEHICLE_COLLECTION_NAME } from "@/lib/constants";
import clientPromise from "@/lib/mongodb";
import { objectIDSchema } from "@/lib/schema/common";
import { vehicleActionValidationSchema } from "@/lib/schema/vehicle";

import type { VehicleFormData } from "@/lib/schema/vehicle";
import { ObjectId } from "mongodb";
import { redirect } from "next/navigation";

export async function addVehicle(formData: VehicleFormData) {
  const result = vehicleActionValidationSchema.safeParse(formData);

  if (!result.success) {
    return {
      ok: false as const,
      message: "Check the vehicle details and try again.",
    };
  }

  const payload = result.data;

  try {
    const client = await clientPromise;
    const db = client.db(DB_NAME);
    const vehicleCollection = db.collection(VEHICLE_COLLECTION_NAME);
    const newVehicleDocument = { ...payload };

    const result = await vehicleCollection.insertOne(newVehicleDocument);
    if (!result.acknowledged) {
      return {
        ok: false as const,
        message: "Saving failed. Please try again.",
      };
    }
    return {
      ok: true as const,
      message: "Vehicle added",
    };
  } catch (error) {
    console.error("Failed to add vehicle:", error);

    return {
      ok: false as const,
      message: "An unexpected error occurred. Please try again later.",
    };
  }
}

export async function updateVehicle(formData: VehicleFormData, id: string) {
  const parsedID = objectIDSchema.safeParse(id);

  if (!parsedID.success) {
    return {
      ok: false as const,
      message: "Invalid ID.",
    };
  }

  const result = vehicleActionValidationSchema.safeParse(formData);

  if (!result.success) {
    return {
      ok: false as const,
      message: "Check the vehicle details and try again.",
    };
  }

  const payload = result.data;

  try {
    const client = await clientPromise;
    const db = client.db(DB_NAME);
    const vehicleCollection = db.collection(VEHICLE_COLLECTION_NAME);
    const updateData = { ...payload };

    const currentID = new ObjectId(parsedID.data);

    const result = await vehicleCollection.updateOne(
      { _id: currentID },
      { $set: updateData },
    );

    if (!result.acknowledged) {
      return {
        ok: false as const,
        message: "Saving failed. Please try again.",
      };
    }

    if (result.matchedCount === 0) {
      return {
        ok: false as const,
        message: "No vehicle matches the ID. Please try again.",
      };
    }

    return {
      ok: true as const,
      message: "Vehicle updated",
    };
  } catch (error) {
    console.error("Failed to update vehicle:", error);

    return {
      ok: false as const,
      message: "An unexpected error occurred. Please try again later.",
    };
  }
}

export async function deleteVehicle(id: string) {
  const parsedID = objectIDSchema.safeParse(id);

  if (!parsedID.success) {
    return {
      ok: false as const,
      message: "Invalid ID.",
    };
  }

  try {
    const client = await clientPromise;
    const db = client.db(DB_NAME);
    const vehicleCollection = db.collection(VEHICLE_COLLECTION_NAME);

    const currentID = new ObjectId(parsedID.data);

    const result = await vehicleCollection.deleteOne({ _id: currentID });

    if (!result.acknowledged) {
      return {
        ok: false as const,
        message: "Saving failed. Please try again.",
      };
    }

    if (result.deletedCount === 0) {
      return {
        ok: false as const,
        message: "No vehicle matches the ID. Please try again.",
      };
    }
  } catch (error) {
    console.error("Failed to delete vehicle:", error);

    return {
      ok: false as const,
      message: "An unexpected error occurred. Please try again later.",
    };
  }

  redirect("/vehicles");
}
