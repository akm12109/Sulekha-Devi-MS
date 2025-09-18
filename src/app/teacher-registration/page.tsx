
'use client';

import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { differenceInYears } from 'date-fns';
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
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import { Logo } from '@/components/logo';
import { ArrowLeft, ArrowRight, Loader2 } from 'lucide-react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Textarea } from '@/components/ui/textarea';
import { countries } from '@/lib/countries';

const step1Schema = z.object({
  fullName: z.string().min(2, "Full name is required."),
  gender: z.enum(["male", "female", "other"], { required_error: "Please select a gender." }),
  dob: z.string().refine((val) => !isNaN(Date.parse(val)), { message: 'Invalid date of birth' }),
  age: z.coerce.number().min(18, "Must be at least 18 years old."),
  bloodGroup: z.string().optional(),
  nationality: z.string().min(2, 'Nationality is required.'),
  maritalStatus: z.enum(["single", "married", "divorced", "widowed"]).optional(),
  aadharNumber: z.string().optional(),
});

const step2Schema = z.object({
  mobileNumber: z.string().min(10, "A valid mobile number is required."),
  alternateNumber: z.string().optional(),
  emailAddress: z.string().email("Invalid email address."),
  residentialAddress: z.string().min(10, "Address is required."),
  permanentAddress: z.string().optional(),
  emergencyContact: z.string().min(10, "Emergency contact is required."),
});

const step3Schema = z.object({
    highestQualification: z.string().min(2, "Highest qualification is required."),
    otherDegrees: z.string().optional(),
    specialization: z.string().min(2, "Specialization is required."),
    yearOfPassing: z.coerce.number().min(1950).max(new Date().getFullYear()),
    university: z.string().min(2, "University/Board name is required."),
    certifications: z.string().optional(),
});

const step4Schema = z.object({
    subjects: z.string().min(2, "Please list interested subjects."),
    preferredClasses: z.string().optional(),
    totalExperience: z.coerce.number().min(0, "Experience cannot be negative."),
    previousSchools: z.string().optional(),
});

const step5Schema = z.object({
    resume: z.any().optional(),
    photograph: z.any().optional(),
    idProof: z.any().optional(),
    degreeCertificates: z.any().optional(),
    experienceCertificates: z.any().optional(),
});


const formSchema = step1Schema.merge(step2Schema).merge(step3Schema).merge(step4Schema).merge(step5Schema);


