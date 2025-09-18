
'use client';

import { useState } from 'react';
import { PageHeader } from '@/components/page-header';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/hooks/use-toast';
import { applications as initialApplications } from '@/lib/applications';
import type { Application } from '@/lib/types';
import { Check, X, UserPlus, Clock } from 'lucide-react';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';

export default function ApprovalsPage() {
  const [applications, setApplications] = useState<Application[]>(initialApplications.filter(a => a.status === 'pending'));
  const { toast } = useToast();

  const handleApprove = (appId: string) => {
    // In a real app, this would create a user in Firebase Auth
    // and add the user to the corresponding data list (drivers, parents, etc.)
    const approvedApp = applications.find(a => a.id === appId);
    if (!approvedApp) return;
    
    // Simulate approval
    setApplications(prev => prev.filter(a => a.id !== appId));

    toast({
      title: 'Application Approved',
      description: `An email with credentials has been sent to ${approvedApp.email}.`,
    });
    console.log(`Approved: ${approvedApp.name}. A real app would now create a user and send an email.`);
  };

  const handleReject = (appId: string) => {
    const rejectedApp = applications.find(a => a.id === appId);
     if (!rejectedApp) return;

    setApplications(prev => prev.filter(a => a.id !== appId));
     toast({
      title: 'Application Rejected',
      description: `${rejectedApp.name}'s application has been rejected.`,
      variant: 'destructive',
    });
  };

  return (
    <div className="flex flex-col h-full">
      <PageHeader
        title="Application Approvals"
        description="Review and manage new user registration requests."
      />
      <main className="flex-1 overflow-y-auto p-4 sm:p-6">
        <Card>
          <CardHeader>
            <CardTitle>Pending Applications</CardTitle>
            <CardDescription>
              {applications.length > 0
                ? 'The following users are waiting for approval.'
                : 'There are no pending applications.'}
            </CardDescription>
          </CardHeader>
          <CardContent>
            {applications.length > 0 ? (
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Name</TableHead>
                            <TableHead>Email</TableHead>
                            <TableHead>Role</TableHead>
                            <TableHead>Applied On</TableHead>
                            <TableHead>Actions</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {applications.map(app => (
                            <TableRow key={app.id}>
                                <TableCell className="font-medium">{app.name}</TableCell>
                                <TableCell>{app.email}</TableCell>
                                <TableCell><Badge variant="secondary" className="capitalize">{app.role}</Badge></TableCell>
                                <TableCell>{new Date(app.appliedDate).toLocaleDateString()}</TableCell>
                                <TableCell className="space-x-2">
                                    <Button size="sm" onClick={() => handleApprove(app.id)}>
                                        <Check className="mr-2 h-4 w-4" /> Approve
                                    </Button>
                                    <Button size="sm" variant="destructive" onClick={() => handleReject(app.id)}>
                                        <X className="mr-2 h-4 w-4" /> Reject
                                    </Button>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            ) : (
              <div className="text-center py-12 text-muted-foreground">
                <UserPlus className="mx-auto h-12 w-12" />
                <h3 className="mt-4 text-lg font-medium">All caught up!</h3>
                <p className="mt-1 text-sm">No new applications to review at this time.</p>
              </div>
            )}
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
