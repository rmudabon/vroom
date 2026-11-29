import VehicleDetails from '@/components/vehicles/vehicle-details';
import { Suspense } from 'react';

export default async function Page({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <section className='flex-1 p-4 bg-foreground space-y-2'>
      <Suspense
        fallback={<p className='text-background'>Fetching vehicle...</p>}
      >
        <VehicleDetails params={params} />
      </Suspense>
    </section>
  );
}
