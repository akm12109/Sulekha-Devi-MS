'use server';

import { suggestVehicleAssignments } from '@/ai/flows/suggest-vehicle-assignments';
import type { Driver, Vehicle } from './types';

export async function getAssignmentSuggestions(drivers: Driver[], vehicles: Vehicle[]) {
  try {
    const availableDrivers = drivers.filter(d => !d.assignedVehicleId);
    const availableVehles = vehicles.filter(v => v.isAvailable);

    if (availableDrivers.length === 0 || availableVehles.length === 0) {
      return { suggestions: [], error: 'No available drivers or vehicles to make assignments.' };
    }

    const suggestions = await suggestVehicleAssignments({
      drivers: availableDrivers.map(d => ({
        driverId: d.id,
        currentLocation: d.currentLocation,
        availability: d.availability,
      })),
      vehicles: availableVehles.map(v => ({
        vehicleId: v.id,
        currentLocation: v.currentLocation,
        maintenanceSchedule: v.maintenanceSchedule,
        isAvailable: v.isAvailable,
      })),
    });

    return { suggestions };
  } catch (e) {
    console.error(e);
    return { suggestions: [], error: 'An unexpected error occurred while generating suggestions. Please try again.' };
  }
}
