import { useState, useEffect, useCallback, useMemo } from 'react'
import { 
  Transaction, 
  TransactionFilters, 
  PaginatedTransactions,
  TransactionSummary,
  FinanceDashboardData,
  CashflowForecast,
  PlannedTransaction
} from '../types/finance'
import { financeApi } from '../services/financeApi'

// Общий тип для состояния загрузки
interface LoadingState {
  loading: boolean
  error: string | null
}

// Hook для получения транзакций с фильтрацией и пагинацией
export function useTransactions(
  filters: TransactionFilters = {},
  page: number = 1,
  pageSize: number = 50,
  autoFetch: boolean = true
) {
  const [state, setState] = useState<LoadingState & { data: PaginatedTransactions | null }>({
    data: null,
    loading: false,
    error: null,
  })

  const fetchTransactions = useCallback(async () => {
    setState(prev => ({ ...prev, loading: true, error: null }))
    
    try {
      const data = await financeApi.getTransactions(filters, page, pageSize)
      setState({ data, loading: false, error: null })
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Ошибка загрузки транзакций'
      setState(prev => ({ ...prev, loading: false, error: errorMessage }))
    }
  }, [filters, page, pageSize])

  const refreshTransactions = useCallback(() => {
    fetchTransactions()
  }, [fetchTransactions])

  // Автоматическая загрузка при изменении фильтров
  useEffect(() => {
    if (autoFetch) {
      fetchTransactions()
    }
  }, [fetchTransactions, autoFetch])

  // Мемоизированная сводка для производительности
  const summary = useMemo(() => {
    return state.data?.summary || null
  }, [state.data?.summary])

  return {
    transactions: state.data?.transactions || [],
    total: state.data?.total || 0,
    totalPages: state.data?.totalPages || 0,
    summary,
    loading: state.loading,
    error: state.error,
    refresh: refreshTransactions,
    fetchTransactions,
  }
}

// Hook для создания транзакции
export function useCreateTransaction() {
  const [state, setState] = useState<LoadingState & { success: boolean }>({
    loading: false,
    error: null,
    success: false,
  })

  const createTransaction = useCallback(async (transactionData: Omit<Transaction, 'id' | 'createdAt' | 'updatedAt'>) => {
    setState({ loading: true, error: null, success: false })
    
    try {
      await financeApi.createTransaction(transactionData)
      setState({ loading: false, error: null, success: true })
      return true
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Ошибка создания транзакции'
      setState({ loading: false, error: errorMessage, success: false })
      return false
    }
  }, [])

  const resetState = useCallback(() => {
    setState({ loading: false, error: null, success: false })
  }, [])

  return {
    createTransaction,
    loading: state.loading,
    error: state.error,
    success: state.success,
    reset: resetState,
  }
}

// Hook для финансового дашборда
export function useFinanceDashboard(autoFetch: boolean = true) {
  const [state, setState] = useState<LoadingState & { data: FinanceDashboardData | null }>({
    data: null,
    loading: false,
    error: null,
  })

  const fetchDashboardData = useCallback(async () => {
    setState(prev => ({ ...prev, loading: true, error: null }))
    
    try {
      const data = await financeApi.getDashboardData()
      setState({ data, loading: false, error: null })
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Ошибка загрузки дашборда'
      setState(prev => ({ ...prev, loading: false, error: errorMessage }))
    }
  }, [])

  useEffect(() => {
    if (autoFetch) {
      fetchDashboardData()
    }
  }, [fetchDashboardData, autoFetch])

  return {
    data: state.data,
    loading: state.loading,
    error: state.error,
    refresh: fetchDashboardData,
  }
}

// Hook для прогноза кеш-флоу
export function useCashflowForecast(
  periods: number = 4,
  scenario: string = 'base',
  autoFetch: boolean = true
) {
  const [state, setState] = useState<LoadingState & { data: CashflowForecast | null }>({
    data: null,
    loading: false,
    error: null,
  })

  const fetchForecast = useCallback(async () => {
    setState(prev => ({ ...prev, loading: true, error: null }))
    
    try {
      const data = await financeApi.getCashflowForecast(periods, scenario)
      setState({ data, loading: false, error: null })
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Ошибка загрузки прогноза'
      setState(prev => ({ ...prev, loading: false, error: errorMessage }))
    }
  }, [periods, scenario])

  useEffect(() => {
    if (autoFetch) {
      fetchForecast()
    }
  }, [fetchForecast, autoFetch])

  return {
    forecast: state.data,
    loading: state.loading,
    error: state.error,
    refresh: fetchForecast,
  }
}

