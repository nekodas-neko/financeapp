import type {
  BankAccount,
  Transaction,
  Tag,
  SetCustomNameBody,
  AssignTagsBody,
  CreateTagBody,
} from "./types"

async function apiFetch<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(path, { ...init })
  if (!res.ok) throw new Error(`API error ${res.status}: ${await res.text()}`)
  return res.json() as Promise<T>
}

export const getAccounts = () => apiFetch<BankAccount[]>("/api/accounts")

export const setAccountCustomName = (id: string, body: SetCustomNameBody) =>
  apiFetch<BankAccount>(`/api/accounts/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  })

export interface TransactionQuery {
  page?: number
  pageSize?: number
  accountId?: string
  from?: string
  to?: string
  sort?: string
  _refresh?: number
}

export const getTransactions = (q: TransactionQuery = {}) => {
  const params = new URLSearchParams()
  if (q.page) params.set("page", String(q.page))
  if (q.pageSize) params.set("pageSize", String(q.pageSize))
  if (q.accountId) params.set("accountId", q.accountId)
  if (q.from) params.set("from", q.from)
  if (q.to) params.set("to", q.to)
  if (q.sort) params.set("sort", q.sort)
  // _refresh is a cache-bust key only — not forwarded to the API
  return apiFetch<Transaction[]>(`/api/transactions?${params}`)
}

export const assignTags = (transactionId: string, body: AssignTagsBody) =>
  apiFetch(`/api/transactions/${transactionId}/tags`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  })

export const getTags = () => apiFetch<Tag[]>("/api/tags")

export const createTag = (body: CreateTagBody) =>
  apiFetch<Tag>("/api/tags", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  })
