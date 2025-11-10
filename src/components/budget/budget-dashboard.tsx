'use client';

import type { BudgetCategory } from '@/lib/types';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartConfig,
} from '@/components/ui/chart';
import { PieChart, Pie, Cell, Tooltip } from 'recharts';
import { Button } from '../ui/button';
import { Edit } from 'lucide-react';

interface BudgetDashboardProps {
  totalBudget: number;
  totalSpent: number;
  remainingBudget: number;
  categories: BudgetCategory[];
  onEditBudget: () => void;
}

const chartColors = [
  'hsl(var(--chart-1))',
  'hsl(var(--chart-2))',
  'hsl(var(--chart-3))',
  'hsl(var(--chart-4))',
  'hsl(var(--chart-5))',
  '#f59e0b',
  '#10b981',
  '#3b82f6',
  '#8b5cf6',
  '#ec4899',
];

export function BudgetDashboard({
  totalBudget,
  totalSpent,
  remainingBudget,
  categories,
  onEditBudget,
}: BudgetDashboardProps) {

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0,
    }).format(amount);
  };
  
  const chartData = categories.map((category, index) => ({
    name: category.name,
    value: category.items.reduce((sum, item) => sum + item.cost, 0),
    fill: chartColors[index % chartColors.length],
  })).filter(data => data.value > 0);

  const chartConfig = categories.reduce((acc, category, index) => {
    acc[category.name] = {
      label: category.name,
      color: chartColors[index % chartColors.length],
    };
    return acc;
  }, {} as ChartConfig);

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Budget Overview</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex justify-between items-baseline">
            <span className="text-muted-foreground">Total Budget</span>
            <div className='flex items-center gap-2'>
              <span className="text-2xl font-bold">
                {formatCurrency(totalBudget)}
              </span>
               <Button variant="ghost" size="icon" className="h-6 w-6" onClick={onEditBudget}>
                <Edit className="h-4 w-4" />
              </Button>
            </div>
          </div>
          <div className="flex justify-between items-baseline">
            <span className="text-muted-foreground">Total Spent</span>
            <span className="font-semibold text-destructive">
              {formatCurrency(totalSpent)}
            </span>
          </div>
          <div className="flex justify-between items-baseline">
            <span className="text-muted-foreground">Remaining</span>
            <span className="font-semibold text-green-600">
              {formatCurrency(remainingBudget)}
            </span>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Expense Breakdown</CardTitle>
          <CardDescription>
            Visual representation of your spending.
          </CardDescription>
        </CardHeader>
        <CardContent>
          {totalSpent > 0 ? (
            <ChartContainer
              config={chartConfig}
              className="mx-auto aspect-square h-[250px]"
            >
              <PieChart>
                <Tooltip
                  cursor={false}
                  content={
                    <ChartTooltipContent
                      hideLabel
                      formatter={(value, name) => (
                        <div className="flex items-center justify-between gap-4 w-full">
                          <span>{name}</span>
                          <span className="font-bold">{formatCurrency(Number(value))}</span>
                        </div>
                      )}
                    />
                  }
                />
                <Pie
                  data={chartData}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  outerRadius={100}
                  innerRadius={70}
                  strokeWidth={2}
                >
                  {chartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.fill} />
                  ))}
                </Pie>
              </PieChart>
            </ChartContainer>
          ) : (
            <div className="flex flex-col items-center justify-center h-[250px] text-center text-muted-foreground">
                <p>Your chart will appear here once you add some expenses.</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
