import { fetchVehicles } from '@/lib/vehicles';
import Link from 'next/link';
import { connection } from 'next/server';

export default async function VehicleList() {
  await connection();
  const { data, message, ok } = await fetchVehicles();
  if (!ok) {
    return <p>{message}</p>;
  }

  if (data.length === 0) return <p className='text-background'>No Vehicles.</p>;

  return (
    <ul className='py-3'>
      {data.map((vehicle) => (
        <li
          className='flex flex-col gap-1 text-background p-2 rounded-lg border'
          key={vehicle.id}
        >
          <h2 className='font-semibold text-lg'>{vehicle.name}</h2>
          <h3>
            {vehicle.year} {vehicle.model}
          </h3>
          <Link
            href={`/vehicles/${vehicle.id}/`}
            className='rounded-lg p-2 border'
          >
            Details
          </Link>
        </li>
      ))}
    </ul>
  );
}
