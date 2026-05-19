"use client"
import { useState } from "react"
import { useTheme } from "next-themes"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { toast } from "sonner"
import { Sun, Moon, Monitor, CheckCircle, XCircle, ChevronLeft } from "lucide-react"
import Link from "next/link"

export default function SettingsPage() {
  const { theme, setTheme } = useTheme()
  const [testing, setTesting] = useState(false)
  const [testResult, setTestResult] = useState<"ok" | "fail" | null>(null)

  const apiBase = process.env.NEXT_PUBLIC_API_BASE_URL ?? "Not configured"

  async function handleTestConnection() {
    setTesting(true)
    setTestResult(null)
    try {
      const res = await fetch("/api/accounts")
      if (res.ok) {
        setTestResult("ok")
        toast.success("Connection successful")
      } else {
        setTestResult("fail")
        toast.error(`Connection failed: ${res.status}`)
      }
    } catch {
      setTestResult("fail")
      toast.error("Connection failed")
    } finally {
      setTesting(false)
    }
  }

  return (
    <div className="px-4 pt-6 pb-4 space-y-4 max-w-lg mx-auto">
      <div className="flex items-center gap-2 mb-2">
        <Link href="/dashboard" className="text-muted-foreground hover:text-foreground">
          <ChevronLeft className="h-5 w-5" />
        </Link>
        <h1 className="text-2xl font-bold tracking-tight">Settings</h1>
      </div>

      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base">API Connection</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="flex items-start justify-between gap-2">
            <div>
              <p className="text-xs text-muted-foreground">Base URL</p>
              <p className="text-sm font-mono break-all">{apiBase}</p>
            </div>
          </div>
          <Separator />
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs text-muted-foreground">API Key</p>
              <Badge variant="secondary" className="mt-0.5">Configured</Badge>
            </div>
            {testResult === "ok" && (
              <CheckCircle className="h-5 w-5 text-emerald-500" />
            )}
            {testResult === "fail" && (
              <XCircle className="h-5 w-5 text-destructive" />
            )}
          </div>
          <Button
            variant="outline"
            size="sm"
            className="w-full"
            onClick={handleTestConnection}
            disabled={testing}
          >
            {testing ? "Testing…" : "Test Connection"}
          </Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base">Appearance</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-3 gap-2">
            {(["light", "dark", "system"] as const).map((t) => (
              <Button
                key={t}
                variant={theme === t ? "default" : "outline"}
                size="sm"
                className="flex gap-1.5 capitalize"
                onClick={() => setTheme(t)}
              >
                {t === "light" && <Sun className="h-3.5 w-3.5" />}
                {t === "dark" && <Moon className="h-3.5 w-3.5" />}
                {t === "system" && <Monitor className="h-3.5 w-3.5" />}
                {t}
              </Button>
            ))}
          </div>
        </CardContent>
      </Card>

      <p className="text-xs text-muted-foreground text-center">
        FinanceAgent • {new Date().getFullYear()}
      </p>
    </div>
  )
}
