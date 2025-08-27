'use client'

import React from 'react'
import { Card } from '../ui/card'
import { Badge } from '../ui/badge'
import { Progress } from '../ui/progress'
import { TrendingUp, Clock, Target, Users, DollarSign, ArrowUp, ArrowDown } from 'lucide-react'

// Мок данные для воронки продаж
const salesFunnel = [
  { stage: 'Запросы', count: 245, percentage: 100, color: 'bg-blue-500' },
  { stage: 'Котировки', count: 189, percentage: 77.1, color: 'bg-purple-500' },
  { stage: 'Переговоры', count: 142, percentage: 58.0, color: 'bg-orange-500' },
  { stage: 'Продажи', count: 96, percentage: 39.2, color: 'bg-green-500' },
]

// Мок данные по направлениям
const destinationMetrics = [
  { 
    name: 'Анталия', 
    avgDays: 2.8, 
    conversion: 68, 
    revenue: 45000, 
    deals: 12,
    trend: 'up',
    change: '+15.2%'
  },
  { 
    name: 'Стамбул', 
    avgDays: 3.2, 
    conversion: 72, 
    revenue: 38000, 
    deals: 8,
    trend: 'up',
    change: '+8.3%'
  },
  { 
    name: 'Прага', 
    avgDays: 4.1, 
    conversion: 58, 
    revenue: 32000, 
    deals: 6,
    trend: 'down',
    change: '-2.1%'
  },
  { 
    name: 'Сочи', 
    avgDays: 2.5, 
    conversion: 75, 
    revenue: 52000, 
    deals: 15,
    trend: 'up',
    change: '+22.4%'
  },
  { 
    name: 'Дубай', 
    avgDays: 5.2, 
    conversion: 45, 
    revenue: 28000, 
    deals: 4,
    trend: 'up',
    change: '+5.7%'
  },
]

// Мок данные активных сделок
const activeDeals = [
  {
    id: 'DEL-2025-001',
    client: 'ООО "ТурПоток"',
    destination: 'Анталия',
    amount: 85400,
    stage: 'Переговоры',
    daysInStage: 2,
    probability: 85
  },
  {
    id: 'DEL-2025-002',
    client: 'ИП Иванов А.А.',
    destination: 'Прага',
    amount: 12500,
    stage: 'Котировка',
    daysInStage: 1,
    probability: 60
  },
  {
    id: 'DEL-2025-003',
    client: 'Семья Петровых',
    destination: 'Сочи',
    amount: 28900,
    stage: 'Согласование',
    daysInStage: 4,
    probability: 90
  },
]

