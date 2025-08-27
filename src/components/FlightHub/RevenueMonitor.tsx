'use client'

import React from 'react'
import { Card } from '../ui/card'
import { Badge } from '../ui/badge'
import { Progress } from '../ui/progress'
import { DollarSign, TrendingUp, TrendingDown, Target, Calendar } from 'lucide-react'

// Мок данные для выручки (в долларах)
const revenueData = {
  today: {
    actual: 235000,
    target: 280000,
    previous: 210000
  },
  thisWeek: {
    actual: 1450000,
    target: 1600000,
    previous: 1320000
  },
  thisMonth: {
    actual: 5800000,
    target: 6500000,
    previous: 5200000
  }
}

// Мок данные по направлениям
const destinationRevenue = [
  { name: 'Анталия', revenue: 52000, target: 60000, growth: 12.5, flights: 4 },
  { name: 'Стамбул', revenue: 38000, target: 40000, growth: 8.3, flights: 2 },
  { name: 'Прага', revenue: 32000, target: 35000, growth: -2.1, flights: 2 },
  { name: 'Сочи', revenue: 45000, target: 50000, growth: 15.2, flights: 3 },
  { name: 'Дубай', revenue: 28000, target: 30000, growth: 5.7, flights: 1 },
  { name: 'Бодрум', revenue: 22000, target: 25000, growth: -8.4, flights: 1 },
]

// Мок данные по типам доходов
const revenueBreakdown = [
  { category: 'Билеты', amount: 180000, percentage: 76.6, color: 'bg-blue-500' },
  { category: 'Доп. услуги', amount: 32000, percentage: 13.6, color: 'bg-green-500' },
  { category: 'Страхование', amount: 15000, percentage: 6.4, color: 'bg-yellow-500' },
  { category: 'Трансферы', amount: 8000, percentage: 3.4, color: 'bg-purple-500' },
]

