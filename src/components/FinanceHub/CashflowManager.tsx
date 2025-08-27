'use client'

import React, { useState, useMemo } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card'
import { Badge } from '../ui/badge'
import { Button } from '../ui/button'
import { Input } from '../ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select'
import { Skeleton } from '../ui/skeleton'
import { cn } from '../ui/utils'
import { 
  TrendingUp, 
  TrendingDown,
  AlertTriangle,
  CheckCircle,
  Calendar,
  DollarSign,
  BarChart3,
  PieChart,
  ArrowRight,
  ArrowDown,
  ArrowUp,
  Plus,
  Minus,
  Filter,
  Download,
  RefreshCw,
  Building2,
  CreditCard,
  Wallet
} from 'lucide-react'
import { useOrganizationsCashflow } from '../../hooks/useFinanceData'
import { formatCurrency } from '../../services/financeApi'

export function CashflowManager() {
  const [dateFrom, setDateFrom] = useState<string | undefined>()
  const [dateTo, setDateTo] = useState<string | undefined>()
  
  // Загружаем реальные данные по организациям
  const { organizations, loading, error, refresh } = useOrganizationsCashflow(dateFrom, dateTo)



  return (
    <div className="h-full p-6 space-y-6 overflow-y-auto">
      {/* Заголовок и управление */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-medium text-gray-900 dark:text-gray-100">
            Cash Flow по организациям
          </h1>
          <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
            Денежные потоки по юридическим лицам и филиалам
          </p>
        </div>
      </div>
      
      {/* Фильтры по датам */}
      <div className="flex gap-4 mb-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
            Дата от
          </label>
          <input
            type="date"
            value={dateFrom || ''}
            onChange={(e) => setDateFrom(e.target.value || undefined)}
            className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-800"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
            Дата до
          </label>
          <input
            type="date"
            value={dateTo || ''}
            onChange={(e) => setDateTo(e.target.value || undefined)}
            className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-800"
          />
        </div>
      </div>

      {/* Cash Flow по организациям */}
      <Card className="bg-white dark:bg-gray-900">
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="flex items-center gap-2">
            <Building2 className="w-5 h-5" />
            Денежные потоки по организациям
          </CardTitle>
          <Button variant="outline" size="sm" onClick={refresh}>
            <RefreshCw className="w-4 h-4 mr-2" />
            Обновить
          </Button>
        </CardHeader>
        <CardContent>
              {loading ? (
                <div className="space-y-4">
                  {[...Array(3)].map((_, i) => (
                    <Skeleton key={i} className="h-24 w-full" />
                  ))}
                </div>
              ) : error ? (
                <div className="text-center py-8">
                  <AlertTriangle className="w-12 h-12 text-red-500 mx-auto mb-4" />
                  <p className="text-red-600 dark:text-red-400">{error}</p>
                  <Button onClick={refresh} variant="outline" className="mt-4">
                    <RefreshCw className="w-4 h-4 mr-2" />
                    Повторить
                  </Button>
                </div>
              ) : organizations.length === 0 ? (
                <div className="text-center py-8">
                  <Building2 className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-600 dark:text-gray-400">Нет данных по организациям</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {organizations.map((org) => (
                    <div key={org.id} className="border border-gray-200 dark:border-gray-700 rounded-lg p-6">
                      <div className="flex items-center justify-between mb-4">
                        <div>
                          <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
                            {org.name}
                          </h3>
                          <p className="text-sm text-gray-600 dark:text-gray-400">
                            ИНН: {org.inn} • Счетов: {org.account_count}
                          </p>
                        </div>
                        <Badge variant={org.net_flow >= 0 ? 'default' : 'secondary'}>
                          {org.net_flow >= 0 ? 'Положительный' : 'Отрицательный'}
                        </Badge>
                      </div>
                      
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                        <div>
                          <p className="text-sm text-gray-600 dark:text-gray-400">Приход</p>
                          <p className="text-xl font-semibold text-green-600 dark:text-green-400">
                            {formatCurrency(org.total_income, 'RUB')}
                          </p>
                        </div>
                        <div>
                          <p className="text-sm text-gray-600 dark:text-gray-400">Расход</p>
                          <p className="text-xl font-semibold text-red-600 dark:text-red-400">
                            {formatCurrency(org.total_expense, 'RUB')}
                          </p>
                        </div>
                        <div>
                          <p className="text-sm text-gray-600 dark:text-gray-400">Баланс</p>
                          <p className={cn(
                            'text-xl font-semibold',
                            org.net_flow >= 0 ? 'text-blue-600 dark:text-blue-400' : 'text-red-600 dark:text-red-400'
                          )}>
                            {formatCurrency(org.net_flow, 'RUB')}
                          </p>
                        </div>
                      </div>
                      
                      {org.balances_by_currency && org.balances_by_currency.length > 0 && (
                        <div>
                          <p className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                            Баланс по валютам:
                          </p>
                          <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                            {org.balances_by_currency.map((balance) => (
                              <div key={balance.currency} className="bg-gray-50 dark:bg-gray-800 rounded px-3 py-2">
                                <p className="text-xs text-gray-600 dark:text-gray-400">
                                  {balance.currency}
                                </p>
                                <p className={cn(
                                  'text-sm font-semibold',
                                  balance.net_flow >= 0 ? 'text-green-600' : 'text-red-600'
                                )}>
                                  {formatCurrency(balance.net_flow, balance.currency)}
                                </p>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
        </CardContent>
      </Card>
    </div>
  )
}