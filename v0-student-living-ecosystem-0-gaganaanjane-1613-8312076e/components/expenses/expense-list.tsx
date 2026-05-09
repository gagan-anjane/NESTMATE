'use client'

import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent } from '@/components/ui/card'
import {
  Receipt,
  Home,
  Zap,
  ShoppingCart,
  Utensils,
  Car,
  Film,
  MoreHorizontal,
} from 'lucide-react'
import type { Expense, Profile, ExpenseSplit } from '@/lib/types'

interface ExpenseWithDetails extends Expense {
  payer: Profile | null
  splits: Array<ExpenseSplit & { user: Profile | null }>
}

interface ExpenseListProps {
  expenses: ExpenseWithDetails[]
  currentUserId: string
}

const categoryIcons: Record<string, React.ReactNode> = {
  rent: <Home className="h-4 w-4" />,
  utilities: <Zap className="h-4 w-4" />,
  groceries: <ShoppingCart className="h-4 w-4" />,
  food: <Utensils className="h-4 w-4" />,
  transport: <Car className="h-4 w-4" />,
  entertainment: <Film className="h-4 w-4" />,
  other: <MoreHorizontal className="h-4 w-4" />,
}

const categoryColors: Record<string, string> = {
  rent: 'bg-blue-100 text-blue-700',
  utilities: 'bg-yellow-100 text-yellow-700',
  groceries: 'bg-green-100 text-green-700',
  food: 'bg-orange-100 text-orange-700',
  transport: 'bg-purple-100 text-purple-700',
  entertainment: 'bg-pink-100 text-pink-700',
  other: 'bg-gray-100 text-gray-700',
}

export function ExpenseList({ expenses, currentUserId }: ExpenseListProps) {
  if (expenses.length === 0) {
    return (
      <div className="text-center py-16 border border-dashed border-border rounded-xl">
        <Receipt className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
        <h3 className="text-lg font-medium text-foreground mb-2">No expenses yet</h3>
        <p className="text-muted-foreground">
          Add your first expense to start splitting costs
        </p>
      </div>
    )
  }

  // Group expenses by date
  const groupedExpenses = expenses.reduce((acc, expense) => {
    const date = new Date(expense.created_at).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    })
    if (!acc[date]) acc[date] = []
    acc[date].push(expense)
    return acc
  }, {} as Record<string, ExpenseWithDetails[]>)

  return (
    <div className="space-y-6">
      <h2 className="text-lg font-semibold text-foreground">Expenses</h2>
      
      {Object.entries(groupedExpenses).map(([date, dateExpenses]) => (
        <div key={date}>
          <h3 className="text-sm font-medium text-muted-foreground mb-3">{date}</h3>
          <div className="space-y-3">
            {dateExpenses.map((expense) => (
              <ExpenseCard
                key={expense.id}
                expense={expense}
                currentUserId={currentUserId}
              />
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}

function ExpenseCard({
  expense,
  currentUserId,
}: {
  expense: ExpenseWithDetails
  currentUserId: string
}) {
  const isPayer = expense.paid_by === currentUserId
  const userSplit = expense.splits?.find((s) => s.user_id === currentUserId)
  const yourShare = userSplit ? Number(userSplit.amount) : 0

  return (
    <Card className="hover:shadow-sm transition-shadow">
      <CardContent className="p-4">
        <div className="flex items-center gap-4">
          {/* Category Icon */}
          <div className={`h-10 w-10 rounded-lg flex items-center justify-center ${categoryColors[expense.category] || categoryColors.other}`}>
            {categoryIcons[expense.category] || categoryIcons.other}
          </div>

          {/* Expense Info */}
          <div className="flex-1 min-w-0">
            <h4 className="font-medium text-foreground truncate">{expense.title}</h4>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Avatar className="h-4 w-4">
                <AvatarFallback className="text-[8px]">
                  {expense.payer?.full_name?.charAt(0) || 'U'}
                </AvatarFallback>
              </Avatar>
              <span>
                {isPayer ? 'You' : expense.payer?.full_name || 'Someone'} paid
              </span>
            </div>
          </div>

          {/* Amount */}
          <div className="text-right shrink-0">
            <p className="font-semibold text-foreground">
              ₹{Number(expense.amount).toLocaleString()}
            </p>
            {yourShare > 0 && (
              <p className={`text-sm ${isPayer ? 'text-green-600' : 'text-red-600'}`}>
                {isPayer ? 'You lent' : 'You owe'} ₹{yourShare.toLocaleString()}
              </p>
            )}
          </div>
        </div>

        {/* Split Info */}
        {expense.splits && expense.splits.length > 0 && (
          <div className="mt-3 pt-3 border-t border-border">
            <div className="flex flex-wrap gap-2">
              {expense.splits.map((split) => (
                <Badge
                  key={split.id}
                  variant={split.is_settled ? 'secondary' : 'outline'}
                  className="text-xs"
                >
                  {split.user?.full_name?.split(' ')[0] || 'User'}: ₹{Number(split.amount).toLocaleString()}
                  {split.is_settled && ' (Settled)'}
                </Badge>
              ))}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
