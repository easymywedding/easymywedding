'use client';

import type { BudgetCategory } from '@/lib/types';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Button } from '@/components/ui/button';
import { Plus, Trash2 } from 'lucide-react';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';

interface BudgetCategoryListProps {
  categories: BudgetCategory[];
  onAddExpense: (category: BudgetCategory) => void;
  onDeleteItem: (categoryId: string, itemId: string) => void;
  onDeleteCategory: (categoryId: string) => void;
}

export function BudgetCategoryList({
  categories,
  onAddExpense,
  onDeleteItem,
  onDeleteCategory
}: BudgetCategoryListProps) {
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0,
    }).format(amount);
  };

  return (
    <div className="space-y-4">
      {categories.length === 0 ? (
        <div className="text-center py-16 border-2 border-dashed rounded-lg flex flex-col items-center">
            <h2 className="text-2xl font-semibold text-muted-foreground">No Categories Yet</h2>
            <p className="mt-2 text-muted-foreground">Click "New Category" to start building your budget.</p>
        </div>
      ) : (
        <Accordion type="multiple" defaultValue={categories.map(c => c.id)} className="w-full space-y-4">
          {categories.map((category) => {
            const categoryTotal = category.items.reduce(
              (sum, item) => sum + item.cost,
              0
            );
            return (
              <AccordionItem value={category.id} key={category.id} className="border-b-0">
                <div className="border rounded-lg">
                <AccordionTrigger className="p-4 hover:no-underline data-[state=open]:border-b">
                  <div className="flex justify-between items-center w-full">
                    <span className="font-semibold text-lg">{category.name}</span>
                    <span className="font-semibold text-muted-foreground">
                      {formatCurrency(categoryTotal)}
                    </span>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="p-4 text-sm">
                  <div className="space-y-3">
                    {category.items.map((item) => (
                      <div
                        key={item.id}
                        className="flex justify-between items-center"
                      >
                        <p className="text-muted-foreground">{item.name}</p>
                        <div className="flex items-center gap-4">
                            <p>{formatCurrency(item.cost)}</p>
                            <AlertDialog>
                              <AlertDialogTrigger asChild>
                                <Button variant="ghost" size="icon" className="h-6 w-6">
                                    <Trash2 className="h-4 w-4 text-destructive" />
                                </Button>
                              </AlertDialogTrigger>
                              <AlertDialogContent>
                                <AlertDialogHeader>
                                    <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                                    <AlertDialogDescription>
                                        This will permanently delete the expense "{item.name}".
                                    </AlertDialogDescription>
                                </AlertDialogHeader>
                                <AlertDialogFooter>
                                    <AlertDialogCancel>Cancel</AlertDialogCancel>
                                    <AlertDialogAction onClick={() => onDeleteItem(category.id, item.id)}>Delete</AlertDialogAction>
                                </AlertDialogFooter>
                              </AlertDialogContent>
                            </AlertDialog>
                        </div>
                      </div>
                    ))}
                    {category.items.length === 0 && (
                        <p className="text-center text-muted-foreground py-4">No expenses added yet.</p>
                    )}
                    <div className="flex justify-between items-center mt-4 pt-4 border-t">
                        <AlertDialog>
                          <AlertDialogTrigger asChild>
                            <Button variant="link" className="p-0 h-auto text-destructive">Delete Category</Button>
                          </AlertDialogTrigger>
                          <AlertDialogContent>
                                <AlertDialogHeader>
                                    <AlertDialogTitle>Delete "{category.name}"?</AlertDialogTitle>
                                    <AlertDialogDescription>
                                        This will permanently delete the category and all its expenses. This action cannot be undone.
                                    </AlertDialogDescription>
                                </AlertDialogHeader>
                                <AlertDialogFooter>
                                    <AlertDialogCancel>Cancel</AlertDialogCancel>
                                    <AlertDialogAction onClick={() => onDeleteCategory(category.id)}>Delete</AlertDialogAction>
                                </AlertDialogFooter>
                              </AlertDialogContent>
                        </AlertDialog>
                        <Button
                        variant="outline"
                        size="sm"
                        onClick={() => onAddExpense(category)}
                        >
                        <Plus className="mr-2 h-4 w-4" /> Add Expense
                        </Button>
                    </div>
                  </div>
                </AccordionContent>
                </div>
              </AccordionItem>
            );
          })}
        </Accordion>
      )}
    </div>
  );
}
