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

const formSchema = z.object({
  budget: z.coerce.number().min(0, 'Budget must be a positive number.'),
});

interface EditBudgetFormProps {
  currentBudget: number;
  onSubmit: (budget: number) => void;
}

export function EditBudgetForm({ currentBudget, onSubmit }: EditBudgetFormProps) {
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: { budget: currentBudget || 0 },
  });

  const handleSubmit = (values: z.infer<typeof formSchema>) => {
    onSubmit(values.budget);
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-6 py-4">
        <FormField
          control={form.control}
          name="budget"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Estimated Total Budget (₹)</FormLabel>
              <FormControl>
                <Input type="number" placeholder="e.g., 800000" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <Button type="submit" className="w-full">
          Set Budget
        </Button>
      </form>
    </Form>
  );
}
