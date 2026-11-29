'use server';

import { DB_NAME } from '@/lib/constants';
import clientPromise from '@/lib/mongodb';
import {
  vehicleActionValidationSchema,
  vehicleResponseSchema,
} from '@/lib/schema/vehicle';

import type { VehicleResponse, VehicleFormData } from '@/lib/schema/vehicle';

const COLLECTION_NAME = 'vehicles';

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
    const vehicleCollection = db.collection(COLLECTION_NAME);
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

export async function fetchVehicles() {
  try {
    const dbClient = await clientPromise;
    const collection = dbClient.db(DB_NAME).collection(COLLECTION_NAME);
    const vehicles = await collection.find({}).toArray();

    const transformedVehicles: VehicleResponse[] = vehicles.map((vehicle) => {
      return vehicleResponseSchema.parse({
        id: vehicle._id.toHexString(),
        name: vehicle.name,
        model: vehicle.model,
        year: vehicle.year,
      });
    });

    return {
      ok: true as const,
      message: '',
      data: transformedVehicles,
    };
  } catch (error) {
    console.error('Failed to fetch vehicles:', error);

    return {
      ok: false as const,
      message: 'An unexpected error occurred. Please try again later.',
      data: [],
    };
  }
}