export function SalesVelocity() {
  const formatCurrency = (amount: number) => `$${amount.toLocaleString('en-US')}`

  return (
    <div className="h-full p-6 space-y-6">
      {/* Заголовок */}
      <div className="text-center space-y-4">
        <div className="w-20 h-20 mx-auto rounded-3xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
          <TrendingUp className="w-8 h-8 text-white" />
        </div>
        <div>
          <h3 className="text-xl font-medium text-gray-900 dark:text-gray-100 mb-2">
            Скорость продаж
          </h3>
          <p className="text-gray-600 dark:text-gray-400 max-w-md mx-auto">
            Анализ воронки продаж, скорость конверсии и время закрытия сделок по направлениям
          </p>
        </div>
      </div>

      {/* Общие метрики */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="p-6 bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-800">
          <div className="text-center space-y-2">
            <Clock className="w-6 h-6 text-blue-500 mx-auto" />
            <div className="text-2xl font-bold text-gray-900 dark:text-gray-100">3.2 дня</div>
            <div className="text-sm text-gray-600 dark:text-gray-400">Среднее время сделки</div>
          </div>
        </Card>
        
        <Card className="p-6 bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-800">
          <div className="text-center space-y-2">
            <Target className="w-6 h-6 text-green-500 mx-auto" />
            <div className="text-2xl font-bold text-gray-900 dark:text-gray-100">63.6%</div>
            <div className="text-sm text-gray-600 dark:text-gray-400">Общая конверсия</div>
          </div>
        </Card>
        
        <Card className="p-6 bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-800">
          <div className="text-center space-y-2">
            <DollarSign className="w-6 h-6 text-purple-500 mx-auto" />
            <div className="text-2xl font-bold text-gray-900 dark:text-gray-100">{formatCurrency(195300)}</div>
            <div className="text-sm text-gray-600 dark:text-gray-400">Выручка в работе</div>
          </div>
        </Card>
        
        <Card className="p-6 bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-800">
          <div className="text-center space-y-2">
            <Users className="w-6 h-6 text-orange-500 mx-auto" />
            <div className="text-2xl font-bold text-gray-900 dark:text-gray-100">45</div>
            <div className="text-sm text-gray-600 dark:text-gray-400">Активных сделок</div>
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Воронка продаж */}
        <Card className="p-6 bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-800">
          <h4 className="text-lg font-medium text-gray-900 dark:text-gray-100 mb-4">
            Воронка продаж (30 дней)
          </h4>
          <div className="space-y-4">
            {salesFunnel.map((stage, index) => (
              <div key={stage.stage} className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-medium text-gray-900 dark:text-gray-100">
                    {stage.stage}
                  </span>
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-gray-900 dark:text-gray-100">
                      {stage.count}
                    </span>
                    <Badge variant="outline" className="text-xs">
                      {stage.percentage.toFixed(1)}%
                    </Badge>
                  </div>
                </div>
                <Progress value={stage.percentage} className="h-3" />
                {index < salesFunnel.length - 1 && (
                  <div className="text-xs text-gray-600 dark:text-gray-400 text-center">
                    Конверсия: {((salesFunnel[index + 1].count / stage.count) * 100).toFixed(1)}%
                  </div>
                )}
              </div>
            ))}
          </div>
        </Card>

        {/* Метрики по направлениям */}
        <Card className="p-6 bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-800">
          <h4 className="text-lg font-medium text-gray-900 dark:text-gray-100 mb-4">
            Эффективность по направлениям
          </h4>
          <div className="space-y-4">
            {destinationMetrics.map((dest) => (
              <div key={dest.name} className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="font-medium text-gray-900 dark:text-gray-100">
                    {dest.name}
                  </span>
                  <div className="flex items-center gap-1">
                    {dest.trend === 'up' ? (
                      <ArrowUp className="w-4 h-4 text-green-500" />
                    ) : (
                      <ArrowDown className="w-4 h-4 text-red-500" />
                    )}
                    <span className={`text-sm ${
                      dest.trend === 'up' ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'
                    }`}>
                      {dest.change}
                    </span>
                  </div>
                </div>
                
                <div className="grid grid-cols-4 gap-2 text-center">
                  <div className="space-y-1">
                    <div className="text-sm font-bold text-gray-900 dark:text-gray-100">
                      {dest.avgDays}д
                    </div>
                    <div className="text-xs text-gray-600 dark:text-gray-400">
                      Время
                    </div>
                  </div>
                  <div className="space-y-1">
                    <div className="text-sm font-bold text-gray-900 dark:text-gray-100">
                      {dest.conversion}%
                    </div>
                    <div className="text-xs text-gray-600 dark:text-gray-400">
                      Конверсия
                    </div>
                  </div>
                  <div className="space-y-1">
                    <div className="text-sm font-bold text-gray-900 dark:text-gray-100">
                      {formatCurrency(dest.revenue)}
                    </div>
                    <div className="text-xs text-gray-600 dark:text-gray-400">
                      Выручка
                    </div>
                  </div>
                  <div className="space-y-1">
                    <div className="text-sm font-bold text-gray-900 dark:text-gray-100">
                      {dest.deals}
                    </div>
                    <div className="text-xs text-gray-600 dark:text-gray-400">
                      Сделок
                    </div>
                  </div>
                </div>
                
                <Progress value={dest.conversion} className="h-2" />
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Активные сделки */}
      <Card className="p-6 bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-800">
        <h4 className="text-lg font-medium text-gray-900 dark:text-gray-100 mb-4">
          Активные сделки (топ приоритетные)
        </h4>
        <div className="space-y-4">
          {activeDeals.map((deal) => (
            <div key={deal.id} className="p-4 border border-gray-200 dark:border-gray-800 rounded-lg">
              <div className="flex items-center justify-between mb-3">
                <div className="space-y-1">
                  <div className="font-medium text-gray-900 dark:text-gray-100">
                    {deal.client}
                  </div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">
                    {deal.id} • {deal.destination}
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-bold text-gray-900 dark:text-gray-100">
                    {formatCurrency(deal.amount)}
                  </div>
                  <Badge variant="outline" className="text-xs">
                    {deal.probability}% вероятность
                  </Badge>
                </div>
              </div>
              
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <Badge variant="secondary" className="text-xs">
                    {deal.stage}
                  </Badge>
                  <span className="text-sm text-gray-600 dark:text-gray-400">
                    {deal.daysInStage} дн. на этапе
                  </span>
                </div>
                <Progress value={deal.probability} className="w-24 h-2" />
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  )
}