import { VehicleUpdateForm } from "@/components/forms/vehicle-update-form";
import { Suspense } from "react";

export default function Page({ params }: { params: Promise<{ id: string }> }) {
  return (
    <section className="flex-1 p-4 bg-foreground space-y-2">
      <Suspense
        fallback={<p className="text-background">Fetching vehicle...</p>}
      >
        <VehicleUpdateForm params={params} />
      </Suspense>
    </section>
  );
}
