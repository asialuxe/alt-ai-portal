import { 
  Transaction, 
  TransactionFilters, 
  PaginatedTransactions,
  TransactionSummary,
  FinanceDashboardData,
  CashflowForecast,
  PlannedTransaction,
  APIResponse,
  APIError
} from '../types/finance'

class FinanceAPI {
  private baseURL: string

  constructor() {
    // В продакшне это будет ваш FastAPI сервер
    this.baseURL = import.meta.env.VITE_API_URL || 'http://localhost:8000'
  }

  private async request<T>(
    endpoint: string, 
    options: RequestInit = {}
  ): Promise<T> {
    const url = `${this.baseURL}/api/finance${endpoint}`
    
    const config: RequestInit = {
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
      ...options,
    }

    try {
      const response = await fetch(url, config)
      
      if (!response.ok) {
        const errorData: APIError = await response.json()
        throw new Error(errorData.message || `HTTP ${response.status}: ${response.statusText}`)
      }

      const data: APIResponse<T> = await response.json()
      return data.data
    } catch (error) {
      console.error(`API Error for ${endpoint}:`, error)
      throw error
    }
  }

  // Получение транзакций с фильтрацией и пагинацией
  async getTransactions(
    filters: TransactionFilters = {},
    page: number = 1,
    pageSize: number = 50
  ): Promise<PaginatedTransactions> {
    const params = new URLSearchParams()
    
    if (filters.dateFrom) params.append('date_from', filters.dateFrom)
    if (filters.dateTo) params.append('date_to', filters.dateTo)
    if (filters.category && filters.category !== 'all') params.append('category', filters.category)
    if (filters.type && filters.type !== 'all') params.append('type', filters.type)
    if (filters.status) params.append('status', filters.status)
    if (filters.search) params.append('search', filters.search)
    if (filters.counterparty) params.append('counterparty', filters.counterparty)
    
    params.append('page', page.toString())
    params.append('page_size', pageSize.toString())

    return this.request<PaginatedTransactions>(`/transactions?${params.toString()}`)
  }

  // Создание новой транзакции
  async createTransaction(transaction: Omit<Transaction, 'id' | 'createdAt' | 'updatedAt'>): Promise<Transaction> {
    return this.request<Transaction>('/transactions', {
      method: 'POST',
      body: JSON.stringify(transaction)
    })
  }

  // Обновление транзакции
  async updateTransaction(id: string, updates: Partial<Transaction>): Promise<Transaction> {
    return this.request<Transaction>(`/transactions/${id}`, {
      method: 'PUT',
      body: JSON.stringify(updates)
    })
  }

  // Удаление транзакции
  async deleteTransaction(id: string): Promise<void> {
    return this.request<void>(`/transactions/${id}`, {
      method: 'DELETE'
    })
  }

  // Сводка по транзакциям
  async getTransactionsSummary(filters: TransactionFilters = {}): Promise<TransactionSummary> {
    const params = new URLSearchParams()
    
    if (filters.dateFrom) params.append('date_from', filters.dateFrom)
    if (filters.dateTo) params.append('date_to', filters.dateTo)
    if (filters.category && filters.category !== 'all') params.append('category', filters.category)
    if (filters.type && filters.type !== 'all') params.append('type', filters.type)

    return this.request<TransactionSummary>(`/transactions/summary?${params.toString()}`)
  }

  // Данные для дашборда
  async getDashboardData(): Promise<FinanceDashboardData> {
    return this.request<FinanceDashboardData>('/analytics/dashboard')
  }

  // Прогноз кеш-флоу
  async getCashflowForecast(
    periods: number = 4,
    scenario: string = 'base'
  ): Promise<CashflowForecast> {
    const params = new URLSearchParams()
    params.append('periods', periods.toString())
    params.append('scenario', scenario)

    return this.request<CashflowForecast>(`/cashflow/forecast?${params.toString()}`)
  }

  // Планируемые транзакции
  async getPlannedTransactions(): Promise<PlannedTransaction[]> {
    return this.request<PlannedTransaction[]>('/planned-transactions')
  }

