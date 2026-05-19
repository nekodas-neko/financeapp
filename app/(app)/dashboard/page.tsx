import { TotalBalanceCard } from "@/components/dashboard/TotalBalanceCard"
import { RecentTransactionsList } from "@/components/dashboard/RecentTransactionsList"
import { PageHeader } from "@/components/layout/PageHeader"

export default function DashboardPage() {
  return (
    <div className="px-4 pt-6 pb-4 space-y-4">
      <PageHeader title="Dashboard" />
      <TotalBalanceCard />
      <RecentTransactionsList />
    </div>
  )
}
