'use client'

import React from 'react'
import { Card } from '../ui/card'
import { Badge } from '../ui/badge'
import { MapPin, Package, TrendingUp, Users, Plane, Building2 } from 'lucide-react'

const tourMetrics = [
  { label: 'Package Sales', value: '1,247', change: 15.8, icon: Package },
  { label: 'Avg Package Value', value: '89,500 ₽', change: 8.2, icon: TrendingUp },
  { label: 'Group Bookings', value: '156', change: 22.4, icon: Users },
  { label: 'Destinations', value: '24', change: 4.2, icon: MapPin }
]

const topPackages = [
  { 
    name: 'Antalya Premium', 
    components: ['Charter Flight', '5* Hotel', 'Transfer', 'Meals'],
    sales: 234,
    revenue: 28400000,
    margin: 18.5
  },
  { 
    name: 'Istanbul Explorer', 
    components: ['Regular Flight', 'Boutique Hotel', 'City Tour', 'Guide'],
    sales: 189,
    revenue: 22100000,
    margin: 16.2
  },
  { 
    name: 'Bodrum Luxury', 
    components: ['Charter Flight', 'Resort', 'Yacht Tour', 'Spa'],
    sales: 145,
    revenue: 19800000,
    margin: 21.3
  }
]

const packageComponents = [
  { component: 'Flights', share: 45, icon: Plane, color: 'blue' },
  { component: 'Hotels', share: 35, icon: Building2, color: 'green' },
  { component: 'Activities', share: 15, icon: MapPin, color: 'purple' },
  { component: 'Transfer', share: 5, icon: Users, color: 'orange' }
]

export function ToursHub() {
  const formatNumber = (num: number) => num.toLocaleString('ru-RU')
  const formatCurrency = (num: number) => `${formatNumber(num)} ₽`

  return (
    <div className="h-full p-6 space-y-8">
      {/* Header */}
      <div className="text-center space-y-4">
        <div className="w-20 h-20 mx-auto rounded-3xl bg-gradient-to-br from-purple-100 to-purple-200 dark:from-purple-900/30 dark:to-purple-800/30 flex items-center justify-center">
          <MapPin className="w-8 h-8 text-purple-600 dark:text-purple-400" />
        </div>
        <div>
          <h2 className="text-2xl font-medium text-gray-900 dark:text-gray-100">
            Tours Hub
          </h2>
          <p className="text-gray-600 dark:text-gray-400 max-w-md mx-auto">
            Tour packages, component analysis, and profitability tracking
          </p>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {tourMetrics.map((metric, index) => {
          const Icon = metric.icon
          return (
            <Card key={index} className="p-6 bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-800">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <Icon className="w-5 h-5 text-purple-600 dark:text-purple-400" />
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

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Top Packages */}
        <Card className="p-6 bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-800">
          <div className="space-y-6">
            <h3 className="text-lg font-medium text-gray-900 dark:text-gray-100">
              Top Tour Packages
            </h3>
            
            <div className="space-y-4">
              {topPackages.map((pkg, index) => (
                <div key={index} className="p-4 rounded-lg bg-gray-50 dark:bg-gray-800">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <h4 className="font-medium text-gray-900 dark:text-gray-100">
                        {pkg.name}
                      </h4>
                      <Badge className="bg-purple-100 text-purple-700 dark:bg-purple-900 dark:text-purple-300">
                        {pkg.margin}% margin
                      </Badge>
                    </div>
                    
                    <div className="flex flex-wrap gap-1">
                      {pkg.components.map((component, idx) => (
                        <Badge key={idx} variant="outline" className="text-xs">
                          {component}
                        </Badge>
                      ))}
                    </div>
                    
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600 dark:text-gray-400">
                        {pkg.sales} sales
                      </span>
                      <span className="font-medium text-gray-900 dark:text-gray-100">
                        {formatCurrency(pkg.revenue)}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Card>

        {/* Package Components */}
        <Card className="p-6 bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-800">
          <div className="space-y-6">
            <h3 className="text-lg font-medium text-gray-900 dark:text-gray-100">
              Package Component Analysis
            </h3>
            
            <div className="space-y-4">
              {packageComponents.map((comp, index) => {
                const Icon = comp.icon
                return (
                  <div key={index} className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                        comp.color === 'blue' ? 'bg-blue-100 dark:bg-blue-900/30' :
                        comp.color === 'green' ? 'bg-green-100 dark:bg-green-900/30' :
                        comp.color === 'purple' ? 'bg-purple-100 dark:bg-purple-900/30' :
                        'bg-orange-100 dark:bg-orange-900/30'
                      }`}>
                        <Icon className={`w-4 h-4 ${
                          comp.color === 'blue' ? 'text-blue-600 dark:text-blue-400' :
                          comp.color === 'green' ? 'text-green-600 dark:text-green-400' :
                          comp.color === 'purple' ? 'text-purple-600 dark:text-purple-400' :
                          'text-orange-600 dark:text-orange-400'
                        }`} />
                      </div>
                      <span className="font-medium text-gray-900 dark:text-gray-100">
                        {comp.component}
                      </span>
                    </div>
                    
                    <div className="flex items-center gap-2">
                      <div className="w-20 bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                        <div 
                          className={`h-2 rounded-full ${
                            comp.color === 'blue' ? 'bg-blue-500' :
                            comp.color === 'green' ? 'bg-green-500' :
                            comp.color === 'purple' ? 'bg-purple-500' :
                            'bg-orange-500'
                          }`}
                          style={{ width: `${comp.share}%` }}
                        />
                      </div>
                      <span className="text-sm font-medium text-gray-900 dark:text-gray-100 w-8">
                        {comp.share}%
                      </span>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </Card>
      </div>

      {/* Placeholder Features */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card className="p-6 bg-gradient-to-br from-indigo-50 to-indigo-100 dark:from-indigo-900/20 dark:to-indigo-800/20 border-indigo-200 dark:border-indigo-800">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
              <h3 className="text-lg font-medium text-indigo-900 dark:text-indigo-100">
                Destination Trends
              </h3>
            </div>
            <p className="text-indigo-800 dark:text-indigo-200">
              Track emerging destinations and seasonal demand patterns for tour packages.
            </p>
          </div>
        </Card>

        <Card className="p-6 bg-gradient-to-br from-amber-50 to-amber-100 dark:from-amber-900/20 dark:to-amber-800/20 border-amber-200 dark:border-amber-800">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Users className="w-5 h-5 text-amber-600 dark:text-amber-400" />
              <h3 className="text-lg font-medium text-amber-900 dark:text-amber-100">
                Group Bookings Pipeline
              </h3>
            </div>
            <p className="text-amber-800 dark:text-amber-200">
              Manage corporate and group tour bookings with special pricing and custom packages.
            </p>
          </div>
        </Card>
      </div>
    </div>
  )
}