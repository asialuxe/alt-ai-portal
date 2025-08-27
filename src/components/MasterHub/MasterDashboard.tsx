'use client'

import React from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card'
import { Badge } from '../ui/badge'
import { Progress } from '../ui/progress'
import { cn } from '../ui/utils'
import { 
  DollarSign, 
  TrendingUp, 
  Users, 
  Plane, 
  Building2, 
  MapPin,
  ArrowUp,
  ArrowDown,
  Clock,
  Calendar
} from 'lucide-react'

// Мок данные KPI (в долларах)
const mainKPIs = [
  {
    title: 'Общая выручка',
    value: '$5.8M',
    change: '+12.5%',
    trend: 'up',
    icon: DollarSign,
    color: 'text-green-600 dark:text-green-400'
  },
  {
    title: 'Пассажиропоток',
    value: '12,547',
    change: '+8.3%',
    trend: 'up',
    icon: Users,
    color: 'text-blue-600 dark:text-blue-400'
  },
  {
    title: 'Средний чек',
    value: '$462',
    change: '+3.7%',
    trend: 'up',
    icon: TrendingUp,
    color: 'text-purple-600 dark:text-purple-400'
  },
  {
    title: 'Загрузка бортов',
    value: '87%',
    change: '+2.1%',
    trend: 'up',
    icon: Plane,
    color: 'text-orange-600 dark:text-orange-400'
  }
]

// Мок данные по продуктам
const productMetrics = [
  {
    name: 'Чартерные рейсы',
    revenue: 2400000,
    target: 2800000,
    growth: 15.2,
    passengers: 5420,
    icon: Plane,
    color: 'bg-blue-500'
  },
  {
    name: 'Отели',
    revenue: 1800000,
    target: 2000000,
    growth: 8.7,
    passengers: 3240,
    icon: Building2,
    color: 'bg-orange-500'
  },
  {
    name: 'Туры',
    revenue: 950000,
    target: 1100000,
    growth: 12.3,
    passengers: 1890,
    icon: MapPin,
    color: 'bg-green-500'
  },
  {
    name: 'Регулярные рейсы',
    revenue: 650000,
    target: 750000,
    growth: -2.1,
    passengers: 1997,
    icon: Calendar,
    color: 'bg-purple-500'
  }
]

// Мок данные последних событий
const recentEvents = [
  {
    time: '14:30',
    title: 'Рейс SU-1234 готов к вылету',
    description: 'Анталия • 161 пассажир • $85,400',
    status: 'success'
  },
  {
    time: '13:45',
    title: 'Новое бронирование отеля',
    description: 'Сочи Парк Отель • 7 ночей • $2,850',
    status: 'info'
  },
  {
    time: '13:20',
    title: 'Превышен лимит загрузки',
    description: 'Рейс AZ-5678 Стамбул • 95% заполнение',
    status: 'warning'
  },
  {
    time: '12:15',
    title: 'Достигнута цель продаж',
    description: 'Направление Прага • 102% от плана',
    status: 'success'
  }
]

