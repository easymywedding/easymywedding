
'use client';

import { useState, useEffect, useMemo } from 'react';
import { useUser, useFirestore, useDoc, useMemoFirebase, errorEmitter, FirestorePermissionError } from '@/firebase';
import { doc, setDoc } from 'firebase/firestore';
import type { UserProfile, BudgetCategory, BudgetItem } from '@/lib/types';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Plus, Download, Printer } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { BudgetDashboard } from '@/components/budget/budget-dashboard';
import { BudgetCategoryList } from '@/components/budget/budget-category-list';
import { AddCategoryForm } from '@/components/budget/add-category-form';
import { AddExpenseForm } from '@/components/budget/add-expense-form';
import { EditBudgetForm } from '@/components/budget/edit-budget-form';
import { Skeleton } from '@/components/ui/skeleton';
import { useRouter } from 'next/navigation';
import { vendorCategories } from '@/lib/data';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import { NotoSansDevanagari } from '@/lib/noto-sans-devanagari';


const defaultCategories: Omit<BudgetCategory, 'id'>[] = vendorCategories
    .filter(vc => !vc.hidden)
    .map(vc => ({ name: vc.name, items: [] }));


export default function BudgetPage() {
  const { user, isUserLoading } = useUser();
  const firestore = useFirestore();
  const router = useRouter();
  const { toast } = useToast();

  const userDocRef = useMemoFirebase(
    () => (user ? doc(firestore, 'users', user.uid) : null),
    [user, firestore]
  );
  const { data: userData, isLoading: isUserDataLoading } = useDoc<UserProfile>(userDocRef);

  const [categories, setCategories] = useState<BudgetCategory[]>([]);
  const [totalBudget, setTotalBudget] = useState(0);

  const [isAddCategoryOpen, setIsAddCategoryOpen] = useState(false);
  const [isAddExpenseOpen, setIsAddExpenseOpen] = useState(false);
  const [isEditBudgetOpen, setIsEditBudgetOpen] = useState(false);
  const [editingCategory, setEditingCategory] = useState<BudgetCategory | null>(null);

  useEffect(() => {
    if (!isUserDataLoading && userData) {
      if (userData.budget && userData.budget.categories.length > 0) {
        setCategories(userData.budget.categories || []);
        setTotalBudget(userData.budget.totalBudget || 0);
      } else {
        // If no budget exists, initialize with default categories
        const initialCategories = defaultCategories.map((cat, index) => ({
          ...cat,
          id: `cat_default_${index}_${Date.now()}`,
        }));
        setCategories(initialCategories);
        setTotalBudget(userData.budget?.totalBudget || 0);
        // Save this initial state to Firestore immediately
        if (user && userDocRef) {
          handleSaveChanges(initialCategories, userData.budget?.totalBudget || 0);
        }
      }
    } else if (!isUserLoading && !isUserDataLoading && !userData) {
       // New user with no data at all
       const initialCategories = defaultCategories.map((cat, index) => ({
        ...cat,
        id: `cat_default_${index}_${Date.now()}`,
      }));
      setCategories(initialCategories);
      setTotalBudget(0);
    }
  }, [userData, isUserDataLoading, isUserLoading, user, userDocRef]);


  const totalSpent = useMemo(() => {
    return categories.reduce((total, category) => {
      return (
        total +
        category.items.reduce((catTotal, item) => catTotal + item.cost, 0)
      );
    }, 0);
  }, [categories]);

  const remainingBudget = totalBudget - totalSpent;
  
  const handleDownloadPdf = () => {
    const doc = new jsPDF();

    // Add the font to jsPDF
    doc.addFileToVFS('NotoSansDevanagari-Regular.ttf', NotoSansDevanagari);
    doc.addFont('NotoSansDevanagari-Regular.ttf', 'NotoSansDevanagari', 'normal');
    doc.setFont('NotoSansDevanagari');

    const formatCurrencyForPdf = (amount: number) => {
      return `₹ ${amount.toFixed(2)}`;
    };

    // Add title
    doc.setFontSize(22);
    doc.text('Wedding Budget Summary', 14, 20);
    doc.setFontSize(11);
    doc.setTextColor(100);
    doc.text(`Generated on: ${new Date().toLocaleDateString()}`, 14, 26);

    // Add summary
    doc.setFontSize(12);
    doc.setTextColor(0);
    doc.text('Overall Budget', 14, 40);
    autoTable(doc, {
        startY: 45,
        head: [['Total Budget', 'Total Spent', 'Remaining']],
        body: [[
            formatCurrencyForPdf(totalBudget), 
            formatCurrencyForPdf(totalSpent), 
            formatCurrencyForPdf(remainingBudget)
        ]],
        theme: 'striped',
        headStyles: { fillColor: [34, 34, 34] },
    });


    // Add detailed expenses
    const tableBody = categories.flatMap(category => {
        const categoryTotal = category.items.reduce((sum, item) => sum + item.cost, 0);
        if (category.items.length === 0) return [];
        return [
            [{ content: category.name, colSpan: 2, styles: { fontStyle: 'bold', fillColor: [230, 230, 230] } }, { content: formatCurrencyForPdf(categoryTotal), styles: { fontStyle: 'bold', halign: 'right', fillColor: [230, 230, 230] }}],
            ...category.items.map(item => ['', item.name, {content: formatCurrencyForPdf(item.cost), styles: {halign: 'right'}}])
        ];
    });
    
    autoTable(doc, {
        startY: (doc as any).lastAutoTable.finalY + 15,
        head: [['Category', 'Expense Item', 'Cost']],
        body: tableBody,
        theme: 'grid',
        headStyles: { fillColor: [34, 34, 34] },
        didParseCell: function (data) {
            if (data.row.raw.length > 0 && (data.row.raw[0] as any).colSpan) {
                data.cell.styles.fontStyle = 'bold';
            }
        }
    });

    doc.save('wedding_budget.pdf');
  };

  const handleSaveChanges = async (
    newCategories: BudgetCategory[],
    newTotalBudget: number
  ) => {
    if (!user || !userDocRef) {
      toast({
        variant: 'destructive',
        title: 'Not logged in',
        description: 'You must be logged in to save changes.',
      });
      return;
    }
    
    const budgetData = {
        totalBudget: newTotalBudget,
        categories: newCategories,
    };

    setDoc(userDocRef, { budget: budgetData }, { merge: true })
      .then(() => {
        toast({ title: 'Budget updated successfully!' });
      })
      .catch((error) => {
        const permissionError = new FirestorePermissionError({
          path: userDocRef.path,
          operation: 'update',
          requestResourceData: { budget: budgetData },
        });
        errorEmitter.emit('permission-error', permissionError);
      });
  };

  const handleSetTotalBudget = (newBudget: number) => {
    setTotalBudget(newBudget);
    handleSaveChanges(categories, newBudget);
    setIsEditBudgetOpen(false);
  };

  const handleAddCategory = (name: string) => {
    const newCategory: BudgetCategory = {
      id: `cat_${Date.now()}`,
      name,
      items: [],
    };
    const newCategories = [...categories, newCategory];
    setCategories(newCategories);
    handleSaveChanges(newCategories, totalBudget);
    setIsAddCategoryOpen(false);
  };

  const handleAddExpense = (
    categoryId: string,
    name: string,
    cost: number
  ) => {
    const newItem: BudgetItem = {
      id: `item_${Date.now()}`,
      name,
      cost,
    };
    const newCategories = categories.map((cat) => {
      if (cat.id === categoryId) {
        return { ...cat, items: [...cat.items, newItem] };
      }
      return cat;
    });
    setCategories(newCategories);
    handleSaveChanges(newCategories, totalBudget);
    setIsAddExpenseOpen(false);
    setEditingCategory(null);
  };
  
  const handleDeleteItem = (categoryId: string, itemId: string) => {
    const newCategories = categories.map(category => {
      if (category.id === categoryId) {
        return {
          ...category,
          items: category.items.filter(item => item.id !== itemId)
        };
      }
      return category;
    });
    setCategories(newCategories);
    handleSaveChanges(newCategories, totalBudget);
  };

  const handleDeleteCategory = (categoryId: string) => {
    const newCategories = categories.filter(category => category.id !== categoryId);
    setCategories(newCategories);
    handleSaveChanges(newCategories, totalBudget);
  };


  const openAddExpenseModal = (category: BudgetCategory) => {
    setEditingCategory(category);
    setIsAddExpenseOpen(true);
  };

  if (isUserLoading || isUserDataLoading) {
    return (
      <div className="container py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-1 space-y-8">
            <Skeleton className="h-64 w-full" />
            <Skeleton className="h-32 w-full" />
          </div>
          <div className="lg:col-span-2 space-y-4">
            <Skeleton className="h-12 w-48" />
            <Skeleton className="h-40 w-full" />
            <Skeleton className="h-40 w-full" />
          </div>
        </div>
      </div>
    );
  }

  if (!user) {
    router.push('/login?redirect=/budget');
    return null;
  }

  return (
    <div className="container py-8 md:py-12">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
        <div>
          <h1 className="font-headline text-4xl md:text-5xl font-bold">
            Wedding Budget
          </h1>
          <p className="mt-2 text-muted-foreground">
            Keep track of your expenses and stay on budget.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" onClick={handleDownloadPdf} disabled>
            <Download className="mr-2" /> Download
          </Button>
          <Button variant="outline" disabled>
            <Printer className="mr-2" /> Print
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        <aside className="lg:col-span-1 lg:sticky top-24 space-y-8">
          <BudgetDashboard
            totalBudget={totalBudget}
            totalSpent={totalSpent}
            remainingBudget={remainingBudget}
            categories={categories}
            onEditBudget={() => setIsEditBudgetOpen(true)}
          />
        </aside>

        <main className="lg:col-span-2 space-y-6">
          <div className="flex justify-end">
            <Dialog open={isAddCategoryOpen} onOpenChange={setIsAddCategoryOpen}>
              <DialogTrigger asChild>
                <Button>
                  <Plus className="mr-2" /> New Category
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Add a New Budget Category</DialogTitle>
                </DialogHeader>
                <AddCategoryForm onSubmit={handleAddCategory} />
              </DialogContent>
            </Dialog>
          </div>
          <BudgetCategoryList
            categories={categories}
            onAddExpense={openAddExpenseModal}
            onDeleteItem={handleDeleteItem}
            onDeleteCategory={handleDeleteCategory}
          />
        </main>
      </div>

      {/* Dialog for adding an expense */}
      <Dialog
        open={isAddExpenseOpen}
        onOpenChange={(isOpen) => {
          if (!isOpen) setEditingCategory(null);
          setIsAddExpenseOpen(isOpen);
        }}
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Add Expense to "{editingCategory?.name}"</DialogTitle>
          </DialogHeader>
          {editingCategory && (
            <AddExpenseForm
              onSubmit={(name, cost) =>
                handleAddExpense(editingCategory.id, name, cost)
              }
            />
          )}
        </DialogContent>
      </Dialog>
      
       {/* Dialog for editing the budget */}
      <Dialog open={isEditBudgetOpen} onOpenChange={setIsEditBudgetOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Set Your Estimated Budget</DialogTitle>
          </DialogHeader>
          <EditBudgetForm
            currentBudget={totalBudget}
            onSubmit={handleSetTotalBudget}
          />
        </DialogContent>
      </Dialog>
    </div>
  );
}

    