// Hook для планируемых транзакций
export function usePlannedTransactions(autoFetch: boolean = true) {
  const [state, setState] = useState<LoadingState & { data: PlannedTransaction[] }>({
    data: [],
    loading: false,
    error: null,
  })

  const fetchPlannedTransactions = useCallback(async () => {
    setState(prev => ({ ...prev, loading: true, error: null }))
    
    try {
      const data = await financeApi.getPlannedTransactions()
      setState({ data, loading: false, error: null })
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Ошибка загрузки планируемых транзакций'
      setState(prev => ({ ...prev, loading: false, error: errorMessage }))
    }
  }, [])

  const createPlannedTransaction = useCallback(async (transactionData: Omit<PlannedTransaction, 'id'>) => {
    try {
      await financeApi.createPlannedTransaction(transactionData)
      await fetchPlannedTransactions() // Обновляем список
      return true
    } catch (error) {
      console.error('Ошибка создания планируемой транзакции:', error)
      return false
    }
  }, [fetchPlannedTransactions])

  useEffect(() => {
    if (autoFetch) {
      fetchPlannedTransactions()
    }
  }, [fetchPlannedTransactions, autoFetch])

  return {
    plannedTransactions: state.data,
    loading: state.loading,
    error: state.error,
    refresh: fetchPlannedTransactions,
    createPlannedTransaction,
  }
}

// Hook для получения категорий и контрагентов (для фильтров)
export function useFinanceMetadata() {
  const [categories, setCategories] = useState<string[]>([])
  const [counterparties, setCounterparties] = useState<string[]>([])
  const [loading, setLoading] = useState(false)

  const fetchMetadata = useCallback(async () => {
    setLoading(true)
    try {
      const [categoriesData, counterpartiesData] = await Promise.all([
        financeApi.getCategories(),
        financeApi.getCounterparties()
      ])
      setCategories(categoriesData)
      setCounterparties(counterpartiesData)
    } catch (error) {
      console.error('Ошибка загрузки метаданных:', error)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchMetadata()
  }, [fetchMetadata])

  return {
    categories,
    counterparties,
    loading,
    refresh: fetchMetadata,
  }
}

// Hook для экспорта данных
export function useExportTransactions() {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const exportTransactions = useCallback(async (filters: TransactionFilters = {}) => {
    setLoading(true)
    setError(null)
    
    try {
      const blob = await financeApi.exportTransactions(filters)
      
      // Создаем ссылку для скачивания
      const url = window.URL.createObjectURL(blob)
      const link = document.createElement('a')
      link.href = url
      link.download = `transactions_${new Date().toISOString().split('T')[0]}.xlsx`
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
      window.URL.revokeObjectURL(url)
      
      return true
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Ошибка экспорта'
      setError(errorMessage)
      return false
    } finally {
      setLoading(false)
    }
  }, [])

  return {
    exportTransactions,
    loading,
    error,
  }
}

// Hook для периодической статистики
export function usePeriodicStats(
  period: 'day' | 'week' | 'month' | 'year' = 'month',
  count: number = 12,
  autoFetch: boolean = true
) {
  const [state, setState] = useState<LoadingState & { data: any[] }>({
    data: [],
    loading: false,
    error: null,
  })

  const fetchStats = useCallback(async () => {
    setState(prev => ({ ...prev, loading: true, error: null }))
    
    try {
      const data = await financeApi.getPeriodicStats(period, count)
      setState({ data, loading: false, error: null })
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Ошибка загрузки статистики'
      setState(prev => ({ ...prev, loading: false, error: errorMessage }))
    }
  }, [period, count])

  useEffect(() => {
    if (autoFetch) {
      fetchStats()
    }
  }, [fetchStats, autoFetch])

  return {
    stats: state.data,
    loading: state.loading,
    error: state.error,
    refresh: fetchStats,
  }
}

// Hook для получения Cash Flow по организациям
export function useOrganizationsCashflow(
  dateFrom?: string,
  dateTo?: string,
  autoFetch: boolean = true
) {
  const [state, setState] = useState<LoadingState & { data: any[] }>({
    data: [],
    loading: false,
    error: null,
  })

  const fetchCashflow = useCallback(async () => {
    setState(prev => ({ ...prev, loading: true, error: null }))
    
    try {
      const data = await financeApi.getOrganizationsCashflow(dateFrom, dateTo)
      setState({ data, loading: false, error: null })
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Ошибка загрузки Cash Flow'
      setState(prev => ({ ...prev, loading: false, error: errorMessage }))
    }
  }, [dateFrom, dateTo])

  useEffect(() => {
    if (autoFetch) {
      fetchCashflow()
    }
  }, [fetchCashflow, autoFetch])

  return {
    organizations: state.data,
    loading: state.loading,
    error: state.error,
    refresh: fetchCashflow,
  }
}

// Utility hook для debounced search
export function useDebounce<T>(value: T, delay: number): T {
  const [debouncedValue, setDebouncedValue] = useState<T>(value)

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value)
    }, delay)

    return () => {
      clearTimeout(handler)
    }
  }, [value, delay])

  return debouncedValue
}
