import { fetchVehicle } from '@/lib/vehicles';
import { notFound } from 'next/navigation';
import { connection } from 'next/server';

export default async function VehicleDetails({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  await connection();
  const { id } = await params;
  const result = await fetchVehicle(id);
  if (!result.ok) {
    if (result.message === 'Not found.') notFound();
    return <p>{result.message}</p>;
  }

  return <article className='text-background'>{result.data.model}</article>;
}
