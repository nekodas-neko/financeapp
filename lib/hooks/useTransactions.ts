"use client"
import { useState, useEffect } from "react"
import { getTransactions, type TransactionQuery } from "../api"
import type { Transaction } from "../types"

export function useTransactions(query: TransactionQuery = {}) {
  const [transactions, setTransactions] = useState<Transaction[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const key = JSON.stringify(query)

  useEffect(() => {
    setLoading(true)
    getTransactions(query)
      .then(setTransactions)
      .catch((e: Error) => setError(e.message))
      .finally(() => setLoading(false))
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key])

  return { transactions, loading, error }
}
