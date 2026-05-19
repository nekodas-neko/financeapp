import { Progress } from "@/components/ui/progress"
import { formatCurrency } from "@/lib/utils"

interface BudgetCategoryBarProps {
  name: string
  color: string
  amount: number
  total: number
  currency?: string
}

export function BudgetCategoryBar({
  name,
  color,
  amount,
  total,
  currency = "AUD",
}: BudgetCategoryBarProps) {
  const pct = total > 0 ? Math.min(100, (Math.abs(amount) / total) * 100) : 0

  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between text-sm">
        <div className="flex items-center gap-2">
          <span
            className="w-2.5 h-2.5 rounded-full shrink-0"
            style={{ backgroundColor: color }}
          />
          <span className="font-medium">{name}</span>
        </div>
        <span className="text-muted-foreground tabular-nums">
          {formatCurrency(Math.abs(amount), currency)}
        </span>
      </div>
      <Progress
        value={pct}
        className="h-2"
        style={{ "--progress-color": color } as React.CSSProperties}
      />
    </div>
  )
}
