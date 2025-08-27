'use client'

import React, { useState, useEffect, useMemo } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card'
import { Badge } from '../ui/badge'
import { Button } from '../ui/button'
import { Input } from '../ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select'
import { Skeleton } from '../ui/skeleton'
import { cn } from '../ui/utils'
import { 
  Search,
  Filter,
  Download,
  ArrowUpDown,
  Calendar,
  DollarSign,
  TrendingUp,
  TrendingDown,
  Plane,
  Building2,
  MapPin,
  Users,
  Fuel,
  Wrench,
  AlertCircle,
  RefreshCw
} from 'lucide-react'

import { useTransactions, useFinanceMetadata, useExportTransactions, useDebounce } from '../../hooks/useFinanceData'
import { TransactionFilters } from '../../types/finance'
import { formatCurrency, formatDate, formatTime, getTransactionTypeColor, getStatusBadgeClass, getStatusLabel } from '../../services/financeApi'

// Категории теперь загружаются из API через useFinanceMetadata hook

export function TransactionsTable() {
  // Состояние фильтров
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [selectedType, setSelectedType] = useState<'all' | 'income' | 'expense'>('all')
  const [page, setPage] = useState(1)
  const [pageSize] = useState(50)
  
  // Debounced search для оптимизации
  const debouncedSearch = useDebounce(searchTerm, 500)
  
  // Фильтры для API
  const filters: TransactionFilters = useMemo(() => ({
    search: debouncedSearch || undefined,
    category: selectedCategory !== 'all' ? selectedCategory : undefined,
    type: selectedType !== 'all' ? selectedType : undefined,
  }), [debouncedSearch, selectedCategory, selectedType])

  // Загрузка данных через хуки
  const { 
    transactions, 
    total, 
    totalPages, 
    summary, 
    loading, 
    error, 
    refresh 
  } = useTransactions(filters, page, pageSize)

  const { categories: apiCategories, loading: metadataLoading } = useFinanceMetadata()
  const { exportTransactions, loading: exportLoading } = useExportTransactions()

  // Категории с иконками - используем реальные категории из API
  const categories = useMemo(() => {
    const allCategory = { value: 'all', label: 'Все категории', icon: null }
    
    if (!apiCategories || apiCategories.length === 0) {
      return [allCategory]
    }
    
    return [
      allCategory,
      ...apiCategories.map(cat => ({
        value: cat,
        label: getCategoryLabel(cat),
        icon: getCategoryIcon(cat)
      }))
    ]
  }, [apiCategories])

  const getCategoryLabel = (category: string) => {
    const labels: Record<string, string> = {
      'charter-flights': 'Чартерные рейсы',
      'regular-flights': 'Регулярные рейсы', 
      'tours': 'Туры',
      'hotels': 'Отели',
      'payroll': 'Зарплаты',
      'fuel': 'Топливо',
      'maintenance': 'Обслуживание',
      'facilities': 'Аренда'
    }
    return labels[category] || category
  }

  const getCategoryIcon = (category: string) => {
    const icons: Record<string, any> = {
      'charter-flights': Plane,
      'regular-flights': Calendar,
      'tours': MapPin,
      'hotels': Building2,
      'payroll': Users,
      'fuel': Fuel,
      'maintenance': Wrench,
      'facilities': Building2
    }
    return icons[category] || DollarSign
  }

  // Обработчики
  const handleExport = async () => {
    const success = await exportTransactions(filters)
    if (!success) {
      // Показать уведомление об ошибке
      console.error('Ошибка экспорта данных')
    }
  }

  const handlePageChange = (newPage: number) => {
    setPage(newPage)
  }

  const resetFilters = () => {
    setSearchTerm('')
    setSelectedCategory('all')
    setSelectedType('all')
    setPage(1)
  }

  // Компонент ошибки
  if (error) {
    return (
      <div className="h-full p-6 flex items-center justify-center">
        <Card className="max-w-md">
          <CardContent className="p-6 text-center">
            <AlertCircle className="w-12 h-12 text-red-500 mx-auto mb-4" />
            <h3 className="text-lg font-semibold mb-2">Ошибка загрузки данных</h3>
            <p className="text-gray-600 dark:text-gray-400 mb-4">{error}</p>
            <Button onClick={refresh} variant="outline">
              <RefreshCw className="w-4 h-4 mr-2" />
              Попробовать снова
            </Button>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="h-full p-6 space-y-6 overflow-y-auto">
      {/* Заголовок */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-medium text-gray-900 dark:text-gray-100">
            Транзакции
          </h1>
          <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
            Детализированный просмотр всех финансовых операций
          </p>
        </div>
        <Button 
          variant="outline" 
          size="sm" 
          onClick={handleExport}
          disabled={exportLoading}
        >
          <Download className="w-4 h-4 mr-2" />
          {exportLoading ? 'Экспорт...' : 'Экспорт'}
        </Button>
      </div>

      {/* Сводка */}
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[...Array(3)].map((_, i) => (
            <Card key={i} className="bg-white dark:bg-gray-900">
              <CardContent className="p-6">
                <Skeleton className="h-16 w-full" />
              </CardContent>
            </Card>
          ))}
        </div>
      ) : summary ? (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="bg-white dark:bg-gray-900">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Поступления</p>
                  <p className="text-2xl font-bold text-green-600 dark:text-green-400">
                    {formatCurrency(Number(summary.totalIncome))}
                  </p>
                </div>
                <TrendingUp className="w-8 h-8 text-green-600 dark:text-green-400" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white dark:bg-gray-900">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Расходы</p>
                  <p className="text-2xl font-bold text-red-600 dark:text-red-400">
                    {formatCurrency(Number(summary.totalExpense))}
                  </p>
                </div>
                <TrendingDown className="w-8 h-8 text-red-600 dark:text-red-400" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white dark:bg-gray-900">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Чистый поток</p>
                  <p className={cn(
                    "text-2xl font-bold",
                    Number(summary.netFlow) > 0 ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'
                  )}>
                    {formatCurrency(Number(summary.netFlow))}
                  </p>
                </div>
                <DollarSign className="w-8 h-8 text-blue-600 dark:text-blue-400" />
              </div>
            </CardContent>
          </Card>
        </div>
      ) : null}

      {/* Фильтры */}
      <Card className="bg-white dark:bg-gray-900">
        <CardContent className="p-6">
          <div className="flex flex-wrap gap-4">
            <div className="flex-1 min-w-64">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                <Input
                  placeholder="Поиск по описанию, контрагенту или номеру..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            
            <Select value={selectedCategory} onValueChange={setSelectedCategory}>
              <SelectTrigger className="w-48">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {categories.map((category) => (
                  <SelectItem key={category.value} value={category.value}>
                    {category.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select value={selectedType} onValueChange={setSelectedType}>
              <SelectTrigger className="w-40">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Все типы</SelectItem>
                <SelectItem value="income">Поступления</SelectItem>
                <SelectItem value="expense">Расходы</SelectItem>
              </SelectContent>
            </Select>

            <Button variant="outline" size="sm" onClick={resetFilters}>
              <Filter className="w-4 h-4 mr-2" />
              Сбросить
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Таблица транзакций */}
      <Card className="bg-white dark:bg-gray-900">
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>
            Транзакции {!loading && `(${total})`}
          </CardTitle>
          {loading && <Skeleton className="h-6 w-20" />}
        </CardHeader>
        <CardContent>
          {loading ? (
            <div className="space-y-3">
              {[...Array(5)].map((_, i) => (
                <div key={i} className="flex items-center gap-4 p-4 rounded-lg border border-gray-200 dark:border-gray-700">
                  <Skeleton className="w-10 h-10 rounded-lg" />
                  <div className="flex-1 space-y-2">
                    <Skeleton className="h-4 w-3/4" />
                    <Skeleton className="h-3 w-1/2" />
                    <Skeleton className="h-3 w-full" />
                  </div>
                  <div className="text-right space-y-1">
                    <Skeleton className="h-5 w-20" />
                    <Skeleton className="h-3 w-10" />
                  </div>
                </div>
              ))}
            </div>
          ) : transactions.length === 0 ? (
            <div className="text-center py-12">
              <DollarSign className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 dark:text-gray-100 mb-2">
                Транзакции не найдены
              </h3>
              <p className="text-gray-600 dark:text-gray-400">
                Попробуйте изменить фильтры поиска
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {transactions.map((transaction) => {
                const Icon = getCategoryIcon(transaction.category)
                
                return (
                  <div key={transaction.id} className="flex items-center gap-4 p-4 rounded-lg border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
                    <div className="flex-shrink-0">
                      <div className="w-10 h-10 rounded-lg bg-gray-100 dark:bg-gray-800 flex items-center justify-center">
                        <Icon className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                      </div>
                    </div>
                    
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <h4 className="font-medium text-gray-900 dark:text-gray-100 truncate">
                          {transaction.description}
                        </h4>
                        <Badge className={getStatusBadgeClass(transaction.status)}>
                          {getStatusLabel(transaction.status)}
                        </Badge>
                      </div>
                      <p className="text-sm text-gray-600 dark:text-gray-400 truncate">
                        {transaction.details || `${getCategoryLabel(transaction.category)} • ${transaction.counterparty}`}
                      </p>
                      <div className="flex items-center gap-4 mt-2 text-xs text-gray-500 dark:text-gray-400">
                        <span>{transaction.counterparty}</span>
                        <span>•</span>
                        <span>{transaction.reference}</span>
                        <span>•</span>
                        <span>{formatDate(transaction.date)} {formatTime(transaction.time)}</span>
                      </div>
                    </div>
                    
                    <div className="text-right">
                      <div className={cn('text-lg font-semibold', getTransactionTypeColor(transaction.type))}>
                        {transaction.type === 'income' ? '+' : '-'}{formatCurrency(Number(transaction.amount), transaction.currency)}
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          )}
          
          {/* Пагинация */}
          {!loading && totalPages > 1 && (
            <div className="flex items-center justify-between mt-6 pt-6 border-t border-gray-200 dark:border-gray-700">
              <div className="text-sm text-gray-600 dark:text-gray-400">
                Показано {((page - 1) * pageSize) + 1}–{Math.min(page * pageSize, total)} из {total}
              </div>
              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handlePageChange(page - 1)}
                  disabled={page === 1}
                >
                  Назад
                </Button>
                <span className="text-sm px-3 py-1 bg-gray-100 dark:bg-gray-800 rounded">
                  {page} из {totalPages}
                </span>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handlePageChange(page + 1)}
                  disabled={page === totalPages}
                >
                  Далее
                </Button>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
