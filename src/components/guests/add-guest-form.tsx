'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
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
import type { Guest } from '@/lib/types';

const formSchema = z.object({
  name: z.string().min(2, { message: 'Name must be at least 2 characters.' }),
  category: z.enum([
    "Bride's Family",
    "Groom's Family",
    "Bride's Friend",
    "Groom's Friend",
    "Mutual Friend",
    'Work Colleague',
    'Neighbors',
    "Papa's Friend",
    "Mom's Friends",
    "Brother's Friends",
    "Sister's Friends",
  ]),
  side: z.enum(["Bride", "Groom", "Couple"]),
  status: z.enum(['Pending', 'Sent', 'Attending', 'Declined']),
});

type FormValues = z.infer<typeof formSchema>;

interface AddGuestFormProps {
  onSubmit: (data: Omit<Guest, 'id'>) => void;
  defaultValues?: Partial<Guest>;
}

export function AddGuestForm({ onSubmit, defaultValues }: AddGuestFormProps) {
  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: defaultValues?.name || '',
      category: defaultValues?.category || "Bride's Friend",
      side: defaultValues?.side || 'Bride',
      status: defaultValues?.status || 'Pending',
    },
  });

  const handleSubmit = (values: FormValues) => {
    onSubmit(values);
    form.reset();
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-6 py-4">
        <FormField
          control={form.control}
          name="name"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Guest Name</FormLabel>
              <FormControl>
                <Input placeholder="e.g., John Doe" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <div className="grid grid-cols-2 gap-4">
            <FormField
            control={form.control}
            name="category"
            render={({ field }) => (
                <FormItem>
                <FormLabel>Category</FormLabel>
                <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                    <SelectTrigger>
                        <SelectValue placeholder="Select a category" />
                    </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                        <SelectItem value="Bride's Family">Bride's Family</SelectItem>
                        <SelectItem value="Groom's Family">Groom's Family</SelectItem>
                        <SelectItem value="Bride's Friend">Bride's Friend</SelectItem>
                        <SelectItem value="Groom's Friend">Groom's Friend</SelectItem>
                        <SelectItem value="Mutual Friend">Mutual Friend</SelectItem>
                        <SelectItem value="Work Colleague">Work Colleague</SelectItem>
                        <SelectItem value="Neighbors">Neighbors</SelectItem>
                        <SelectItem value="Papa's Friend">Papa's Friend</SelectItem>
                        <SelectItem value="Mom's Friends">Mom's Friends</SelectItem>
                        <SelectItem value="Brother's Friends">Brother's Friends</SelectItem>
                        <SelectItem value="Sister's Friends">Sister's Friends</SelectItem>
                    </SelectContent>
                </Select>
                <FormMessage />
                </FormItem>
            )}
            />
            <FormField
            control={form.control}
            name="side"
            render={({ field }) => (
                <FormItem>
                <FormLabel>Side</FormLabel>
                <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                    <SelectTrigger>
                        <SelectValue placeholder="Select a side" />
                    </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                        <SelectItem value="Bride">Bride</SelectItem>
                        <SelectItem value="Groom">Groom</SelectItem>
                        <SelectItem value="Couple">Couple</SelectItem>
                    </SelectContent>
                </Select>
                <FormMessage />
                </FormItem>
            )}
            />
        </div>
         <FormField
          control={form.control}
          name="status"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Invitation Status</FormLabel>
              <Select onValueChange={field.onChange} defaultValue={field.value}>
                <FormControl>
                  <SelectTrigger>
                    <SelectValue placeholder="Select status" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  <SelectItem value="Pending">Pending</SelectItem>
                  <SelectItem value="Sent">Sent</SelectItem>
                  <SelectItem value="Attending">Attending</SelectItem>
                  <SelectItem value="Declined">Declined</SelectItem>
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )}
        />
        <Button type="submit" className="w-full">
          {defaultValues?.id ? 'Save Changes' : 'Add Guest'}
        </Button>
      </form>
    </Form>
  );
}
