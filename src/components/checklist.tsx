'use client';
import { useState, useEffect, useMemo } from 'react';
import {
  useUser,
  useFirestore,
  useDoc,
  useMemoFirebase,
} from '@/firebase';
import { doc, setDoc } from 'firebase/firestore';
import type { UserProfile, ChecklistItem, ChecklistCategory } from '@/lib/types';
import { initialChecklist } from '@/lib/data';
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from '@/components/ui/collapsible';
import { Checkbox } from '@/components/ui/checkbox';
import { Progress } from '@/components/ui/progress';
import { Button } from '@/components/ui/button';
import { ChevronDown, Plus, Trash2, Edit, Check as CheckIcon } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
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
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';
import { differenceInMonths, formatDistanceToNowStrict } from 'date-fns';

export function Checklist() {
  const { user } = useUser();
  const firestore = useFirestore();
  const { toast } = useToast();

  const userDocRef = useMemoFirebase(
    () => (user ? doc(firestore, 'users', user.uid) : null),
    [user, firestore]
  );
  const { data: userData } = useDoc<UserProfile>(userDocRef);

  const [checklist, setChecklist] = useState<ChecklistCategory[]>(initialChecklist);
  const [openCategories, setOpenCategories] = useState<string[]>(
    initialChecklist.map((c) => c.id)
  );

  const [newItemText, setNewItemText] = useState('');
  const [showAddDialog, setShowAddDialog] = useState(false);
  const [currentCategory, setCurrentCategory] = useState<string | null>(null);
  
  const [editingCategoryId, setEditingCategoryId] = useState<string | null>(null);
  const [editingCategoryTitle, setEditingCategoryTitle] = useState('');


  const dynamicChecklist = useMemo(() => {
    if (!userData?.weddingDate) {
      return checklist;
    }

    const weddingDate = new Date(userData.weddingDate);
    const now = new Date();

    const sortedChecklist = [...checklist].map(category => {
      const monthsUntilWedding = differenceInMonths(weddingDate, now);
      
      let dynamicTitle = category.title;
      
      if (category.months) {
        const monthsDiff = monthsUntilWedding - category.months;

        if (monthsUntilWedding < 0) {
            dynamicTitle = "After the Wedding";
        } else if (monthsDiff < -1) {
            const timeAgo = formatDistanceToNowStrict(new Date(now.getFullYear(), now.getMonth() + monthsDiff, now.getDate()), { addSuffix: true });
            dynamicTitle = `Was Due ${timeAgo}`;
        } else if (monthsDiff === -1) {
            dynamicTitle = `Due Last Month`;
        } else if (monthsDiff === 0) {
            dynamicTitle = 'Due This Month';
        } else if (monthsDiff > 0) {
            const timeFromNow = formatDistanceToNowStrict(new Date(now.getFullYear(), now.getMonth() + monthsDiff, now.getDate()));
            dynamicTitle = `Due in ${timeFromNow}`;
        }
      }
      
      return { ...category, title: dynamicTitle };
    }).sort((a, b) => (a.months || 99) - (b.months || 99));

    return sortedChecklist.sort((a, b) => {
        const aMonths = a.months ?? 99;
        const bMonths = b.months ?? 99;
        return aMonths - bMonths;
    });

  }, [checklist, userData?.weddingDate]);


  useEffect(() => {
    if (userData?.checklist) {
      const mergedChecklist = initialChecklist.map(category => {
        const userCategory = userData.checklist.find(uc => uc.id === category.id);
        if (userCategory) {
          const mergedItems = category.items.map(item => {
            const userItem = userCategory.items.find(ui => ui.id === item.id);
            return userItem || item;
          }).filter(item => userCategory.items.some(ui => ui.id === item.id));

          const newCustomItems = userCategory.items.filter(ui => ui.id.startsWith('custom-'));
          const existingCustomItems = category.items.filter(i => i.id.startsWith('custom-'));
          const allCustomItems = [...existingCustomItems, ...newCustomItems].filter(
            (v, i, a) => a.findIndex(t => t.id === v.id) === i
          );

           return { ...userCategory, items: [...mergedItems, ...allCustomItems] };
        }
        return category;
      });

      const finalChecklist = mergedChecklist.filter(category =>
        userData.checklist.some(userCategory => userCategory.id === category.id)
      );
      
      const newCategories = userData.checklist.filter(uc => !initialChecklist.some(c => c.id === uc.id));
      setChecklist([...finalChecklist, ...newCategories]);
    }
  }, [userData]);


  const handleSaveChanges = async (newChecklist: ChecklistCategory[]) => {
    if (!user) return;
    setChecklist(newChecklist);
    await setDoc(userDocRef, { checklist: newChecklist }, { merge: true });
  }

  const handleToggle = (categoryId: string, itemId: string, completed: boolean) => {
    const newChecklist = checklist.map((category) => {
      if (category.id === categoryId) {
        return {
          ...category,
          items: category.items.map((item) =>
            item.id === itemId ? { ...item, completed } : item
          ),
        };
      }
      return category;
    });
    handleSaveChanges(newChecklist);
  };

  const handleAddNewItem = () => {
    if (!newItemText.trim() || !currentCategory) return;
    
    const newChecklist = checklist.map(category => {
        if (category.id === currentCategory) {
            const newItem: ChecklistItem = {
                id: `custom-${Date.now()}`,
                text: newItemText,
                completed: false
            };
            return { ...category, items: [...category.items, newItem] };
        }
        return category;
    });

    handleSaveChanges(newChecklist);
    toast({ title: 'Item added successfully!' });
    setNewItemText('');
    setShowAddDialog(false);
    setCurrentCategory(null);
  }

  const handleDeleteItem = (categoryId: string, itemId: string) => {
    const newChecklist = checklist.map((category) => {
        if (category.id === categoryId) {
            return {
                ...category,
                items: category.items.filter((item) => item.id !== itemId),
            };
        }
        return category;
    });

    handleSaveChanges(newChecklist);
    toast({ title: 'Item removed successfully.' });
  }
  
  const handleDeleteCategory = (categoryId: string) => {
    const newChecklist = checklist.filter(category => category.id !== categoryId);
    handleSaveChanges(newChecklist);
    toast({ title: 'Category removed successfully.' });
  };
  
  const handleStartEditCategory = (category: ChecklistCategory) => {
    setEditingCategoryId(category.id);
    setEditingCategoryTitle(category.title);
  };

  const handleSaveCategoryTitle = (categoryId: string) => {
    if (!editingCategoryTitle.trim()) {
        toast({ variant: 'destructive', title: 'Title cannot be empty.' });
        return;
    }
    const newChecklist = checklist.map(category => 
        category.id === categoryId ? { ...category, title: editingCategoryTitle } : category
    );
    handleSaveChanges(newChecklist);
    setEditingCategoryId(null);
    toast({ title: 'Category title updated!' });
  };


  const totalItems = checklist.reduce((acc, cat) => acc + cat.items.length, 0);
  const completedItems = checklist.reduce((acc, cat) => acc + cat.items.filter(item => item.completed).length, 0);
  const progress = totalItems > 0 ? (completedItems / totalItems) * 100 : 0;

  const displayList = userData?.weddingDate ? dynamicChecklist : checklist;

  return (
    <div className="container py-12 md:py-16">
      <div className="max-w-4xl mx-auto">
        <div className="mb-8">
            <h1 className="font-headline text-4xl md:text-5xl font-bold">
                Your Wedding Checklist
            </h1>
            <p className="text-muted-foreground mt-2">
                {completedItems} of {totalItems} tasks completed
            </p>
            <Progress value={progress} className="mt-4" />
        </div>

        <div className="space-y-4">
          {displayList.map((category) => (
            <Collapsible
              key={category.id}
              className="border rounded-lg"
              open={openCategories.includes(category.id)}
              onOpenChange={(isOpen) =>
                setOpenCategories(
                  isOpen
                    ? [...openCategories, category.id]
                    : openCategories.filter((id) => id !== category.id)
                )
              }
            >
              <div className="flex items-center justify-between p-4 bg-card hover:bg-muted transition-colors rounded-t-lg">
                {editingCategoryId === category.id ? (
                  <div className="flex-grow flex items-center gap-2">
                    <Input 
                      value={editingCategoryTitle} 
                      onChange={(e) => setEditingCategoryTitle(e.target.value)}
                      onKeyDown={(e) => { if(e.key === 'Enter') handleSaveCategoryTitle(category.id)}}
                      className="text-xl font-semibold"
                    />
                    <Button size="icon" onClick={() => handleSaveCategoryTitle(category.id)}>
                      <CheckIcon className="h-5 w-5" />
                    </Button>
                  </div>
                ) : (
                  <div className="flex items-center gap-2">
                    <h2 className="text-xl font-semibold">{category.title}</h2>
                    <Button variant="ghost" size="icon" className="h-6 w-6" onClick={() => handleStartEditCategory(category)}>
                        <Edit className="h-4 w-4" />
                    </Button>
                  </div>
                )}
                <CollapsibleTrigger asChild>
                  <Button variant="ghost" size="icon">
                    <ChevronDown className="h-5 w-5 transition-transform data-[state=open]:rotate-180" />
                  </Button>
                </CollapsibleTrigger>
              </div>

              <CollapsibleContent className="p-4 space-y-1">
                {category.items.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center space-x-3 p-3 rounded-md hover:bg-muted/50 group"
                  >
                    <Checkbox
                      id={`${category.id}-${item.id}`}
                      checked={item.completed}
                      onCheckedChange={(checked) =>
                        handleToggle(category.id, item.id, !!checked)
                      }
                    />
                    <label
                      htmlFor={`${category.id}-${item.id}`}
                      className={`flex-grow text-sm font-medium leading-none ${
                        item.completed
                          ? 'text-muted-foreground line-through'
                          : ''
                      }`}
                    >
                      {item.text}
                    </label>
                    <AlertDialog>
                      <AlertDialogTrigger asChild>
                         <Button variant="ghost" size="icon" className="h-6 w-6 opacity-0 group-hover:opacity-100 text-muted-foreground hover:text-destructive">
                            <Trash2 className="h-4 w-4" />
                         </Button>
                      </AlertDialogTrigger>
                      <AlertDialogContent>
                        <AlertDialogHeader>
                            <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                            <AlertDialogDescription>
                                This will permanently remove the task "{item.text}" from your checklist.
                            </AlertDialogDescription>
                        </AlertDialogHeader>
                        <AlertDialogFooter>
                            <AlertDialogCancel>Cancel</AlertDialogCancel>
                            <AlertDialogAction onClick={() => handleDeleteItem(category.id, item.id)}>
                                Delete
                            </AlertDialogAction>
                        </AlertDialogFooter>
                      </AlertDialogContent>
                    </AlertDialog>
                  </div>
                ))}
                 <div className="flex justify-between items-center mt-4 pt-4 border-t">
                    <AlertDialog>
                        <AlertDialogTrigger asChild>
                        <Button variant="link" size="sm" className="p-0 h-auto text-destructive">Delete Category</Button>
                        </AlertDialogTrigger>
                        <AlertDialogContent>
                            <AlertDialogHeader>
                                <AlertDialogTitle>Delete "{category.title}"?</AlertDialogTitle>
                                <AlertDialogDescription>
                                    This will permanently delete the category and all its tasks. This action cannot be undone.
                                </AlertDialogDescription>
                            </AlertDialogHeader>
                            <AlertDialogFooter>
                                <AlertDialogCancel>Cancel</AlertDialogCancel>
                                <AlertDialogAction onClick={() => handleDeleteCategory(category.id)}>Delete</AlertDialogAction>
                            </AlertDialogFooter>
                        </AlertDialogContent>
                    </AlertDialog>
                    <Dialog open={showAddDialog && currentCategory === category.id} onOpenChange={(isOpen) => {
                        if (!isOpen) {
                            setShowAddDialog(false);
                            setCurrentCategory(null);
                        }
                    }}>
                        <DialogTrigger asChild>
                            <Button variant="outline" size="sm" onClick={() => {
                                setCurrentCategory(category.id);
                                setShowAddDialog(true);
                            }}>
                            <Plus className="mr-2 h-4 w-4" /> Add Task
                            </Button>
                        </DialogTrigger>
                        <DialogContent>
                            <DialogHeader>
                                <DialogTitle>Add a new task to "{category.title}"</DialogTitle>
                            </DialogHeader>
                            <div className="grid gap-4 py-4">
                                <Input 
                                    value={newItemText}
                                    onChange={(e) => setNewItemText(e.target.value)}
                                    placeholder="E.g., Finalize guest list"
                                    onKeyDown={(e) => { if(e.key === 'Enter') handleAddNewItem()}}
                                />
                            </div>
                            <Button onClick={handleAddNewItem}>Add Task</Button>
                        </DialogContent>
                    </Dialog>
                </div>
              </CollapsibleContent>
            </Collapsible>
          ))}
        </div>
      </div>
    </div>
  );
}
