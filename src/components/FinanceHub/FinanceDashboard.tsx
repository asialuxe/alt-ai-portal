'use client'

import React, { useEffect, useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card'
import { Badge } from '../ui/badge'
import { Progress } from '../ui/progress'
import { cn } from '../ui/utils'
import { 
  DollarSign, 
  TrendingUp, 
  TrendingDown,
  ArrowUp,
  ArrowDown,
  Clock,
  Calendar,
  CreditCard,
  PiggyBank,
  Wallet,
  Target,
  RefreshCw
} from 'lucide-react'
import { financeApi } from '../../services/financeApi'
import { Button } from '../ui/button'
import { Skeleton } from '../ui/skeleton'

// Мок данные финансовых KPI (в рублях)
const financialKPIs = [
  {
    title: 'Общая выручка',
    value: '₽28.5M',
    change: '+12.5%',
    trend: 'up',
    icon: DollarSign,
    color: 'text-green-600 dark:text-green-400',
    bgColor: 'bg-green-100 dark:bg-green-900/20'
  },
  {
    title: 'Операционные расходы',
    value: '₽18.2M',
    change: '+5.3%',
    trend: 'up',
    icon: CreditCard,
    color: 'text-red-600 dark:text-red-400',
    bgColor: 'bg-red-100 dark:bg-red-900/20'
  },
  {
    title: 'Чистая прибыль',
    value: '₽10.3M',
    change: '+18.7%',
    trend: 'up',
    icon: TrendingUp,
    color: 'text-blue-600 dark:text-blue-400',
    bgColor: 'bg-blue-100 dark:bg-blue-900/20'
  },
  {
    title: 'Свободные средства',
    value: '₽6.8M',
    change: '-2.1%',
    trend: 'down',
    icon: Wallet,
    color: 'text-purple-600 dark:text-purple-400',
    bgColor: 'bg-purple-100 dark:bg-purple-900/20'
  }
]

// Мок данные по категориям расходов
const expenseCategories = [
  {
    name: 'Зарплаты и налоги',
    amount: 8500000,
    budget: 9000000,
    change: 5.2,
    icon: PiggyBank,
    color: 'bg-blue-500'
  },
  {
    name: 'Топливо',
    amount: 4200000,
    budget: 4500000,
    change: -3.1,
    icon: TrendingDown,
    color: 'bg-orange-500'
  },
  {
    name: 'Аренда и содержание',
    amount: 2800000,
    budget: 3000000,
    change: 1.8,
    icon: Target,
    color: 'bg-green-500'
  },
  {
    name: 'Маркетинг',
    amount: 1600000,
    budget: 2000000,
    change: 12.5,
    icon: TrendingUp,
    color: 'bg-purple-500'
  },
  {
    name: 'IT и связь',
    amount: 900000,
    budget: 1000000,
    change: -8.2,
    icon: CreditCard,
    color: 'bg-pink-500'
  }
]

// Мок данные последних финансовых операций
const recentTransactions = [
  {
    time: '14:30',
    title: 'Поступление от рейса SU-1234',
    amount: '+₽2,850,000',
    description: 'Анталия • 161 пассажир',
    status: 'income'
  },
  {
    time: '13:45',
    title: 'Заправка борта RA-73891',
    amount: '-₽485,200',
    description: 'Внуково • 15,200 л',
    status: 'expense'
  },
  {
    time: '13:20',
    title: 'Выплата зарплат экипажу',
    amount: '-₽1,240,000',
    description: 'Август 2024 • 28 человек',
    status: 'expense'
  },
  {
    time: '12:15',
    title: 'Поступление от туров',
    amount: '+₽1,680,500',
    description: 'Сочи • 45 туристов',
    status: 'income'
  },
  {
    time: '11:30',
    title: 'Аренда ангара',
    amount: '-₽320,000',
    description: 'Шереметьево • месячная аренда',
    status: 'expense'
  }
]

interface FinanceSummary {
  total_income: number
  total_expenses: number
  net_balance: number
  income_count: number
  expense_count: number
  total_transactions: number
  period_days: number
}

export function FinanceDashboard() {
  const [summary, setSummary] = useState<FinanceSummary | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const loadSummary = async () => {
    try {
      setLoading(true)
      setError(null)
      const response = await financeApi.getSummary(30)
      setSummary(response.data)
    } catch (err) {
      setError('Ошибка загрузки данных')
      console.error('Error loading summary:', err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadSummary()
  }, [])

  const formatCurrencyDashboard = (amount: number, currency = 'USD') => {
    const absAmount = Math.abs(amount)
    const sign = amount < 0 ? '-' : ''
    
    if (currency === 'USD') {
      if (absAmount >= 1000000) {
        return `${sign}$${(absAmount / 1000000).toFixed(1)}M`
      }
      return `${sign}$${absAmount.toLocaleString('en-US', { minimumFractionDigits: 0, maximumFractionDigits: 0 })}`
    } else if (currency === 'UZS') {
      if (absAmount >= 1000000000) {
        return `${sign}${(absAmount / 1000000000).toFixed(1)}B сум`
      } else if (absAmount >= 1000000) {
        return `${sign}${(absAmount / 1000000).toFixed(1)}M сум`
      }
      return `${sign}${absAmount.toLocaleString('ru-RU', { minimumFractionDigits: 0, maximumFractionDigits: 0 })} сум`
    } else if (currency === 'RUB') {
      if (absAmount >= 1000000) {
        return `${sign}₽${(absAmount / 1000000).toFixed(1)}M`
      }
      return `${sign}₽${absAmount.toLocaleString('ru-RU', { minimumFractionDigits: 0, maximumFractionDigits: 0 })}`
    }
    return `${sign}${currency} ${absAmount.toLocaleString('en-US', { minimumFractionDigits: 0, maximumFractionDigits: 0 })}`
  }

  // Создаем реальные KPI на основе данных
  const realKPIs = summary ? [
    {
      title: 'Общие доходы',
      value: formatCurrencyDashboard(summary.total_income),
      change: '+12.5%', // TODO: рассчитать реальное изменение
      trend: 'up' as const,
      icon: DollarSign,
      color: 'text-green-600 dark:text-green-400',
      bgColor: 'bg-green-100 dark:bg-green-900/20'
    },
    {
      title: 'Общие расходы',
      value: formatCurrencyDashboard(summary.total_expenses),
      change: '+5.3%', // TODO: рассчитать реальное изменение
      trend: 'up' as const,
      icon: CreditCard,
      color: 'text-red-600 dark:text-red-400',
      bgColor: 'bg-red-100 dark:bg-red-900/20'
    },
    {
      title: 'Чистый баланс',
      value: formatCurrencyDashboard(Math.abs(summary.net_balance)),
      change: summary.net_balance >= 0 ? '+18.7%' : '-18.7%',
      trend: summary.net_balance >= 0 ? 'up' as const : 'down' as const,
      icon: TrendingUp,
      color: summary.net_balance >= 0 ? 'text-blue-600 dark:text-blue-400' : 'text-red-600 dark:text-red-400',
      bgColor: summary.net_balance >= 0 ? 'bg-blue-100 dark:bg-blue-900/20' : 'bg-red-100 dark:bg-red-900/20'
    },
    {
      title: 'Всего операций',
      value: summary.total_transactions.toLocaleString(),
      change: `За ${summary.period_days} дней`,
      trend: 'neutral' as const,
      icon: Wallet,
      color: 'text-purple-600 dark:text-purple-400',
      bgColor: 'bg-purple-100 dark:bg-purple-900/20'
    }
  ] : []

  return (
    <div className="h-full p-6 space-y-6 overflow-y-auto">
      {/* Заголовок */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-medium text-gray-900 dark:text-gray-100">
            Финансовая сводка
          </h1>
          <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
            {summary ? `Обзор за последние ${summary.period_days} дней` : 'Обзор финансовых показателей и операций'}
          </p>
        </div>
        <Button 
          variant="outline" 
          size="sm" 
          onClick={loadSummary}
          disabled={loading}
        >
          <RefreshCw className={cn("w-4 h-4 mr-2", loading && "animate-spin")} />
          Обновить
        </Button>
      </div>

      {/* Ошибка */}
      {error && (
        <Card className="bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-800">
          <CardContent className="p-4">
            <p className="text-red-600 dark:text-red-400 text-sm">{error}</p>
          </CardContent>
        </Card>
      )}

      {/* Основные финансовые KPI */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {loading ? (
          // Скелетоны загрузки
          [...Array(4)].map((_, i) => (
            <Card key={i} className="bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-800">
              <CardContent className="p-6">
                <Skeleton className="h-16 w-full" />
              </CardContent>
            </Card>
          ))
        ) : (
          realKPIs.map((kpi) => {
          const Icon = kpi.icon
          return (
            <Card key={kpi.title} className="bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-800">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div className="space-y-1">
                    <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                      {kpi.title}
                    </p>
                    <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                      {kpi.value}
                    </p>
                  </div>
                  <div className={cn('p-3 rounded-xl', kpi.bgColor)}>
                    <Icon className={cn('w-6 h-6', kpi.color)} />
                  </div>
                </div>
                <div className="flex items-center gap-1 mt-4">
                  {kpi.trend === 'up' ? (
                    <ArrowUp className="w-4 h-4 text-green-500" />
                  ) : kpi.trend === 'down' ? (
                    <ArrowDown className="w-4 h-4 text-red-500" />
                  ) : (
                    <Wallet className="w-4 h-4 text-gray-500" />
                  )}
                  <span className={cn(
                    'text-sm font-medium',
                    kpi.trend === 'up' ? 'text-green-600 dark:text-green-400' : 
                    kpi.trend === 'down' ? 'text-red-600 dark:text-red-400' : 
                    'text-gray-600 dark:text-gray-400'
                  )}>
                    {kpi.change}
                  </span>
                  <span className="text-sm text-gray-600 dark:text-gray-400">
                    {kpi.trend === 'neutral' ? '' : 'vs прошлый месяц'}
                  </span>
                </div>
              </CardContent>
            </Card>
          )
        }))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Структура расходов */}
        <div className="lg:col-span-2 space-y-6">
          <Card className="bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-800">
            <CardHeader>
              <CardTitle className="text-lg text-gray-900 dark:text-gray-100">
                Структура расходов vs бюджет
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {expenseCategories.map((category) => {
                const Icon = category.icon
                const progress = (category.amount / category.budget) * 100
                const isOverBudget = progress > 100
                
                return (
                  <div key={category.name} className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className={cn('p-2 rounded-lg', category.color)}>
                          <Icon className="w-4 h-4 text-white" />
                        </div>
                        <div>
                          <h4 className="font-medium text-gray-900 dark:text-gray-100">
                            {category.name}
                          </h4>
                          <p className="text-sm text-gray-600 dark:text-gray-400">
                            Бюджет: {formatCurrencyDashboard(category.budget)}
                          </p>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="font-semibold text-gray-900 dark:text-gray-100">
                          {formatCurrencyDashboard(category.amount)}
                        </div>
                        <div className="flex items-center gap-1">
                          {category.change > 0 ? (
                            <ArrowUp className="w-3 h-3 text-red-500" />
                          ) : (
                            <ArrowDown className="w-3 h-3 text-green-500" />
                          )}
                          <span className={cn(
                            'text-sm',
                            category.change > 0 ? 'text-red-600 dark:text-red-400' : 'text-green-600 dark:text-green-400'
                          )}>
                            {category.change > 0 ? '+' : ''}{category.change.toFixed(1)}%
                          </span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600 dark:text-gray-400">
                          Использовано
                        </span>
                        <span className={cn(
                          'font-medium',
                          isOverBudget ? 'text-red-600 dark:text-red-400' : 'text-gray-900 dark:text-gray-100'
                        )}>
                          {progress.toFixed(1)}%
                        </span>
                      </div>
                      <Progress 
                        value={Math.min(progress, 100)} 
                        className={cn('h-2', isOverBudget && 'bg-red-100 dark:bg-red-900/20')}
                      />
                      {isOverBudget && (
                        <div className="text-xs text-red-600 dark:text-red-400">
                          Превышение бюджета на {formatCurrencyDashboard(category.amount - category.budget)}
                        </div>
                      )}
                    </div>
                  </div>
                )
              })}
            </CardContent>
          </Card>
        </div>

        {/* Последние транзакции */}
        <div className="space-y-6">
          <Card className="bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-800">
            <CardHeader>
              <CardTitle className="text-lg text-gray-900 dark:text-gray-100">
                Последние операции
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {recentTransactions.map((transaction, index) => (
                <div key={index} className="flex gap-3">
                  <div className="flex-shrink-0">
                    <div className={cn(
                      'w-2 h-2 rounded-full mt-2',
                      transaction.status === 'income' && 'bg-green-500',
                      transaction.status === 'expense' && 'bg-red-500'
                    )} />
                  </div>
                  <div className="flex-1 space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-mono text-gray-500 dark:text-gray-400">
                        {transaction.time}
                      </span>
                      <span className={cn(
                        'text-sm font-semibold',
                        transaction.status === 'income' ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'
                      )}>
                        {transaction.amount}
                      </span>
                    </div>
                    <h4 className="text-sm font-medium text-gray-900 dark:text-gray-100">
                      {transaction.title}
                    </h4>
                    <p className="text-xs text-gray-600 dark:text-gray-400">
                      {transaction.description}
                    </p>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Финансовые цели */}
          <Card className="bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-800">
            <CardHeader>
              <CardTitle className="text-lg text-gray-900 dark:text-gray-100">
                Финансовые цели
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600 dark:text-gray-400">Месячная выручка</span>
                  <span className="font-medium text-gray-900 dark:text-gray-100">92.3%</span>
                </div>
                <Progress value={92.3} className="h-2" />
                <div className="text-xs text-gray-600 dark:text-gray-400">
                  Цель: ₽30M | Осталось: ₽2.3M
                </div>
              </div>
              
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600 dark:text-gray-400">Снижение расходов</span>
                  <span className="font-medium text-gray-900 dark:text-gray-100">67.8%</span>
                </div>
                <Progress value={67.8} className="h-2" />
                <div className="text-xs text-gray-600 dark:text-gray-400">
                  Цель: -15% | Достигнуто: -10.2%
                </div>
              </div>
              
              <div className="pt-3 border-t border-gray-200 dark:border-gray-800">
                <div className="text-center">
                  <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">
                    ₽42.3K
                  </div>
                  <div className="text-xs text-gray-600 dark:text-gray-400">
                    Прибыль за час
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