  // Создание планируемой транзакции
  async createPlannedTransaction(transaction: Omit<PlannedTransaction, 'id'>): Promise<PlannedTransaction> {
    return this.request<PlannedTransaction>('/planned-transactions', {
      method: 'POST',
      body: JSON.stringify(transaction)
    })
  }

  // Экспорт транзакций в Excel
  async exportTransactions(filters: TransactionFilters = {}): Promise<Blob> {
    const params = new URLSearchParams()
    
    if (filters.dateFrom) params.append('date_from', filters.dateFrom)
    if (filters.dateTo) params.append('date_to', filters.dateTo)
    if (filters.category && filters.category !== 'all') params.append('category', filters.category)
    if (filters.type && filters.type !== 'all') params.append('type', filters.type)

    const response = await fetch(`${this.baseURL}/api/finance/transactions/export?${params.toString()}`, {
      headers: {
        'Accept': 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
      }
    })

    if (!response.ok) {
      throw new Error(`Export failed: ${response.statusText}`)
    }

    return response.blob()
  }

  // Получение категорий транзакций
  async getCategories(): Promise<string[]> {
    return this.request<string[]>('/categories')
  }

  // Получение контрагентов
  async getCounterparties(search?: string): Promise<string[]> {
    const params = new URLSearchParams()
    if (search) params.append('search', search)

    return this.request<string[]>(`/counterparties?${params.toString()}`)
  }

  // Статистика по периодам
  async getPeriodicStats(
    period: 'day' | 'week' | 'month' | 'year' = 'month',
    count: number = 12
  ): Promise<any[]> {
    const params = new URLSearchParams()
    params.append('period', period)
    params.append('count', count.toString())

    return this.request<any[]>(`/analytics/periodic-stats?${params.toString()}`)
  }

  // Получение финансовой сводки
  async getSummary(days: number = 30): Promise<any> {
    return this.request<any>(`/summary?days=${days}`)
  }

  // Получение Cash Flow по организациям
  async getOrganizationsCashflow(
    dateFrom?: string,
    dateTo?: string
  ): Promise<any[]> {
    const params = new URLSearchParams()
    if (dateFrom) params.append('date_from', dateFrom)
    if (dateTo) params.append('date_to', dateTo)

    return this.request<any[]>(`/organizations/cashflow?${params.toString()}`)
  }
}

// Singleton instance
export const financeApi = new FinanceAPI()

// Utility functions для работы с данными
export const formatCurrency = (amount: number, currency: string = 'USD'): string => {
  // Правильный маппинг валют
  const currencyMap: Record<string, string> = {
    'USD': 'USD',
    'UZS': 'UZS', 
    'RUB': 'RUB',
    'EUR': 'EUR'
  }
  
  // Используем переданную валюту или USD по умолчанию
  const currencyCode = currencyMap[currency] || 'USD'
  
  try {
    return new Intl.NumberFormat('ru-RU', {
      style: 'currency',
      currency: currencyCode,
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount)
  } catch (error) {
    // Если валюта не поддерживается, показываем как есть
    const formatted = new Intl.NumberFormat('ru-RU', {
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(Math.abs(amount))
    return `${amount < 0 ? '-' : ''}${currency} ${formatted}`
  }
}

export const formatDate = (date: string): string => {
  return new Date(date).toLocaleDateString('ru-RU', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  })
}

export const formatTime = (time: string): string => {
  return new Date(`2000-01-01T${time}`).toLocaleTimeString('ru-RU', {
    hour: '2-digit',
    minute: '2-digit',
  })
}

export const getTransactionTypeColor = (type: 'income' | 'expense'): string => {
  return type === 'income' 
    ? 'text-green-600 dark:text-green-400' 
    : 'text-red-600 dark:text-red-400'
}

export const getStatusBadgeClass = (status: string): string => {
  switch (status) {
    case 'completed':
      return 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400'
    case 'pending':
      return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400'
    case 'failed':
      return 'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400'
    default:
      return 'bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-400'
  }
}

export const getStatusLabel = (status: string): string => {
  switch (status) {
    case 'completed': return 'Завершено'
    case 'pending': return 'В ожидании'
    case 'failed': return 'Ошибка'
    default: return 'Неизвестно'
  }
}
