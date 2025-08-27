'use client'

import React from 'react'
import { Card } from '../ui/card'
import { BarChart, ArrowUp, ArrowDown, Minus } from 'lucide-react'

const stats = [
  { label: 'Рейсов сегодня', value: '14', change: 2, trend: 'up' },
  { label: 'Пассажиров', value: '1,247', change: 8.3, trend: 'up', suffix: '%' },
  { label: 'Загрузка', value: '87%', change: 3.2, trend: 'up' },
  { label: 'Выручка', value: '2.35M', change: 12.5, trend: 'up', suffix: '%' },
  { label: 'On-time', value: '94%', change: 0, trend: 'neutral' },
  { label: 'Задержки', value: '6%', change: -2.1, trend: 'down' },
]

export function QuickStats() {
  return (
    <div className="h-full p-6 space-y-6">
      <div className="text-center space-y-4">
        <div className="w-20 h-20 mx-auto rounded-3xl bg-gray-100 dark:bg-gray-800 flex items-center justify-center">
          <BarChart className="w-8 h-8 text-gray-600 dark:text-gray-400" />
        </div>
        <div>
          <h3 className="text-xl font-medium text-gray-900 dark:text-gray-100 mb-2">
            Quick Stats
          </h3>
          <p className="text-gray-600 dark:text-gray-400 max-w-md mx-auto">
            Минималистичные карточки с ключевыми метриками и изменениями к прошлому периоду.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {stats.map((stat, index) => (
          <Card key={index} className="p-6 bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-800">
            <div className="text-center space-y-2">
              <div className="text-3xl font-bold text-gray-900 dark:text-gray-100">
                {stat.value}
              </div>
              <div className="text-sm text-gray-600 dark:text-gray-400">
                {stat.label}
              </div>
              <div className="flex items-center justify-center gap-1">
                {stat.trend === 'up' && (
                  <>
                    <ArrowUp className="w-3 h-3 text-green-500" />
                    <span className="text-xs text-green-600 dark:text-green-400">
                      +{stat.change}{stat.suffix || ''}
                    </span>
                  </>
                )}
                {stat.trend === 'down' && (
                  <>
                    <ArrowDown className="w-3 h-3 text-red-500" />
                    <span className="text-xs text-red-600 dark:text-red-400">
                      {stat.change}{stat.suffix || ''}
                    </span>
                  </>
                )}
                {stat.trend === 'neutral' && (
                  <>
                    <Minus className="w-3 h-3 text-gray-500" />
                    <span className="text-xs text-gray-600 dark:text-gray-400">
                      {stat.change}{stat.suffix || ''}
                    </span>
                  </>
                )}
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  )
}