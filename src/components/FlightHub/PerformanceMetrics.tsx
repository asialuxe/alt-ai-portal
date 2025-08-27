'use client'

import React from 'react'
import { Card } from '../ui/card'
import { Badge } from '../ui/badge'
import { Clock, Target, TrendingUp, Star } from 'lucide-react'

const destinations = [
  { name: 'Анталия', onTime: 94, avgLoad: 85, conversion: 68 },
  { name: 'Стамбул', onTime: 97, avgLoad: 88, conversion: 72 },
  { name: 'Прага', onTime: 89, avgLoad: 82, conversion: 65 },
  { name: 'Бодрум', onTime: 91, avgLoad: 78, conversion: 61 },
  { name: 'Сочи', onTime: 96, avgLoad: 84, conversion: 69 },
]

const weeklyLoad = [
  { day: 'Пн', load: 78 },
  { day: 'Вт', load: 85 },
  { day: 'Ср', load: 92 },
  { day: 'Чт', load: 89 },
  { day: 'Пт', load: 95 },
  { day: 'Сб', load: 88 },
  { day: 'Вс', load: 82 },
]

export function PerformanceMetrics() {
  return (
    <div className="h-full p-6 space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="p-4 bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-800">
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600 dark:text-gray-400">On-time общий</span>
              <Clock className="w-4 h-4 text-gray-400" />
            </div>
            <div className="text-2xl font-bold text-gray-900 dark:text-gray-100">94%</div>
            <div className="text-xs text-green-600 dark:text-green-400">+2.1% к прошлому</div>
          </div>
        </Card>

        <Card className="p-4 bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-800">
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600 dark:text-gray-400">Конверсия</span>
              <Target className="w-4 h-4 text-gray-400" />
            </div>
            <div className="text-2xl font-bold text-gray-900 dark:text-gray-100">67%</div>
            <div className="text-xs text-green-600 dark:text-green-400">+1.8% к цели</div>
          </div>
        </Card>

        <Card className="p-4 bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-800">
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600 dark:text-gray-400">Средняя загрузка</span>
              <TrendingUp className="w-4 h-4 text-gray-400" />
            </div>
            <div className="text-2xl font-bold text-gray-900 dark:text-gray-100">85%</div>
            <div className="text-xs text-green-600 dark:text-green-400">+3.2% к плану</div>
          </div>
        </Card>

        <Card className="p-4 bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-800">
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600 dark:text-gray-400">NPS</span>
              <Star className="w-4 h-4 text-gray-400" />
            </div>
            <div className="text-2xl font-bold text-gray-900 dark:text-gray-100">8.4</div>
            <div className="text-xs text-green-600 dark:text-green-400">+0.3 к прошлому</div>
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* On-time performance по направлениям */}
        <Card className="p-6 bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-800">
          <h3 className="text-lg font-medium text-gray-900 dark:text-gray-100 mb-4">
            On-time Performance
          </h3>
          <div className="space-y-3">
            {destinations.map((dest) => (
              <div key={dest.name} className="flex items-center justify-between">
                <span className="text-sm text-gray-900 dark:text-gray-100">
                  {dest.name}
                </span>
                <div className="flex items-center gap-2">
                  <div className="w-24 bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                    <div 
                      className="h-2 rounded-full bg-green-500"
                      style={{ width: `${dest.onTime}%` }}
                    />
                  </div>
                  <span className="text-sm font-medium text-gray-900 dark:text-gray-100 w-8">
                    {dest.onTime}%
                  </span>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Загрузка по дням недели */}
        <Card className="p-6 bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-800">
          <h3 className="text-lg font-medium text-gray-900 dark:text-gray-100 mb-4">
            Загрузка по дням недели
          </h3>
          <div className="space-y-3">
            {weeklyLoad.map((day) => (
              <div key={day.day} className="flex items-center justify-between">
                <span className="text-sm text-gray-900 dark:text-gray-100 w-8">
                  {day.day}
                </span>
                <div className="flex items-center gap-2 flex-1 ml-4">
                  <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                    <div 
                      className={`h-2 rounded-full ${
                        day.load >= 90 ? 'bg-red-500' : 
                        day.load >= 80 ? 'bg-yellow-500' : 'bg-green-500'
                      }`}
                      style={{ width: `${day.load}%` }}
                    />
                  </div>
                  <span className="text-sm font-medium text-gray-900 dark:text-gray-100 w-8">
                    {day.load}%
                  </span>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Конверсия по направлениям */}
      <Card className="p-6 bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-800">
        <h3 className="text-lg font-medium text-gray-900 dark:text-gray-100 mb-4">
          Конверсия запросов в продажи
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          {destinations.map((dest) => (
            <div key={dest.name} className="text-center space-y-2">
              <div className="text-sm text-gray-600 dark:text-gray-400">
                {dest.name}
              </div>
              <div className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                {dest.conversion}%
              </div>
              <Badge 
                variant={dest.conversion >= 70 ? 'default' : dest.conversion >= 60 ? 'secondary' : 'outline'}
                className="text-xs"
              >
                {dest.conversion >= 70 ? 'Отлично' : dest.conversion >= 60 ? 'Хорошо' : 'Норма'}
              </Badge>
            </div>
          ))}
        </div>
      </Card>
    </div>
  )
}