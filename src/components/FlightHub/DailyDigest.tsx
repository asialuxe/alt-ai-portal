'use client'

import React from 'react'
import { Card } from '../ui/card'
import { Calendar, AlertCircle, CheckCircle } from 'lucide-react'

export function DailyDigest() {
  return (
    <div className="h-full p-6 space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Вчера */}
        <Card className="p-6 bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-800">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Calendar className="w-5 h-5 text-gray-600 dark:text-gray-400" />
              <h3 className="text-lg font-medium text-gray-900 dark:text-gray-100">Вчера</h3>
            </div>
            
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600 dark:text-gray-400">Рейсов выполнено</span>
                <span className="text-sm font-medium text-gray-900 dark:text-gray-100">12</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600 dark:text-gray-400">Выручка</span>
                <span className="text-sm font-medium text-gray-900 dark:text-gray-100">2.1M ₽</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600 dark:text-gray-400">Проблемы</span>
                <span className="text-sm font-medium text-red-600 dark:text-red-400">2</span>
              </div>
            </div>
          </div>
        </Card>

        {/* Сегодня */}
        <Card className="p-6 bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-800">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <CheckCircle className="w-5 h-5 text-green-500" />
              <h3 className="text-lg font-medium text-gray-900 dark:text-gray-100">Сегодня</h3>
            </div>
            
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600 dark:text-gray-400">Рейсов запланировано</span>
                <span className="text-sm font-medium text-gray-900 dark:text-gray-100">14</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600 dark:text-gray-400">Критические задачи</span>
                <span className="text-sm font-medium text-yellow-600 dark:text-yellow-400">3</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600 dark:text-gray-400">Готовность</span>
                <span className="text-sm font-medium text-green-600 dark:text-green-400">85%</span>
              </div>
            </div>
          </div>
        </Card>

        {/* Завтра */}
        <Card className="p-6 bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-800">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <AlertCircle className="w-5 h-5 text-blue-500" />
              <h3 className="text-lg font-medium text-gray-900 dark:text-gray-100">Завтра</h3>
            </div>
            
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600 dark:text-gray-400">Прогноз загрузки</span>
                <span className="text-sm font-medium text-gray-900 dark:text-gray-100">92%</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600 dark:text-gray-400">Потенциальные риски</span>
                <span className="text-sm font-medium text-orange-600 dark:text-orange-400">1</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600 dark:text-gray-400">Рейсов</span>
                <span className="text-sm font-medium text-gray-900 dark:text-gray-100">16</span>
              </div>
            </div>
          </div>
        </Card>
      </div>

      {/* AI Инсайты */}
      <Card className="p-6 bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-800">
        <div className="space-y-4">
          <h3 className="text-lg font-medium text-blue-900 dark:text-blue-100">
            AI Инсайты
          </h3>
          <div className="space-y-2">
            <p className="text-sm text-blue-800 dark:text-blue-200">
              • Рекомендуется усилить контроль рейса FL-9012 из-за погодных условий
            </p>
            <p className="text-sm text-blue-800 dark:text-blue-200">
              • Высокий спрос на направление Анталия - рассмотреть дополнительные рейсы
            </p>
            <p className="text-sm text-blue-800 dark:text-blue-200">
              • Экипаж борта B737-800 требует планового отдыха после завтрашних рейсов
            </p>
          </div>
        </div>
      </Card>
    </div>
  )
}