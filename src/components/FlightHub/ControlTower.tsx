'use client'

import React from 'react'
import { AlertTriangle, TrendingUp, Users, Plane, Clock, CheckCircle } from 'lucide-react'
import { Card } from '../ui/card'
import { Badge } from '../ui/badge'
import { cn } from '../ui/utils'

// Мок данные для направлений (в долларах)
const destinations = [
  { name: 'Анталия', today: 3, week: 12, occupancy: 85, revenue: 45000, currency: '$' },
  { name: 'Стамбул', today: 2, week: 8, occupancy: 92, revenue: 38000, currency: '$' },
  { name: 'Бодрум', today: 1, week: 4, occupancy: 78, revenue: 22000, currency: '$' },
  { name: 'Прага', today: 2, week: 6, occupancy: 88, revenue: 32000, currency: '$' },
  { name: 'Карловы Вары', today: 1, week: 3, occupancy: 95, revenue: 18000, currency: '$' },
  { name: 'Сочи', today: 4, week: 15, occupancy: 82, revenue: 52000, currency: '$' },
  { name: 'Дубай', today: 1, week: 5, occupancy: 90, revenue: 28000, currency: '$' },
]

// Мок данные для операционной ленты
const operationalEvents = [
  { time: '14:30', event: 'Рейс SU-1234 взлет через 2ч', destination: 'Анталия', status: 'ontime', priority: 'normal' },
  { time: '15:45', event: 'Рейс AZ-5678 посадка', destination: 'Стамбул', status: 'landing', priority: 'normal' },
  { time: '16:20', event: 'Рейс FL-9012 задержка 30 мин', destination: 'Прага', status: 'delayed', priority: 'high' },
  { time: '17:00', event: 'Рейс TR-3456 готов к вылету', destination: 'Бодрум', status: 'ready', priority: 'normal' },
  { time: '18:15', event: 'Рейс MX-7890 техобслуживание', destination: 'Сочи', status: 'maintenance', priority: 'medium' },
]

// Мок данные для алертов
const alerts = [
  { id: 1, message: 'Рейс FL-9012 задержка из-за погодных условий', severity: 'high', time: '16:20' },
  { id: 2, message: 'Превышение лимита пассажиров на рейсе SU-1234', severity: 'medium', time: '14:15' },
  { id: 3, message: 'Требуется согласование документов для рейса AZ-5678', severity: 'low', time: '13:45' },
]

