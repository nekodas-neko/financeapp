"use client"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { LayoutDashboard, CreditCard, ArrowLeftRight, PieChart } from "lucide-react"
import { cn } from "@/lib/utils"

const TABS = [
  { href: "/dashboard", label: "Home", Icon: LayoutDashboard },
  { href: "/accounts", label: "Accounts", Icon: CreditCard },
  { href: "/transactions", label: "Txns", Icon: ArrowLeftRight },
  { href: "/budgeting", label: "Budget", Icon: PieChart },
]

export function BottomNav() {
  const pathname = usePathname()
  return (
    <nav className="fixed bottom-0 inset-x-0 h-16 border-t bg-background z-50 flex items-center safe-pb">
      {TABS.map(({ href, label, Icon }) => (
        <Link
          key={href}
          href={href}
          className={cn(
            "flex flex-col items-center justify-center flex-1 gap-0.5 text-xs py-2",
            pathname.startsWith(href) ? "text-primary" : "text-muted-foreground"
          )}
        >
          <Icon className="h-5 w-5" />
          {label}
        </Link>
      ))}
    </nav>
  )
}
