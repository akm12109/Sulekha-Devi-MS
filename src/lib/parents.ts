
import type { Parent } from './types';

export let parents: Parent[] = [
  {
    id: 'P001',
    name: 'Jane Doe',
    email: 'parent@sdm.in',
    avatarUrl: 'https://picsum.photos/seed/parent1/100/100',
    childName: 'Billy Doe',
    nearestStop: 'Maplewood',
    assignedRouteId: 'R001',
    studentIds: ['S001'],
  },
  {
    id: 'P002',
    name: 'John Smith',
    email: 'john.smith@example.com',
    avatarUrl: 'https://picsum.photos/seed/parent2/100/100',
    childName: 'Anna Smith',
    nearestStop: 'Springfield Central',
    assignedRouteId: 'R001',
    studentIds: ['S002'],
  },
];
