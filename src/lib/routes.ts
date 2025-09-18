
import type { Route } from './types';

export const routes: Route[] = [
    {
        id: 'R001',
        name: 'Morning Route A',
        stops: ['Springfield Central', 'Oakville', 'Maplewood', 'Shelbyville']
    },
    {
        id: 'R002',
        name: 'Afternoon Route B',
        stops: ['Shelbyville', 'Riverside', 'Capital City']
    },
    {
        id: 'R003',
        name: 'Special Trip',
        stops: ['Maplewood', 'Cypress Creek', 'Evergreen Terrace']
    }
]
