export interface BankAccount {
  id: string
  name: string
  customName: string | null
  accountType: string
  accountNumber: string
  displayName: string
  institutionName: string
  currency: string
  currentBalanceMinorUnits: number
  includeInEverydayAnalytics: boolean
}

export interface Tag {
  id: string
  name: string
  color: string
}

export interface Transaction {
  id: string
  accountId: string
  accountName: string
  accountDisplayName: string
  description: string
  merchantName: string | null
  merchantCategoryCode: string | null
  category: string
  amountMinorUnits: number
  currency: string
  postedDate: string
  postedAt: string
  direction: "debit" | "credit"
  status: string
  tags: Tag[]
}

export interface SetCustomNameBody {
  customName: string
}

export interface AssignTagsBody {
  tagIds: string[]
}

export interface CreateTagBody {
  name: string
  color: string
}
