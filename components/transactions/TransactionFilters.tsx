"use client"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Input } from "@/components/ui/input"
import type { BankAccount } from "@/lib/types"

interface Filters {
  accountId: string
  from: string
  to: string
}

interface TransactionFiltersProps {
  accounts: BankAccount[]
  filters: Filters
  onChange: (filters: Filters) => void
}

export function TransactionFilters({
  accounts,
  filters,
  onChange,
}: TransactionFiltersProps) {
  return (
    <div className="space-y-2">
      <Select
        value={filters.accountId || "all"}
        onValueChange={(v) =>
          onChange({ ...filters, accountId: v === "all" ? "" : (v ?? "") })
        }
      >
        <SelectTrigger className="w-full">
          <SelectValue placeholder="All accounts" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">All accounts</SelectItem>
          {accounts.map((a) => (
            <SelectItem key={a.id} value={a.id}>
              {a.customName || a.name}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      <div className="flex gap-2">
        <Input
          type="date"
          value={filters.from}
          onChange={(e) => onChange({ ...filters, from: e.target.value })}
          className="flex-1 text-sm"
          placeholder="From"
        />
        <Input
          type="date"
          value={filters.to}
          onChange={(e) => onChange({ ...filters, to: e.target.value })}
          className="flex-1 text-sm"
          placeholder="To"
        />
      </div>
    </div>
  )
}
