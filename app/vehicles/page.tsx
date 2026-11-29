import { Suspense } from 'react';
import VehicleList from '@/components/vehicles/vehicle-list';

export default function Page() {
  return (
    <section className='flex-1 p-4 bg-foreground space-y-2'>
      <h1 className='font-bold text-2xl italic text-background'>My Fleet</h1>
      <Suspense
        fallback={<p className='text-background'>Fetching vehicles...</p>}
      >
        <VehicleList />
      </Suspense>
    </section>
  );
}
