"use client"
import { useState, useEffect, useCallback } from "react"
import { getTags } from "../api"
import type { Tag } from "../types"

export function useTags() {
  const [tags, setTags] = useState<Tag[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const refresh = useCallback(() => {
    setLoading(true)
    getTags()
      .then(setTags)
      .catch((e: Error) => setError(e.message))
      .finally(() => setLoading(false))
  }, [])

  useEffect(() => {
    refresh()
  }, [refresh])

  return { tags, loading, error, refresh }
}
