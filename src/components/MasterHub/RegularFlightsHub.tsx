'use client'

import React from 'react'
import { Card } from '../ui/card'
import { Badge } from '../ui/badge'
import { Calendar, TrendingDown, Users, Target, MapPin, Clock } from 'lucide-react'

const regularMetrics = [
  { label: 'Total Bookings', value: '892', change: -3.2, icon: Calendar },
  { label: 'Load Factor', value: '68%', change: -5.8, icon: Users },
  { label: 'Yield', value: '8,450 ₽', change: -2.1, icon: Target },
  { label: 'Routes', value: '12', change: 0, icon: MapPin }
]

const routes = [
  { 
    route: 'MSC → IST', 
    airline: 'Turkish Airlines',
    bookings: 234,
    loadFactor: 78,
    yield: 9200,
    competition: 'High'
  },
  { 
    route: 'MSC → AYT', 
    airline: 'Pegasus',
    bookings: 189,
    loadFactor: 65,
    yield: 7800,
    competition: 'Medium'
  },
  { 
    route: 'MSC → PRG', 
    airline: 'Czech Airlines',
    bookings: 156,
    loadFactor: 72,
    yield: 8900,
    competition: 'Low'
  }
]

const challenges = [
  {
    issue: 'Market Competition',
    description: 'Low-cost carriers increasing market share',
    impact: 'High',
    action: 'Review pricing strategy'
  },
  {
    issue: 'Seasonal Demand',
    description: 'Winter months showing 25% decline',
    impact: 'Medium',
    action: 'Develop winter packages'
  },
  {
    issue: 'Route Optimization',
    description: 'Some routes underperforming',
    impact: 'Medium',
    action: 'Analyze route profitability'
  }
]

export function RegularFlightsHub() {
  const formatNumber = (num: number) => num.toLocaleString('ru-RU')
  const formatCurrency = (num: number) => `${formatNumber(num)} ₽`

  const getCompetitionColor = (level: string) => {
    switch (level) {
      case 'High': return 'bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-300'
      case 'Medium': return 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900 dark:text-yellow-300'
      case 'Low': return 'bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300'
      default: return 'bg-gray-100 text-gray-700 dark:bg-gray-900 dark:text-gray-300'
    }
  }

  return (
    <div className="h-full p-6 space-y-8">
      {/* Header */}
      <div className="text-center space-y-4">
        <div className="w-20 h-20 mx-auto rounded-3xl bg-gradient-to-br from-red-100 to-red-200 dark:from-red-900/30 dark:to-red-800/30 flex items-center justify-center">
          <Calendar className="w-8 h-8 text-red-600 dark:text-red-400" />
        </div>
        <div>
          <h2 className="text-2xl font-medium text-gray-900 dark:text-gray-100">
            Regular Flights Hub
          </h2>
          <p className="text-gray-600 dark:text-gray-400 max-w-md mx-auto">
            Regular flight bookings, route competition, and yield management
          </p>
        </div>
      </div>

      {/* Key Metrics - показываем снижение */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {regularMetrics.map((metric, index) => {
          const Icon = metric.icon
          const isNegative = metric.change < 0
          const isNeutral = metric.change === 0
          
          return (
            <Card key={index} className="p-6 bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-800">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <Icon className="w-5 h-5 text-red-600 dark:text-red-400" />
                  <Badge className={
                    isNeutral ? "bg-gray-100 text-gray-700 dark:bg-gray-900 dark:text-gray-300" :
                    isNegative ? "bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-300" :
                    "bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300"
                  }>
                    {isNeutral ? '0%' : `${metric.change > 0 ? '+' : ''}${metric.change}%`}
                  </Badge>
                </div>
                <div>
                  <div className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                    {metric.value}
                  </div>
                  <div className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                    {metric.label}
                  </div>
                </div>
              </div>
            </Card>
          )
        })}
      </div>

      {/* Route Performance */}
      <Card className="p-6 bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-800">
        <div className="space-y-6">
          <h3 className="text-lg font-medium text-gray-900 dark:text-gray-100">
            Route Performance Analysis
          </h3>
          
          <div className="space-y-4">
            {routes.map((route, index) => (
              <div key={index} className="p-4 rounded-lg bg-gray-50 dark:bg-gray-800">
                <div className="flex items-center justify-between">
                  <div className="space-y-2">
                    <div className="flex items-center gap-3">
                      <span className="font-medium text-gray-900 dark:text-gray-100">
                        {route.route}
                      </span>
                      <Badge className={getCompetitionColor(route.competition)}>
                        {route.competition} Competition
                      </Badge>
                    </div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">
                      {route.airline}
                    </div>
                  </div>
                  
                  <div className="text-right space-y-1">
                    <div className="font-medium text-gray-900 dark:text-gray-100">
                      {route.bookings} bookings • {route.loadFactor}% load
                    </div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">
                      Yield: {formatCurrency(route.yield)}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Card>

      {/* Challenges & Actions */}
      <Card className="p-6 bg-gradient-to-br from-amber-50 to-amber-100 dark:from-amber-900/20 dark:to-amber-800/20 border-amber-200 dark:border-amber-800">
        <div className="space-y-6">
          <h3 className="text-lg font-medium text-amber-900 dark:text-amber-100">
            Market Challenges & Action Plan
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {challenges.map((challenge, index) => (
              <div key={index} className="p-4 bg-white dark:bg-gray-900 rounded-lg border border-amber-200 dark:border-amber-800">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <h4 className="font-medium text-gray-900 dark:text-gray-100">
                      {challenge.issue}
                    </h4>
                    <Badge className={
                      challenge.impact === 'High' 
                        ? 'bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-300'
                        : 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900 dark:text-yellow-300'
                    }>
                      {challenge.impact}
                    </Badge>
                  </div>
                  
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    {challenge.description}
                  </p>
                  
                  <div className="pt-2 border-t border-gray-200 dark:border-gray-700">
                    <div className="text-xs font-medium text-blue-600 dark:text-blue-400">
                      → {challenge.action}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Card>

      {/* Placeholder Features */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card className="p-6 bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 border-blue-200 dark:border-blue-800">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <TrendingDown className="w-5 h-5 text-blue-600 dark:text-blue-400" />
              <h3 className="text-lg font-medium text-blue-900 dark:text-blue-100">
                Booking Curves Analysis
              </h3>
            </div>
            <p className="text-blue-800 dark:text-blue-200">
              Analyze booking patterns and optimize pricing strategies based on demand curves.
            </p>
          </div>
        </Card>

        <Card className="p-6 bg-gradient-to-br from-indigo-50 to-indigo-100 dark:from-indigo-900/20 dark:to-indigo-800/20 border-indigo-200 dark:border-indigo-800">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Clock className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
              <h3 className="text-lg font-medium text-indigo-900 dark:text-indigo-100">
                Schedule Optimization
              </h3>
            </div>
            <p className="text-indigo-800 dark:text-indigo-200">
              Optimize flight schedules based on demand patterns and competition analysis.
            </p>
          </div>
        </Card>
      </div>
    </div>
  )
}