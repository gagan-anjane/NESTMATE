import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { ArrowDownLeft, ArrowUpRight, Scale } from 'lucide-react'

interface ExpenseSummaryProps {
  youOwe: number
  youAreOwed: number
}

export function ExpenseSummary({ youOwe, youAreOwed }: ExpenseSummaryProps) {
  const balance = youAreOwed - youOwe

  return (
    <Card className="sticky top-20">
      <CardHeader>
        <CardTitle className="text-lg">Your Balance</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Net Balance */}
        <div className="text-center p-4 rounded-xl bg-secondary/50">
          <Scale className="h-8 w-8 mx-auto mb-2 text-primary" />
          <p className="text-sm text-muted-foreground mb-1">Net Balance</p>
          <p className={`text-3xl font-bold ${balance >= 0 ? 'text-green-600' : 'text-red-600'}`}>
            {balance >= 0 ? '+' : '-'}₹{Math.abs(balance).toLocaleString()}
          </p>
        </div>

        {/* You Owe */}
        <div className="flex items-center justify-between p-4 rounded-lg border border-border">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-full bg-red-100 flex items-center justify-center">
              <ArrowUpRight className="h-5 w-5 text-red-600" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">You Owe</p>
              <p className="font-semibold text-foreground">₹{youOwe.toLocaleString()}</p>
            </div>
          </div>
        </div>

        {/* You Are Owed */}
        <div className="flex items-center justify-between p-4 rounded-lg border border-border">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-full bg-green-100 flex items-center justify-center">
              <ArrowDownLeft className="h-5 w-5 text-green-600" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">You Are Owed</p>
              <p className="font-semibold text-foreground">₹{youAreOwed.toLocaleString()}</p>
            </div>
          </div>
        </div>

        {/* Quick Tips */}
        <div className="p-4 rounded-lg bg-primary/5 border border-primary/10">
          <h4 className="font-medium text-sm text-foreground mb-2">Quick Tips</h4>
          <ul className="text-xs text-muted-foreground space-y-1">
            <li>Add expenses as they happen for accurate tracking</li>
            <li>Settle up regularly to keep balances clear</li>
            <li>Use categories to track spending patterns</li>
          </ul>
        </div>
      </CardContent>
    </Card>
  )
}