export function RevenueMonitor() {
  const formatCurrency = (amount: number) => `$${amount.toLocaleString('en-US')}`
  const formatPercent = (percent: number) => `${percent > 0 ? '+' : ''}${percent.toFixed(1)}%`

  const calculateProgress = (actual: number, target: number) => (actual / target) * 100

  return (
    <div className="h-full p-6 space-y-6">
      {/* Заголовок */}
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-medium text-gray-900 dark:text-gray-100">
          Мониторинг выручки
        </h2>
        <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
          <Calendar className="w-4 h-4" />
          Обновлено: {new Date().toLocaleTimeString('ru-RU')}
        </div>
      </div>

      {/* Основные метрики */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Сегодня */}
        <Card className="p-6 bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-800">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-medium text-gray-600 dark:text-gray-400">Сегодня</h3>
              <DollarSign className="w-5 h-5 text-green-500" />
            </div>
            
            <div className="space-y-2">
              <div className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                {formatCurrency(revenueData.today.actual)}
              </div>
              <div className="flex items-center gap-2">
                {revenueData.today.actual > revenueData.today.previous ? (
                  <TrendingUp className="w-4 h-4 text-green-500" />
                ) : (
                  <TrendingDown className="w-4 h-4 text-red-500" />
                )}
                <span className={`text-sm ${
                  revenueData.today.actual > revenueData.today.previous 
                    ? 'text-green-600 dark:text-green-400' 
                    : 'text-red-600 dark:text-red-400'
                }`}>
                  {formatPercent(((revenueData.today.actual - revenueData.today.previous) / revenueData.today.previous) * 100)}
                </span>
                <span className="text-sm text-gray-600 dark:text-gray-400">к вчера</span>
              </div>
            </div>
            
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-gray-600 dark:text-gray-400">Цель</span>
                <span className="font-medium text-gray-900 dark:text-gray-100">
                  {formatCurrency(revenueData.today.target)}
                </span>
              </div>
              <Progress 
                value={calculateProgress(revenueData.today.actual, revenueData.today.target)} 
                className="h-2"
              />
              <div className="text-xs text-gray-600 dark:text-gray-400">
                {calculateProgress(revenueData.today.actual, revenueData.today.target).toFixed(1)}% от цели
              </div>
            </div>
          </div>
        </Card>

        {/* Неделя */}
        <Card className="p-6 bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-800">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-medium text-gray-600 dark:text-gray-400">Эта неделя</h3>
              <Target className="w-5 h-5 text-blue-500" />
            </div>
            
            <div className="space-y-2">
              <div className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                {formatCurrency(revenueData.thisWeek.actual)}
              </div>
              <div className="flex items-center gap-2">
                {revenueData.thisWeek.actual > revenueData.thisWeek.previous ? (
                  <TrendingUp className="w-4 h-4 text-green-500" />
                ) : (
                  <TrendingDown className="w-4 h-4 text-red-500" />
                )}
                <span className={`text-sm ${
                  revenueData.thisWeek.actual > revenueData.thisWeek.previous 
                    ? 'text-green-600 dark:text-green-400' 
                    : 'text-red-600 dark:text-red-400'
                }`}>
                  {formatPercent(((revenueData.thisWeek.actual - revenueData.thisWeek.previous) / revenueData.thisWeek.previous) * 100)}
                </span>
                <span className="text-sm text-gray-600 dark:text-gray-400">к пред. неделе</span>
              </div>
            </div>
            
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-gray-600 dark:text-gray-400">Цель</span>
                <span className="font-medium text-gray-900 dark:text-gray-100">
                  {formatCurrency(revenueData.thisWeek.target)}
                </span>
              </div>
              <Progress 
                value={calculateProgress(revenueData.thisWeek.actual, revenueData.thisWeek.target)} 
                className="h-2"
              />
              <div className="text-xs text-gray-600 dark:text-gray-400">
                {calculateProgress(revenueData.thisWeek.actual, revenueData.thisWeek.target).toFixed(1)}% от цели
              </div>
            </div>
          </div>
        </Card>

        {/* Месяц */}
        <Card className="p-6 bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-800">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-medium text-gray-600 dark:text-gray-400">Этот месяц</h3>
              <TrendingUp className="w-5 h-5 text-purple-500" />
            </div>
            
            <div className="space-y-2">
              <div className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                {formatCurrency(revenueData.thisMonth.actual)}
              </div>
              <div className="flex items-center gap-2">
                {revenueData.thisMonth.actual > revenueData.thisMonth.previous ? (
                  <TrendingUp className="w-4 h-4 text-green-500" />
                ) : (
                  <TrendingDown className="w-4 h-4 text-red-500" />
                )}
                <span className={`text-sm ${
                  revenueData.thisMonth.actual > revenueData.thisMonth.previous 
                    ? 'text-green-600 dark:text-green-400' 
                    : 'text-red-600 dark:text-red-400'
                }`}>
                  {formatPercent(((revenueData.thisMonth.actual - revenueData.thisMonth.previous) / revenueData.thisMonth.previous) * 100)}
                </span>
                <span className="text-sm text-gray-600 dark:text-gray-400">к пред. месяцу</span>
              </div>
            </div>
            
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-gray-600 dark:text-gray-400">Цель</span>
                <span className="font-medium text-gray-900 dark:text-gray-100">
                  {formatCurrency(revenueData.thisMonth.target)}
                </span>
              </div>
              <Progress 
                value={calculateProgress(revenueData.thisMonth.actual, revenueData.thisMonth.target)} 
                className="h-2"
              />
              <div className="text-xs text-gray-600 dark:text-gray-400">
                {calculateProgress(revenueData.thisMonth.actual, revenueData.thisMonth.target).toFixed(1)}% от цели
              </div>
            </div>
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Выручка по направлениям */}
        <Card className="p-6 bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-800">
          <h3 className="text-lg font-medium text-gray-900 dark:text-gray-100 mb-4">
            Выручка по направлениям
          </h3>
          <div className="space-y-4">
            {destinationRevenue.map((dest) => (
              <div key={dest.name} className="space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="font-medium text-gray-900 dark:text-gray-100">{dest.name}</span>
                    <span className="text-xs text-gray-600 dark:text-gray-400">({dest.flights} рейс.)</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="font-medium text-gray-900 dark:text-gray-100">
                      {formatCurrency(dest.revenue)}
                    </span>
                    <Badge variant={dest.growth > 0 ? 'default' : 'secondary'} className="text-xs">
                      {formatPercent(dest.growth)}
                    </Badge>
                  </div>
                </div>
                <Progress 
                  value={(dest.revenue / dest.target) * 100} 
                  className="h-2"
                />
                <div className="flex justify-between text-xs text-gray-600 dark:text-gray-400">
                  <span>Цель: {formatCurrency(dest.target)}</span>
                  <span>{((dest.revenue / dest.target) * 100).toFixed(1)}%</span>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Структура доходов */}
        <Card className="p-6 bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-800">
          <h3 className="text-lg font-medium text-gray-900 dark:text-gray-100 mb-4">
            Структура доходов сегодня
          </h3>
          <div className="space-y-4">
            {revenueBreakdown.map((item) => (
              <div key={item.category} className="space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className={`w-3 h-3 rounded-full ${item.color}`} />
                    <span className="font-medium text-gray-900 dark:text-gray-100">{item.category}</span>
                  </div>
                  <div className="text-right">
                    <div className="font-medium text-gray-900 dark:text-gray-100">
                      {formatCurrency(item.amount)}
                    </div>
                    <div className="text-xs text-gray-600 dark:text-gray-400">
                      {item.percentage.toFixed(1)}%
                    </div>
                  </div>
                </div>
                <Progress value={item.percentage} className="h-2" />
              </div>
            ))}
          </div>
          
          <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-800">
            <div className="flex justify-between items-center">
              <span className="font-medium text-gray-900 dark:text-gray-100">Общий доход:</span>
              <span className="text-lg font-bold text-gray-900 dark:text-gray-100">
                {formatCurrency(revenueBreakdown.reduce((sum, item) => sum + item.amount, 0))}
              </span>
            </div>
          </div>
        </Card>
      </div>
    </div>
  )
}