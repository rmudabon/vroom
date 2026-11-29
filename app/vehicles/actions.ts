'use server';

import { DB_NAME, VEHICLE_COLLECTION_NAME } from '@/lib/constants';
import clientPromise from '@/lib/mongodb';
import { vehicleActionValidationSchema } from '@/lib/schema/vehicle';

import type { VehicleFormData } from '@/lib/schema/vehicle';

export async function addVehicle(formData: VehicleFormData) {
  const result = vehicleActionValidationSchema.safeParse(formData);

  if (!result.success) {
    return {
      ok: false as const,
      message: 'Check the vehicle details and try again.',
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
        message: 'Saving failed. Please try again.',
      };
    }
    return {
      ok: true as const,
      message: 'Vehicle added',
    };
  } catch (error) {
    console.error('Failed to add vehicle:', error);

    return {
      ok: false as const,
      message: 'An unexpected error occurred. Please try again later.',
    };
  }
}
