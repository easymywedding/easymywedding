'use client';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { useState } from 'react';

const checklistItems = [
  {
    category: '12+ Months Out',
    tasks: [
      'Set a wedding budget',
      'Create a preliminary guest list',
      'Choose a wedding date and time',
      'Book your venue',
      'Hire a wedding planner (if using one)',
      'Research photographers, videographers, caterers, and entertainment',
    ],
  },
  {
    category: '9-12 Months Out',
    tasks: [
      'Book your photographer and videographer',
      'Start shopping for your wedding attire',
      'Book your caterer',
      'Reserve hotel room blocks for guests',
      'Launch your wedding website',
    ],
  },
  {
    category: '6-9 Months Out',
    tasks: [
      'Order wedding invitations',
      'Book entertainment (DJ, band)',
      'Hire a florist and decorator',
      'Arrange transportation for the wedding day',
      'Start planning your honeymoon',
    ],
  },
  {
    category: '4-6 Months Out',
    tasks: [
      'Send out wedding invitations',
      'Purchase wedding rings',
      'Book your makeup artist and hairstylist',
      'Schedule trial runs for hair and makeup',
      'Finalize the menu with your caterer',
    ],
  },
  {
    category: '2-3 Months Out',
    tasks: [
      'Apply for a marriage license',
      'Finalize ceremony details with your officiant',
      'Order your wedding cake',
      'Plan the wedding ceremony and reception timeline',
      'Purchase wedding favors for guests',
    ],
  },
  {
    category: '1 Month Out',
    tasks: [
      'Confirm all details with your vendors',
      'Finalize your guest list and seating chart',
      'Have your final wedding attire fitting',
      'Write your wedding vows',
      'Pack for your honeymoon',
    ],
  },
];

export default function ChecklistPage() {
    const [checkedTasks, setCheckedTasks] = useState<Record<string, boolean>>({});

    const handleCheckChange = (task: string) => {
        setCheckedTasks(prev => ({ ...prev, [task]: !prev[task] }));
    };

  return (
    <div className="container py-12 md:py-16">
      <div className="text-center max-w-2xl mx-auto">
        <h1 className="font-headline text-4xl md:text-5xl font-bold">
          Ultimate Wedding Checklist
        </h1>
        <p className="mt-4 text-muted-foreground text-lg">
          Stay organized and on track with our comprehensive wedding planning timeline.
        </p>
      </div>
      <div className="max-w-4xl mx-auto mt-12 space-y-8">
        {checklistItems.map((section, index) => (
          <Card key={index}>
            <CardHeader>
              <CardTitle className="font-headline text-3xl">{section.category}</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-4">
                {section.tasks.map((task, taskIndex) => (
                  <li key={taskIndex} className="flex items-center gap-4">
                    <Checkbox
                      id={`task-${index}-${taskIndex}`}
                      checked={!!checkedTasks[task]}
                      onCheckedChange={() => handleCheckChange(task)}
                    />
                    <label
                      htmlFor={`task-${index}-${taskIndex}`}
                      className={`text-lg ${
                        checkedTasks[task] ? 'text-muted-foreground line-through' : 'text-foreground'
                      } transition-colors`}
                    >
                      {task}
                    </label>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
