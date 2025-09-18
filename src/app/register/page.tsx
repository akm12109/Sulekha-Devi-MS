
'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from '@/components/ui/form';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';
import { Logo } from '@/components/logo';
import Link from 'next/link';
import type { UserRole } from '@/lib/types';
import { Loader2 } from 'lucide-react';

const baseSchema = z.object({
  name: z.string().min(2, { message: 'Name must be at least 2 characters.' }),
  email: z.string().email({ message: 'Please enter a valid email address.' }),
  password: z.string().min(6, { message: 'Password must be at least 6 characters.' }),
  role: z.enum(['driver', 'teacher', 'student'], { required_error: 'You must select a role.' }),
});

const driverSchema = baseSchema.extend({
  contact: z.string().min(10, { message: 'Contact number must be valid.' }),
  licenseNumber: z.string().min(5, { message: 'License number must be valid.' }),
  licenseExpiry: z.string().refine((val) => !isNaN(Date.parse(val)), { message: 'Invalid date' }),
});

const formSchema = z.discriminatedUnion("role", [
    baseSchema.extend({ role: z.literal("student") }),
    baseSchema.extend({ role: z.literal("teacher") }),
    driverSchema.extend({ role: z.literal("driver") }),
]);


export default function RegisterPage() {
  const router = useRouter();
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: '',
      email: '',
      password: '',
    },
  });
  
  const watchedRole = form.watch('role');

  function onSubmit(values: z.infer<typeof formSchema>) {
    setLoading(true);
    // In a real app, this would send the application to a backend for admin approval.
    // For this demo, we'll just show a success message and redirect.
    console.log("New application submitted:", values);

    setTimeout(() => {
        toast({
          title: 'Application Submitted',
          description: 'Your registration request has been sent for approval. You will be notified via email once it is reviewed.',
        });
        router.push('/');
        setLoading(false);
    }, 1500);
  }

  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-4 bg-gray-50">
      <div className="w-full max-w-lg">
        <Card className="shadow-2xl backdrop-blur-sm bg-card/80">
          <CardHeader className="items-center text-center">
            <Logo />
            <CardTitle className="font-headline text-3xl pt-4">
              Register an Account
            </CardTitle>
            <CardDescription>
              Choose your role and fill in your details to get started.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <FormField
                  control={form.control}
                  name="role"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>I am a... *</FormLabel>
                      <Select onValueChange={(value) => { field.onChange(value as 'driver' | 'teacher' | 'student'); }} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select your role" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="driver">Driver</SelectItem>
                          <SelectItem value="teacher">Teacher</SelectItem>
                          <SelectItem value="student">Student</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                
                {watchedRole && (
                    <>
                        <FormField
                            control={form.control}
                            name="name"
                            render={({ field }) => (
                                <FormItem>
                                <FormLabel>Full Name *</FormLabel>
                                <FormControl>
                                    <Input placeholder="e.g. John Doe" {...field} />
                                </FormControl>
                                <FormMessage />
                                </FormItem>
                            )}
                            />
                        <FormField
                            control={form.control}
                            name="email"
                            render={({ field }) => (
                                <FormItem>
                                <FormLabel>Email Address *</FormLabel>
                                <FormControl>
                                    <Input type="email" placeholder="you@example.com" {...field} />
                                </FormControl>
                                <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="password"
                            render={({ field }) => (
                                <FormItem>
                                <FormLabel>Password *</FormLabel>
                                <FormControl>
                                    <Input type="password" placeholder="••••••••" {...field} />
                                </FormControl>
                                <FormMessage />
                                </FormItem>
                            )}
                        />
                    </>
                )}


                {watchedRole === 'driver' && (
                  <>
                    <FormField
                      control={form.control}
                      name="contact"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Contact Number *</FormLabel>
                          <FormControl>
                            <Input placeholder="+1-202-555-0181" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="licenseNumber"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>License Number *</FormLabel>
                          <FormControl>
                            <Input placeholder="DL123456789" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="licenseExpiry"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>License Expiry Date *</FormLabel>
                          <FormControl>
                            <Input type="date" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </>
                )}
                
                {watchedRole && (
                    <Button type="submit" className="w-full" disabled={loading}>
                        {loading ? (
                            <>
                            <Loader2 className="animate-spin mr-2"/> Submitting...
                            </>
                        ) : 'Submit Application'}
                    </Button>
                )}
              </form>
            </Form>
            <div className="mt-6 text-center text-sm text-muted-foreground">
                <p>Registering as a Student or Teacher?</p>
                 <div className="flex justify-center gap-4">
                    <Button variant="link" asChild>
                        <Link href="/student-registration">Go to Student Registration Form</Link>
                    </Button>
                     <Button variant="link" asChild>
                        <Link href="/teacher-registration">Go to Teacher Registration Form</Link>
                    </Button>
                 </div>
            </div>
            <p className="mt-6 text-center text-sm text-muted-foreground">
              Already have an account?{' '}
              <Link href="/" className="font-semibold text-primary hover:underline">
                Log in
              </Link>
            </p>
          </CardContent>
        </Card>
      </div>
    </main>
  );
}
