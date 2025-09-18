import { PageHeader } from '@/components/page-header';
import { AssignmentManager } from '@/components/assignment-manager';
import { drivers, vehicles } from '@/lib/data';

export default function AssignmentsPage() {
  return (
    <div className="flex flex-col h-full">
      <PageHeader
        title="Driver-Vehicle Assignments"
        description="Assign vehicles to drivers and get AI-powered suggestions."
      />
      <main className="flex-1 overflow-y-auto p-4 sm:p-6">
        <AssignmentManager initialDrivers={drivers} initialVehicles={vehicles} />
      </main>
    </div>
  );
}