export function ControlTower() {
  const formatNumber = (num: number) => num.toLocaleString('en-US')

  return (
    <div className="h-full p-6 space-y-6">
      {/* Критические алерты */}
      {alerts.filter(alert => alert.severity === 'high').length > 0 && (
        <div className="space-y-2">
          {alerts.filter(alert => alert.severity === 'high').map((alert) => (
            <div
              key={alert.id}
              className="flex items-center gap-3 p-3 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg"
            >
              <AlertTriangle className="w-5 h-5 text-red-600 dark:text-red-400 flex-shrink-0" />
              <div className="flex-1">
                <p className="text-sm font-medium text-red-800 dark:text-red-200">
                  {alert.message}
                </p>
              </div>
              <span className="text-xs text-red-600 dark:text-red-400 font-mono">
                {alert.time}
              </span>
            </div>
          ))}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-full">
        {/* Левая колонка - Метрики и направления */}
        <div className="lg:col-span-2 space-y-6">
          {/* Ключевые метрики */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <Card className="p-4 bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-800">
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600 dark:text-gray-400">Рейсов сегодня</span>
                  <Plane className="w-4 h-4 text-gray-400" />
                </div>
                <div className="text-2xl font-bold text-gray-900 dark:text-gray-100">14</div>
                <div className="text-xs text-green-600 dark:text-green-400">+2 к вчера</div>
              </div>
            </Card>

            <Card className="p-4 bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-800">
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600 dark:text-gray-400">Пассажиров</span>
                  <Users className="w-4 h-4 text-gray-400" />
                </div>
                <div className="text-2xl font-bold text-gray-900 dark:text-gray-100">1,247</div>
                <div className="text-xs text-green-600 dark:text-green-400">+8.3%</div>
              </div>
            </Card>

            <Card className="p-4 bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-800">
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600 dark:text-gray-400">Средняя загрузка</span>
                  <TrendingUp className="w-4 h-4 text-gray-400" />
                </div>
                <div className="text-2xl font-bold text-gray-900 dark:text-gray-100">87%</div>
                <div className="text-xs text-green-600 dark:text-green-400">+3.2%</div>
              </div>
            </Card>

            <Card className="p-4 bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-800">
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600 dark:text-gray-400">Выручка день</span>
                  <span className="text-xs text-green-600 dark:text-green-400">$</span>
                </div>
                <div className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                  ${formatNumber(235000)}
                </div>
                <div className="text-xs text-green-600 dark:text-green-400">+12.5%</div>
              </div>
            </Card>
          </div>

          {/* Сетка направлений */}
          <div className="space-y-4">
            <h3 className="text-lg font-medium text-gray-900 dark:text-gray-100">
              Направления
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {destinations.map((dest) => (
                <Card key={dest.name} className="p-4 bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-800">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <h4 className="font-medium text-gray-900 dark:text-gray-100">
                        {dest.name}
                      </h4>
                      <Badge 
                        variant={dest.occupancy >= 90 ? 'default' : dest.occupancy >= 80 ? 'secondary' : 'outline'}
                        className="text-xs"
                      >
                        {dest.occupancy}%
                      </Badge>
                    </div>
                    
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600 dark:text-gray-400">Сегодня</span>
                        <span className="font-medium text-gray-900 dark:text-gray-100">{dest.today}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600 dark:text-gray-400">Неделя</span>
                        <span className="font-medium text-gray-900 dark:text-gray-100">{dest.week}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600 dark:text-gray-400">Выручка</span>
                        <span className="font-medium text-gray-900 dark:text-gray-100">
                          ${formatNumber(dest.revenue)}
                        </span>
                      </div>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </div>

        {/* Правая колонка - Операционная лента */}
        <div className="space-y-6">
          <div className="space-y-4">
            <h3 className="text-lg font-medium text-gray-900 dark:text-gray-100">
              Операционная лента
            </h3>
            
            <div className="space-y-3">
              {operationalEvents.map((event, index) => (
                <Card key={index} className="p-4 bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-800">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-mono text-gray-500 dark:text-gray-400">
                        {event.time}
                      </span>
                      <div className="flex items-center gap-2">
                        {event.status === 'ontime' && (
                          <CheckCircle className="w-4 h-4 text-green-500" />
                        )}
                        {event.status === 'delayed' && (
                          <Clock className="w-4 h-4 text-red-500" />
                        )}
                        {event.status === 'landing' && (
                          <Plane className="w-4 h-4 text-blue-500" />
                        )}
                        {event.status === 'ready' && (
                          <CheckCircle className="w-4 h-4 text-green-500" />
                        )}
                        {event.status === 'maintenance' && (
                          <AlertTriangle className="w-4 h-4 text-yellow-500" />
                        )}
                      </div>
                    </div>
                    
                    <div className="space-y-1">
                      <p className="text-sm font-medium text-gray-900 dark:text-gray-100">
                        {event.event}
                      </p>
                      <p className="text-xs text-gray-600 dark:text-gray-400">
                        {event.destination}
                      </p>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>

          {/* Остальные алерты */}
          {alerts.filter(alert => alert.severity !== 'high').length > 0 && (
            <div className="space-y-4">
              <h3 className="text-lg font-medium text-gray-900 dark:text-gray-100">
                Уведомления
              </h3>
              <div className="space-y-2">
                {alerts.filter(alert => alert.severity !== 'high').map((alert) => (
                  <div
                    key={alert.id}
                    className={cn(
                      "flex items-center gap-3 p-3 rounded-lg border",
                      alert.severity === 'medium' 
                        ? "bg-yellow-50 dark:bg-yellow-900/20 border-yellow-200 dark:border-yellow-800"
                        : "bg-gray-50 dark:bg-gray-900/20 border-gray-200 dark:border-gray-800"
                    )}
                  >
                    <AlertTriangle className={cn(
                      "w-4 h-4 flex-shrink-0",
                      alert.severity === 'medium' 
                        ? "text-yellow-600 dark:text-yellow-400"
                        : "text-gray-600 dark:text-gray-400"
                    )} />
                    <div className="flex-1">
                      <p className={cn(
                        "text-sm",
                        alert.severity === 'medium' 
                          ? "text-yellow-800 dark:text-yellow-200"
                          : "text-gray-800 dark:text-gray-200"
                      )}>
                        {alert.message}
                      </p>
                    </div>
                    <span className={cn(
                      "text-xs font-mono",
                      alert.severity === 'medium' 
                        ? "text-yellow-600 dark:text-yellow-400"
                        : "text-gray-600 dark:text-gray-400"
                    )}>
                      {alert.time}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}