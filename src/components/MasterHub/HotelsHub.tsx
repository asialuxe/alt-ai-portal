'use client'

import React from 'react'
import { Card } from '../ui/card'
import { Badge } from '../ui/badge'
import { Building2, Calendar, TrendingUp, Star, MapPin, Users } from 'lucide-react'

const hotelMetrics = [
  { label: 'Occupancy Rate', value: '78%', change: 5.2, icon: Building2 },
  { label: 'ADR', value: '12,500 ₽', change: 8.1, icon: TrendingUp },
  { label: 'RevPAR', value: '9,750 ₽', change: 13.8, icon: Star },
  { label: 'Bookings', value: '2,847', change: 12.3, icon: Calendar }
]

const topDestinations = [
  { city: 'Анталия', hotels: 24, occupancy: 85, revenue: 28500000 },
  { city: 'Стамбул', hotels: 18, occupancy: 82, revenue: 22100000 },
  { city: 'Бодрум', hotels: 12, occupancy: 79, revenue: 18900000 },
  { city: 'Кемер', hotels: 15, occupancy: 73, revenue: 15600000 },
]

export function HotelsHub() {
  const formatNumber = (num: number) => num.toLocaleString('ru-RU')
  const formatCurrency = (num: number) => `${formatNumber(num)} ₽`

  return (
    <div className="h-full p-6 space-y-8">
      {/* Header */}
      <div className="text-center space-y-4">
        <div className="w-20 h-20 mx-auto rounded-3xl bg-gradient-to-br from-orange-100 to-orange-200 dark:from-orange-900/30 dark:to-orange-800/30 flex items-center justify-center">
          <Building2 className="w-8 h-8 text-orange-600 dark:text-orange-400" />
        </div>
        <div>
          <h2 className="text-2xl font-medium text-gray-900 dark:text-gray-100">
            Hotels Hub
          </h2>
          <p className="text-gray-600 dark:text-gray-400 max-w-md mx-auto">
            Hotel bookings, occupancy rates, and partner management
          </p>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {hotelMetrics.map((metric, index) => {
          const Icon = metric.icon
          return (
            <Card key={index} className="p-6 bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-800">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <Icon className="w-5 h-5 text-orange-600 dark:text-orange-400" />
                  <Badge className="bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300">
                    +{metric.change}%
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

      {/* Top Destinations */}
      <Card className="p-6 bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-800">
        <div className="space-y-6">
          <h3 className="text-lg font-medium text-gray-900 dark:text-gray-100">
            Top Hotel Destinations
          </h3>
          
          <div className="space-y-4">
            {topDestinations.map((dest, index) => (
              <div key={index} className="flex items-center justify-between p-4 rounded-lg bg-gray-50 dark:bg-gray-800">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-lg bg-orange-100 dark:bg-orange-900/30 flex items-center justify-center">
                    <MapPin className="w-5 h-5 text-orange-600 dark:text-orange-400" />
                  </div>
                  <div>
                    <div className="font-medium text-gray-900 dark:text-gray-100">
                      {dest.city}
                    </div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">
                      {dest.hotels} hotels
                    </div>
                  </div>
                </div>
                
                <div className="text-right">
                  <div className="font-medium text-gray-900 dark:text-gray-100">
                    {formatCurrency(dest.revenue)}
                  </div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">
                    {dest.occupancy}% occupancy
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
              <Calendar className="w-5 h-5 text-blue-600 dark:text-blue-400" />
              <h3 className="text-lg font-medium text-blue-900 dark:text-blue-100">
                Seasonal Patterns
              </h3>
            </div>
            <p className="text-blue-800 dark:text-blue-200">
              Analyze seasonal demand patterns and optimize pricing strategies across all destinations.
            </p>
          </div>
        </Card>

        <Card className="p-6 bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 border-green-200 dark:border-green-800">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Users className="w-5 h-5 text-green-600 dark:text-green-400" />
              <h3 className="text-lg font-medium text-green-900 dark:text-green-100">
                Partner Performance
              </h3>
            </div>
            <p className="text-green-800 dark:text-green-200">
              Track hotel partner performance, commission rates, and booking conversion metrics.
            </p>
          </div>
        </Card>
      </div>
    </div>
  )
}