export function MasterDashboard() {
  const formatCurrency = (amount: number) => `$${(amount / 1000000).toFixed(1)}M`

  return (
    <div className="h-full p-6 space-y-6 overflow-y-auto">
      {/* Заголовок */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-medium text-gray-900 dark:text-gray-100">
            Главный дашборд
          </h1>
          <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
            Объединенная аналитика всех продуктовых линий
          </p>
        </div>
        <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
          <Clock className="w-4 h-4" />
          Обновлено: {new Date().toLocaleTimeString('ru-RU')}
        </div>
      </div>

      {/* Основные KPI */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {mainKPIs.map((kpi) => {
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
                  <div className={cn('p-3 rounded-xl', kpi.color.replace('text-', 'bg-').replace('-600', '-100').replace('-400', '-100'))}>
                    <Icon className={cn('w-6 h-6', kpi.color)} />
                  </div>
                </div>
                <div className="flex items-center gap-1 mt-4">
                  {kpi.trend === 'up' ? (
                    <ArrowUp className="w-4 h-4 text-green-500" />
                  ) : (
                    <ArrowDown className="w-4 h-4 text-red-500" />
                  )}
                  <span className={cn(
                    'text-sm font-medium',
                    kpi.trend === 'up' ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'
                  )}>
                    {kpi.change}
                  </span>
                  <span className="text-sm text-gray-600 dark:text-gray-400">vs прошлый месяц</span>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Метрики по продуктам */}
        <div className="lg:col-span-2 space-y-6">
          <Card className="bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-800">
            <CardHeader>
              <CardTitle className="text-lg text-gray-900 dark:text-gray-100">
                Показатели по продуктам
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {productMetrics.map((product) => {
                const Icon = product.icon
                const progress = (product.revenue / product.target) * 100
                
                return (
                  <div key={product.name} className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className={cn('p-2 rounded-lg', product.color)}>
                          <Icon className="w-4 h-4 text-white" />
                        </div>
                        <div>
                          <h4 className="font-medium text-gray-900 dark:text-gray-100">
                            {product.name}
                          </h4>
                          <p className="text-sm text-gray-600 dark:text-gray-400">
                            {product.passengers.toLocaleString()} пассажиров
                          </p>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="font-semibold text-gray-900 dark:text-gray-100">
                          {formatCurrency(product.revenue)}
                        </div>
                        <div className="flex items-center gap-1">
                          {product.growth > 0 ? (
                            <ArrowUp className="w-3 h-3 text-green-500" />
                          ) : (
                            <ArrowDown className="w-3 h-3 text-red-500" />
                          )}
                          <span className={cn(
                            'text-sm',
                            product.growth > 0 ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'
                          )}>
                            {product.growth > 0 ? '+' : ''}{product.growth.toFixed(1)}%
                          </span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600 dark:text-gray-400">
                          Прогресс к цели
                        </span>
                        <span className="font-medium text-gray-900 dark:text-gray-100">
                          {progress.toFixed(1)}%
                        </span>
                      </div>
                      <Progress value={progress} className="h-2" />
                      <div className="flex justify-between text-xs text-gray-600 dark:text-gray-400">
                        <span>Цель: {formatCurrency(product.target)}</span>
                        <span>
                          Осталось: {formatCurrency(product.target - product.revenue)}
                        </span>
                      </div>
                    </div>
                  </div>
                )
              })}
            </CardContent>
          </Card>
        </div>

        {/* Лента событий */}
        <div className="space-y-6">
          <Card className="bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-800">
            <CardHeader>
              <CardTitle className="text-lg text-gray-900 dark:text-gray-100">
                Последние события
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {recentEvents.map((event, index) => (
                <div key={index} className="flex gap-3">
                  <div className="flex-shrink-0">
                    <div className={cn(
                      'w-2 h-2 rounded-full mt-2',
                      event.status === 'success' && 'bg-green-500',
                      event.status === 'warning' && 'bg-yellow-500',
                      event.status === 'info' && 'bg-blue-500'
                    )} />
                  </div>
                  <div className="flex-1 space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-mono text-gray-500 dark:text-gray-400">
                        {event.time}
                      </span>
                      <Badge 
                        variant={event.status === 'success' ? 'default' : event.status === 'warning' ? 'secondary' : 'outline'}
                        className="text-xs"
                      >
                        {event.status === 'success' && 'Успешно'}
                        {event.status === 'warning' && 'Внимание'}
                        {event.status === 'info' && 'Инфо'}
                      </Badge>
                    </div>
                    <h4 className="text-sm font-medium text-gray-900 dark:text-gray-100">
                      {event.title}
                    </h4>
                    <p className="text-xs text-gray-600 dark:text-gray-400">
                      {event.description}
                    </p>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Быстрые метрики */}
          <Card className="bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-800">
            <CardHeader>
              <CardTitle className="text-lg text-gray-900 dark:text-gray-100">
                Быстрые метрики
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600 dark:text-gray-400">Конверсия</span>
                  <span className="font-medium text-gray-900 dark:text-gray-100">73.2%</span>
                </div>
                <Progress value={73.2} className="h-2" />
              </div>
              
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600 dark:text-gray-400">Удержание клиентов</span>
                  <span className="font-medium text-gray-900 dark:text-gray-100">68.5%</span>
                </div>
                <Progress value={68.5} className="h-2" />
              </div>
              
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600 dark:text-gray-400">NPS Score</span>
                  <span className="font-medium text-gray-900 dark:text-gray-100">8.4/10</span>
                </div>
                <Progress value={84} className="h-2" />
              </div>
              
              <div className="pt-3 border-t border-gray-200 dark:border-gray-800">
                <div className="text-center">
                  <div className="text-2xl font-bold text-green-600 dark:text-green-400">
                    $15.2K
                  </div>
                  <div className="text-xs text-gray-600 dark:text-gray-400">
                    Выручка за час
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