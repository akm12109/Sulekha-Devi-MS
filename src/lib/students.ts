
import type { Student } from './types';

export const students: Student[] = [
  {
    id: 'S001',
    name: 'Billy Doe',
    fatherName: 'John Doe',
    motherName: 'Jane Doe',
    dob: '2015-08-15',
    class: '3rd',
    rollNo: '12',
    parentId: 'P001',
    resultCardUrl: '/results/billy-doe.pdf',
  },
  {
    id: 'S002',
    name: 'Anna Smith',
    fatherName: 'Michael Smith',
    motherName: 'Sarah Smith',
    dob: '2016-02-20',
    class: '2nd',
    rollNo: '5',
    parentId: 'P002',
    resultCardUrl: undefined,
  },
];
