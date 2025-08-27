// Типы для финансовых данных

export interface Transaction {
  id: string
  date: string
  time: string
  type: 'income' | 'expense'
  amount: number
  currency: string
  category: string
  subcategory?: string
  description: string
  details?: string
  counterparty: string
  reference: string
  flightNumber?: string
  bookingId?: string
  status: 'completed' | 'pending' | 'failed'
  createdAt: string
  updatedAt: string
  metadata?: Record<string, any>
}

export interface TransactionFilters {
  dateFrom?: string
  dateTo?: string
  category?: string
  type?: 'income' | 'expense' | 'all'
  status?: string
  search?: string
  counterparty?: string
}

export interface TransactionSummary {
  totalIncome: number
  totalExpense: number
  netFlow: number
  count: number
  averageAmount: number
  topCategories: CategorySummary[]
}

export interface CategorySummary {
  category: string
  amount: number
  count: number
  percentage: number
}

export interface PaginatedTransactions {
  transactions: Transaction[]
  total: number
  page: number
  pageSize: number
  totalPages: number
  summary: TransactionSummary
}

export interface CashflowForecast {
  periods: CashflowPeriod[]
  scenarios: CashflowScenario[]
  currentBalance: number
  criticalThreshold: number
}

export interface CashflowPeriod {
  period: string
  startDate: string
  endDate: string
  startBalance: number
  plannedInflow: number
  plannedOutflow: number
  endBalance: number
  status: 'positive' | 'warning' | 'critical'
  confidence: number
}

export interface CashflowScenario {
  name: string
  inflowMultiplier: number
  outflowMultiplier: number
  description: string
  endBalance: number
}

export interface PlannedTransaction {
  id: string
  plannedDate: string
  type: 'income' | 'expense'
  amount: number
  category: string
  description: string
  counterparty?: string
  probability?: number
  priority?: 'high' | 'medium' | 'low'
  status: 'planned' | 'executed' | 'cancelled'
}

export interface FinanceKPI {
  title: string
  value: string
  change: string
  trend: 'up' | 'down'
  icon: string
  color: string
  bgColor: string
}

export interface ExpenseCategory {
  name: string
  amount: number
  budget: number
  change: number
  icon: string
  color: string
  transactions: number
}

export interface FinanceDashboardData {
  kpis: FinanceKPI[]
  expenseCategories: ExpenseCategory[]
  recentTransactions: Transaction[]
  summary: TransactionSummary
  cashflowForecast: CashflowForecast
}

export interface APIResponse<T> {
  data: T
  message?: string
  success: boolean
  timestamp: string
}

export interface APIError {
  error: string
  message: string
  details?: any
}