export default function TeacherRegistrationPage() {
  const router = useRouter();
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      fullName: '',
      gender: undefined,
      dob: '',
      age: 0,
      bloodGroup: '',
      nationality: 'India',
      maritalStatus: undefined,
      aadharNumber: '',
      mobileNumber: '',
      alternateNumber: '',
      emailAddress: '',
      residentialAddress: '',
      permanentAddress: '',
      emergencyContact: '',
      highestQualification: '',
      otherDegrees: '',
      specialization: '',
      yearOfPassing: undefined,
      university: '',
      certifications: '',
      subjects: '',
      preferredClasses: '',
      totalExperience: 0,
      previousSchools: '',
      resume: undefined,
      photograph: undefined,
      idProof: undefined,
      degreeCertificates: undefined,
      experienceCertificates: undefined,
    },
  });

  const watchedDob = form.watch('dob');

  useEffect(() => {
    if (watchedDob) {
      try {
        const birthDate = new Date(watchedDob);
        const age = differenceInYears(new Date(), birthDate);
        if (!isNaN(age) && age >= 0) {
          form.setValue('age', age, { shouldValidate: true });
        } else {
          form.setValue('age', 0);
        }
      } catch (e) {
        form.setValue('age', 0);
      }
    }
  }, [watchedDob, form]);

  const steps = [
    { id: 'Step 1', name: 'Personal Information', fields: ['fullName', 'gender', 'dob', 'age', 'bloodGroup', 'nationality', 'maritalStatus', 'aadharNumber'] },
    { id: 'Step 2', name: 'Contact Information', fields: ['mobileNumber', 'alternateNumber', 'emailAddress', 'residentialAddress', 'permanentAddress', 'emergencyContact'] },
    { id: 'Step 3', name: 'Education & Qualification', fields: ['highestQualification', 'otherDegrees', 'specialization', 'yearOfPassing', 'university', 'certifications'] },
    { id: 'Step 4', name: 'Teaching Experience', fields: ['subjects', 'preferredClasses', 'totalExperience', 'previousSchools'] },
    { id: 'Step 5', name: 'Documents Upload', fields: ['resume', 'photograph', 'idProof', 'degreeCertificates', 'experienceCertificates'] },
  ];

  type FieldName = keyof z.infer<typeof formSchema>;

  const next = async () => {
    const fields = steps[currentStep].fields as FieldName[];
    const output = await form.trigger(fields, { shouldFocus: true });

    if (!output) return;

    if (currentStep < steps.length - 1) {
        setCurrentStep(step => step + 1);
    }
  };

  const prev = () => {
    if (currentStep > 0) {
      setCurrentStep(step => step - 1);
    }
  };

  function onSubmit(values: z.infer<typeof formSchema>) {
    setLoading(true);
    console.log("Teacher Registration Data:", values);

    // Simulate API call
    setTimeout(() => {
        toast({
          title: 'Teacher Registration Submitted',
          description: 'Your application has been sent for review. You will be notified of the status.',
        });
        router.push('/');
        setLoading(false);
    }, 2000);
  }

  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-4 bg-gray-50">
      <div className="w-full max-w-3xl">
        <Card className="shadow-2xl backdrop-blur-sm bg-card/80">
          <CardHeader className="items-center text-center">
            <Logo />
            <CardTitle className="font-headline text-3xl pt-4">
              Teacher Registration Form
            </CardTitle>
            <CardDescription>
              Please fill out the form carefully. Fields with * are required.
            </CardDescription>
          </CardHeader>
          <CardContent>
            {/* Steps Indicator */}
            <div className="flex justify-center items-center mb-8">
                {steps.map((step, index) => (
                    <div key={step.id} className="flex items-center">
                        <div className={`flex items-center justify-center h-8 w-8 rounded-full ${index <= currentStep ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'}`}>
                            {index + 1}
                        </div>
                         {index < steps.length - 1 && <div className={`w-12 h-1 ${index < currentStep ? 'bg-primary' : 'bg-muted'}`}></div>}
                    </div>
                ))}
            </div>


            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
                {/* Step 1: Personal Information */}
                <div className={currentStep === 0 ? 'block' : 'hidden'}>
                  <h3 className="text-xl font-semibold mb-6 text-center">{steps[0].name}</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <FormField control={form.control} name="fullName" render={({ field }) => (
                      <FormItem>
                        <FormLabel>Full Name *</FormLabel>
                        <FormControl><Input placeholder="Your full name" {...field} /></FormControl>
                        <FormMessage />
                      </FormItem>
                    )} />
                    <FormField control={form.control} name="gender" render={({ field }) => (
                      <FormItem>
                        <FormLabel>Gender *</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl><SelectTrigger><SelectValue placeholder="Select gender" /></SelectTrigger></FormControl>
                            <SelectContent><SelectItem value="male">Male</SelectItem><SelectItem value="female">Female</SelectItem><SelectItem value="other">Other</SelectItem></SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )} />
                    <FormField control={form.control} name="dob" render={({ field }) => (
                      <FormItem>
                        <FormLabel>Date of Birth *</FormLabel>
                        <FormControl><Input type="date" {...field} /></FormControl>
                        <FormMessage />
                      </FormItem>
                    )} />
                    <FormField control={form.control} name="age" render={({ field }) => (
                      <FormItem>
                        <FormLabel>Age</FormLabel>
                        <FormControl><Input type="number" placeholder="e.g., 30" {...field} readOnly className="bg-muted/50" /></FormControl>
                        <FormMessage />
                      </FormItem>
                    )} />
                     <FormField control={form.control} name="bloodGroup" render={({ field }) => (
                      <FormItem>
                        <FormLabel>Blood Group</FormLabel>
                        <FormControl><Input placeholder="e.g., O+" {...field} /></FormControl>
                        <FormMessage />
                      </FormItem>
                    )} />
                    <FormField control={form.control} name="nationality" render={({ field }) => (
                      <FormItem>
                        <FormLabel>Nationality *</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl><SelectTrigger><SelectValue placeholder="Select nationality" /></SelectTrigger></FormControl>
                            <SelectContent>
                                {countries.map(country => (
                                    <SelectItem key={country} value={country}>{country}</SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )} />
                     <FormField control={form.control} name="maritalStatus" render={({ field }) => (
                      <FormItem>
                        <FormLabel>Marital Status</FormLabel>
                         <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl><SelectTrigger><SelectValue placeholder="Select status" /></SelectTrigger></FormControl>
                            <SelectContent>
                                <SelectItem value="single">Single</SelectItem>
                                <SelectItem value="married">Married</SelectItem>
                                <SelectItem value="divorced">Divorced</SelectItem>
                                <SelectItem value="widowed">Widowed</SelectItem>
                            </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )} />
                     <FormField control={form.control} name="aadharNumber" render={({ field }) => (
                      <FormItem>
                        <FormLabel>Aadhar Number</FormLabel>
                        <FormControl><Input placeholder="xxxx-xxxx-xxxx" {...field} /></FormControl>
                        <FormMessage />
                      </FormItem>
                    )} />
                  </div>
                </div>

                {/* Step 2: Contact Information */}
                <div className={currentStep === 1 ? 'block' : 'hidden'}>
                  <h3 className="text-xl font-semibold mb-6 text-center">{steps[1].name}</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                     <FormField control={form.control} name="mobileNumber" render={({ field }) => (
                        <FormItem><FormLabel>Mobile Number *</FormLabel><FormControl><Input placeholder="9876543210" {...field} /></FormControl><FormMessage /></FormItem>
                     )} />
                      <FormField control={form.control} name="alternateNumber" render={({ field }) => (
                        <FormItem><FormLabel>Alternate Number</FormLabel><FormControl><Input placeholder="Optional contact number" {...field} /></FormControl><FormMessage /></FormItem>
                     )} />
                     <FormField control={form.control} name="emailAddress" render={({ field }) => (
                        <FormItem className="md:col-span-2"><FormLabel>Email Address *</FormLabel><FormControl><Input type="email" placeholder="you@example.com" {...field} /></FormControl><FormMessage /></FormItem>
                     )} />
                     <FormField control={form.control} name="residentialAddress" render={({ field }) => (
                        <FormItem className="md:col-span-2"><FormLabel>Residential Address *</FormLabel><FormControl><Textarea placeholder="Complete residential address" {...field} /></FormControl><FormMessage /></FormItem>
                     )} />
                      <FormField control={form.control} name="permanentAddress" render={({ field }) => (
                        <FormItem className="md:col-span-2"><FormLabel>Permanent Address (if different)</FormLabel><FormControl><Textarea placeholder="Complete permanent address" {...field} /></FormControl><FormMessage /></FormItem>
                     )} />
                     <FormField control={form.control} name="emergencyContact" render={({ field }) => (
                        <FormItem className="md:col-span-2"><FormLabel>Emergency Contact Number *</FormLabel><FormControl><Input placeholder="A number for emergencies" {...field} /></FormControl><FormMessage /></FormItem>
                     )} />
                  </div>
                </div>

                {/* Step 3: Education & Qualification */}
                <div className={currentStep === 2 ? 'block' : 'hidden'}>
                  <h3 className="text-xl font-semibold mb-6 text-center">{steps[2].name}</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                     <FormField control={form.control} name="highestQualification" render={({ field }) => (
                        <FormItem><FormLabel>Highest Qualification *</FormLabel><FormControl><Input placeholder="e.g., M.Ed, PhD in Physics" {...field} /></FormControl><FormMessage /></FormItem>
                     )} />
                      <FormField control={form.control} name="yearOfPassing" render={({ field }) => (
                        <FormItem><FormLabel>Year of Passing *</FormLabel><FormControl><Input type="number" placeholder="e.g., 2010" {...field} /></FormControl><FormMessage /></FormItem>
                     )} />
                     <FormField control={form.control} name="university" render={({ field }) => (
                        <FormItem className="md:col-span-2"><FormLabel>University / Board Name *</FormLabel><FormControl><Input placeholder="e.g., University of Delhi" {...field} /></FormControl><FormMessage /></FormItem>
                     )} />
                     <FormField control={form.control} name="specialization" render={({ field }) => (
                        <FormItem><FormLabel>Specialization / Major Subject *</FormLabel><FormControl><Input placeholder="e.g., Mathematics, English Literature" {...field} /></FormControl><FormMessage /></FormItem>
                     )} />
                     <FormField control={form.control} name="otherDegrees" render={({ field }) => (
                        <FormItem><FormLabel>Other Degrees / Diplomas</FormLabel><FormControl><Input placeholder="e.g., B.Sc, Diploma in Arts" {...field} /></FormControl><FormMessage /></FormItem>
                     )} />
                      <FormField control={form.control} name="certifications" render={({ field }) => (
                        <FormItem className="md:col-span-2"><FormLabel>Certifications (CTET, NET, etc.)</FormLabel><FormControl><Input placeholder="List any relevant certifications" {...field} /></FormControl><FormMessage /></FormItem>
                     )} />
                  </div>
                </div>

                {/* Step 4: Teaching Experience */}
                <div className={currentStep === 3 ? 'block' : 'hidden'}>
                    <h3 className="text-xl font-semibold mb-6 text-center">{steps[3].name}</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                         <FormField control={form.control} name="subjects" render={({ field }) => (
                            <FormItem><FormLabel>Subjects Interested in Teaching *</FormLabel><FormControl><Input placeholder="e.g., Math, Science" {...field} /></FormControl><FormMessage /></FormItem>
                         )} />
                          <FormField control={form.control} name="preferredClasses" render={({ field }) => (
                            <FormItem><FormLabel>Classes Preferred</FormLabel><FormControl><Input placeholder="e.g., 6th to 8th" {...field} /></FormControl><FormMessage /></FormItem>
                         )} />
                          <FormField control={form.control} name="totalExperience" render={({ field }) => (
                            <FormItem><FormLabel>Total Teaching Experience (years) *</FormLabel><FormControl><Input type="number" placeholder="e.g., 5" {...field} /></FormControl><FormMessage /></FormItem>
                         )} />
                         <FormField control={form.control} name="previousSchools" render={({ field }) => (
                            <FormItem className="md:col-span-2"><FormLabel>Previous Schools Worked At</FormLabel><FormControl><Textarea placeholder="School Name 1 (Duration)&#10;School Name 2 (Duration)" {...field} /></FormControl><FormMessage /></FormItem>
                         )} />
                    </div>
                </div>


                {/* Step 5: Documents Upload */}
                <div className={currentStep === 4 ? 'block' : 'hidden'}>
                  <h3 className="text-xl font-semibold mb-6 text-center">{steps[4].name}</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                     <FormField control={form.control} name="photograph" render={({ field }) => (
                        <FormItem><FormLabel>Passport Size Photograph</FormLabel><FormControl><Input type="file" accept="image/*" {...form.register('photograph')} /></FormControl><FormMessage /></FormItem>
                     )} />
                     <FormField control={form.control} name="resume" render={({ field }) => (
                        <FormItem><FormLabel>Resume / CV</FormLabel><FormControl><Input type="file" accept=".pdf,.doc,.docx" {...form.register('resume')} /></FormControl><FormMessage /></FormItem>
                    )} />
                     <FormField control={form.control} name="idProof" render={({ field }) => (
                        <FormItem><FormLabel>ID Proof (Aadhar/PAN)</FormLabel><FormControl><Input type="file" accept="application/pdf,image/*" {...form.register('idProof')} /></FormControl><FormMessage /></FormItem>
                    )} />
                    <FormField control={form.control} name="degreeCertificates" render={({ field }) => (
                        <FormItem><FormLabel>Degree Certificates</FormLabel><FormControl><Input type="file" accept="application/pdf,image/*" multiple {...form.register('degreeCertificates')} /></FormControl><FormMessage /></FormItem>
                    )} />
                    <FormField control={form.control} name="experienceCertificates" render={({ field }) => (
                        <FormItem><FormLabel>Experience Certificates</FormLabel><FormControl><Input type="file" accept="application/pdf,image/*" multiple {...form.register('experienceCertificates')} /></FormControl><FormMessage /></FormItem>
                    )} />
                  </div>
                </div>


                <div className="mt-8 pt-5">
                    <div className="flex justify-between">
                        <Button type="button" onClick={prev} disabled={currentStep === 0 || loading} variant="outline">
                            <ArrowLeft className="mr-2 h-4 w-4" /> Previous
                        </Button>
                        
                        {currentStep === steps.length - 1 ? (
                             <Button type="submit" disabled={loading}>
                                {loading ? (<><Loader2 className="animate-spin mr-2"/> Submitting...</>) : 'Submit Application'}
                             </Button>
                        ) : (
                            <Button type="button" onClick={next}>
                                Next <ArrowRight className="ml-2 h-4 w-4" />
                            </Button>
                        )}
                    </div>
                </div>
              </form>
            </Form>
             <p className="mt-8 text-center text-sm text-muted-foreground">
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
