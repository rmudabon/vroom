import { ObjectId } from 'mongodb';
import { DB_NAME, VEHICLE_COLLECTION_NAME } from '../constants';
import clientPromise from '../mongodb';
import { objectIDSchema } from '../schema/common';
import { VehicleResponse, vehicleResponseSchema } from '../schema/vehicle';

export async function fetchVehicles() {
  try {
    const dbClient = await clientPromise;
    const collection = dbClient.db(DB_NAME).collection(VEHICLE_COLLECTION_NAME);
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

export async function fetchVehicle(id: string) {
  const parsedID = objectIDSchema.safeParse(id);

  if (!parsedID.success) {
    return { ok: false as const, message: 'Not found.' };
  }

  const vehicleID = new ObjectId(parsedID.data);

  try {
    const dbClient = await clientPromise;
    const collection = dbClient.db(DB_NAME).collection(VEHICLE_COLLECTION_NAME);
    const fetchedVehicle = await collection.findOne({ _id: vehicleID });

    if (!fetchedVehicle) {
      return {
        ok: false as const,
        message: 'Not found.' as const,
      };
    }

    const transformedVehicle = vehicleResponseSchema.parse({
      id: fetchedVehicle._id.toHexString(),
      name: fetchedVehicle.name,
      model: fetchedVehicle.model,
      year: fetchedVehicle.year,
    });

    return {
      ok: true as const,
      message: '',
      data: transformedVehicle,
    };
  } catch (error) {
    console.error('Failed to fetch vehicle:', error);

    return {
      ok: false as const,
      message: 'An unexpected error occurred. Please try again later.',
    };
  }
}
