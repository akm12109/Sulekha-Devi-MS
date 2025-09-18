'use server';

/**
 * @fileOverview An AI agent for suggesting optimal vehicle assignments for drivers.
 *
 * - suggestVehicleAssignments - A function that suggests vehicle assignments.
 * - SuggestVehicleAssignmentsInput - The input type for the suggestVehicleAssignments function.
 * - SuggestVehicleAssignmentsOutput - The return type for the suggestVehicleAssignments function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestVehicleAssignmentsInputSchema = z.object({
  drivers: z
    .array(z.object({
      driverId: z.string().describe('The unique identifier of the driver.'),
      currentLocation: z
        .string()
        .describe('The current location of the driver.'),
      availability: z
        .string()
        .describe('The availability of the driver (e.g., time window).'),
    }))
    .describe('A list of drivers with their details.'),
  vehicles: z
    .array(z.object({
      vehicleId: z.string().describe('The unique identifier of the vehicle.'),
      currentLocation: z
        .string()
        .describe('The current location of the vehicle.'),
      maintenanceSchedule: z
        .string()
        .describe('The maintenance schedule of the vehicle.'),
      isAvailable: z.boolean().describe('Whether the vehicle is available.'),
    }))
    .describe('A list of vehicles with their details.'),
});

export type SuggestVehicleAssignmentsInput = z.infer<
  typeof SuggestVehicleAssignmentsInputSchema
>;

const SuggestVehicleAssignmentsOutputSchema = z.array(z.object({
  driverId: z.string().describe('The unique identifier of the driver.'),
  vehicleId: z.string().describe('The unique identifier of the vehicle assigned to the driver.'),
  reason: z.string().describe('The explanation for the assignment suggestion.'),
}));

export type SuggestVehicleAssignmentsOutput = z.infer<
  typeof SuggestVehicleAssignmentsOutputSchema
>;

export async function suggestVehicleAssignments(
  input: SuggestVehicleAssignmentsInput
): Promise<SuggestVehicleAssignmentsOutput> {
  return suggestVehicleAssignmentsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestVehicleAssignmentsPrompt',
  input: {schema: SuggestVehicleAssignmentsInputSchema},
  output: {schema: SuggestVehicleAssignmentsOutputSchema},
  prompt: `You are an AI assistant helping school administrators assign vehicles to drivers.

Given the following list of drivers and vehicles, suggest the optimal vehicle assignments for each driver based on their proximity, availability, and the vehicle's maintenance schedule.
Explain the reasoning for each assignment.

Drivers:
{{#each drivers}}
- Driver ID: {{this.driverId}}, Location: {{this.currentLocation}}, Availability: {{this.availability}}
{{/each}}

Vehicles:
{{#each vehicles}}
- Vehicle ID: {{this.vehicleId}}, Location: {{this.currentLocation}}, Maintenance Schedule: {{this.maintenanceSchedule}}, Available: {{this.isAvailable}}
{{/each}}

Output the assignments in a JSON array format, including the driverId, vehicleId, and a brief reason for the assignment.
`,
});

const suggestVehicleAssignmentsFlow = ai.defineFlow(
  {
    name: 'suggestVehicleAssignmentsFlow',
    inputSchema: SuggestVehicleAssignmentsInputSchema,
    outputSchema: SuggestVehicleAssignmentsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
