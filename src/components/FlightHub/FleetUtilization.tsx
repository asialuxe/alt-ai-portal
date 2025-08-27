'use client'

import React from 'react'
import { Card } from '../ui/card'
import { Plane, Clock, Wrench } from 'lucide-react'

export function FleetUtilization() {
  return (
    <div className="h-full p-6 space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="p-4 bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-800">
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600 dark:text-gray-400">Активных бортов</span>
              <Plane className="w-4 h-4 text-gray-400" />
            </div>
            <div className="text-2xl font-bold text-gray-900 dark:text-gray-100">8</div>
            <div className="text-xs text-gray-600 dark:text-gray-400">из 10 в парке</div>
          </div>
        </Card>

        <Card className="p-4 bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-800">
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600 dark:text-gray-400">Налет в месяц</span>
              <Clock className="w-4 h-4 text-gray-400" />
            </div>
            <div className="text-2xl font-bold text-gray-900 dark:text-gray-100">1,247 ч</div>
            <div className="text-xs text-green-600 dark:text-green-400">+5.2% к плану</div>
          </div>
        </Card>

        <Card className="p-4 bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-800">
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600 dark:text-gray-400">На ТО</span>
              <Wrench className="w-4 h-4 text-gray-400" />
            </div>
            <div className="text-2xl font-bold text-gray-900 dark:text-gray-100">2</div>
            <div className="text-xs text-yellow-600 dark:text-yellow-400">до 15 января</div>
          </div>
        </Card>
      </div>

      <div className="text-center space-y-4">
        <div className="w-20 h-20 mx-auto rounded-3xl bg-gray-100 dark:bg-gray-800 flex items-center justify-center">
          <Plane className="w-8 h-8 text-gray-600 dark:text-gray-400" />
        </div>
        <div>
          <h3 className="text-xl font-medium text-gray-900 dark:text-gray-100 mb-2">
            Fleet Utilization
          </h3>
          <p className="text-gray-600 dark:text-gray-400 max-w-md mx-auto">
            Использование флота: налет часов за месяц, процент использования, расписание ТО и ROI по каждому борту.
          </p>
        </div>
      </div>
    </div>
  )
}