'use client'

import React from 'react'
import { Card } from '../ui/card'
import { Badge } from '../ui/badge'
import { Button } from '../ui/button'
import { DollarSign, TrendingUp, Target, Zap, ArrowUp, Settings, Calendar, AlertTriangle } from 'lucide-react'

const optimizationMetrics = [
  {
    metric: 'Dynamic Pricing Impact',
    current: '12.8%',
    potential: '18.5%',
    uplift: '+5.7%',
    icon: TrendingUp,
    color: 'blue'
  },
  {
    metric: 'Bundle Attach Rate',
    current: '34%',
    potential: '48%',
    uplift: '+14%',
    icon: Target,
    color: 'green'
  },
  {
    metric: 'Upsell Success',
    current: '23%',
    potential: '31%',
    uplift: '+8%',
    icon: ArrowUp,
    color: 'purple'
  },
  {
    metric: 'Revenue per Customer',
    current: '89,500 ₽',
    potential: '124,000 ₽',
    uplift: '+39%',
    icon: DollarSign,
    color: 'orange'
  }
]

const recommendations = [
  {
    type: 'pricing',
    title: 'Dynamic Pricing Algorithm',
    description: 'Implement ML-based pricing for Antalya routes during peak season',
    impact: 'High',
    revenue: 15800000,
    timeframe: '2-3 weeks',
    confidence: 92
  },
  {
    type: 'bundle',
    title: 'Charter + Hotel Bundle',
    description: 'Launch pre-configured packages for top 5 destinations',
    impact: 'High',
    revenue: 12400000,
    timeframe: '1-2 weeks',
    confidence: 87
  },
  {
    type: 'season',
    title: 'Seasonal Adjustments',
    description: 'Optimize winter pricing for warm destinations',
    impact: 'Medium',
    revenue: 8900000,
    timeframe: '1 week',
    confidence: 78
  }
]

const priceOptimization = [
  {
    product: 'Charter Flights',
    currentPrice: 45000,
    recommendedPrice: 52000,
    demand: 'High',
    competition: 'Low',
    action: 'Increase'
  },
  {
    product: 'Hotel Packages',
    currentPrice: 12500,
    recommendedPrice: 11800,
    demand: 'Medium',
    competition: 'High',
    action: 'Decrease'
  },
  {
    product: 'Tour Bundles',
    currentPrice: 89000,
    recommendedPrice: 95000,
    demand: 'High',
    competition: 'Medium',
    action: 'Increase'
  }
]

export function RevenueOptimization() {
  const formatNumber = (num: number) => num.toLocaleString('ru-RU')
  const formatCurrency = (num: number) => `${formatNumber(num)} ₽`

  const getActionColor = (action: string) => {
    switch (action) {
      case 'Increase': return 'text-green-600 dark:text-green-400 bg-green-100 dark:bg-green-900/30'
      case 'Decrease': return 'text-red-600 dark:text-red-400 bg-red-100 dark:bg-red-900/30'
      default: return 'text-gray-600 dark:text-gray-400 bg-gray-100 dark:bg-gray-900/30'
    }
  }

  const getMetricColor = (color: string) => {
    switch (color) {
      case 'blue': return 'from-blue-100 to-blue-200 dark:from-blue-900/30 dark:to-blue-800/30 border-blue-200 dark:border-blue-800 text-blue-600 dark:text-blue-400'
      case 'green': return 'from-green-100 to-green-200 dark:from-green-900/30 dark:to-green-800/30 border-green-200 dark:border-green-800 text-green-600 dark:text-green-400'
      case 'purple': return 'from-purple-100 to-purple-200 dark:from-purple-900/30 dark:to-purple-800/30 border-purple-200 dark:border-purple-800 text-purple-600 dark:text-purple-400'
      case 'orange': return 'from-orange-100 to-orange-200 dark:from-orange-900/30 dark:to-orange-800/30 border-orange-200 dark:border-orange-800 text-orange-600 dark:text-orange-400'
      default: return 'from-gray-100 to-gray-200 dark:from-gray-900/30 dark:to-gray-800/30 border-gray-200 dark:border-gray-800 text-gray-600 dark:text-gray-400'
    }
  }

  return (
    <div className="h-full p-6 space-y-8">
      {/* Header */}
      <div className="text-center space-y-4">
        <div className="w-20 h-20 mx-auto rounded-3xl bg-gradient-to-br from-emerald-100 to-emerald-200 dark:from-emerald-900/30 dark:to-emerald-800/30 flex items-center justify-center">
          <DollarSign className="w-8 h-8 text-emerald-600 dark:text-emerald-400" />
        </div>
        <div>
          <h2 className="text-2xl font-medium text-gray-900 dark:text-gray-100">
            Revenue Optimization
          </h2>
          <p className="text-gray-600 dark:text-gray-400 max-w-md mx-auto">
            AI-powered pricing strategies, bundle optimization, and revenue maximization
          </p>
        </div>
      </div>

      {/* Optimization Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {optimizationMetrics.map((metric, index) => {
          const Icon = metric.icon
          const colorClasses = getMetricColor(metric.color)
          return (
            <Card key={index} className={`p-6 bg-gradient-to-br ${colorClasses} border-2`}>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <Icon className="w-6 h-6" />
                  <Badge className="bg-white/70 text-gray-800 dark:bg-gray-900/70 dark:text-gray-200 font-medium">
                    {metric.uplift}
                  </Badge>
                </div>
                
                <div>
                  <div className="text-sm text-gray-700 dark:text-gray-300 mb-1">
                    {metric.metric}
                  </div>
                  <div className="space-y-1">
                    <div className="text-lg font-bold text-gray-900 dark:text-gray-100">
                      {metric.current} → {metric.potential}
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          )
        })}
      </div>

      {/* AI Recommendations */}
      <Card className="p-6 bg-gradient-to-r from-indigo-50 to-purple-50 dark:from-indigo-900/20 dark:to-purple-900/20 border-indigo-200 dark:border-indigo-800">
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Zap className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
              <h3 className="text-lg font-medium text-indigo-900 dark:text-indigo-100">
                AI Revenue Recommendations
              </h3>
            </div>
            <Badge className="bg-indigo-100 text-indigo-700 dark:bg-indigo-900 dark:text-indigo-300">
              Machine Learning
            </Badge>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {recommendations.map((rec, index) => (
              <div key={index} className="p-6 bg-white dark:bg-gray-900 rounded-lg border border-indigo-200 dark:border-indigo-800">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h4 className="font-medium text-gray-900 dark:text-gray-100">
                      {rec.title}
                    </h4>
                    <Badge className={rec.impact === 'High' 
                      ? 'bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-300'
                      : 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900 dark:text-yellow-300'
                    }>
                      {rec.impact}
                    </Badge>
                  </div>
                  
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    {rec.description}
                  </p>
                  
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600 dark:text-gray-400">Revenue Impact</span>
                      <span className="font-medium text-green-600 dark:text-green-400">
                        +{formatCurrency(rec.revenue)}
                      </span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600 dark:text-gray-400">Timeframe</span>
                      <span className="font-medium text-gray-900 dark:text-gray-100">
                        {rec.timeframe}
                      </span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600 dark:text-gray-400">Confidence</span>
                      <span className="font-medium text-blue-600 dark:text-blue-400">
                        {rec.confidence}%
                      </span>
                    </div>
                  </div>
                  
                  <Button size="sm" className="w-full bg-indigo-600 hover:bg-indigo-700 text-white">
                    <Settings className="w-3 h-3 mr-2" />
                    Implement
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Card>

      {/* Price Optimization */}
      <Card className="p-6 bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-800">
        <div className="space-y-6">
          <h3 className="text-lg font-medium text-gray-900 dark:text-gray-100">
            Dynamic Pricing Recommendations
          </h3>
          
          <div className="space-y-4">
            {priceOptimization.map((item, index) => (
              <div key={index} className="p-4 rounded-lg bg-gray-50 dark:bg-gray-800">
                <div className="flex items-center justify-between">
                  <div className="space-y-2">
                    <div className="font-medium text-gray-900 dark:text-gray-100">
                      {item.product}
                    </div>
                    <div className="flex items-center gap-4 text-sm">
                      <span className="text-gray-600 dark:text-gray-400">
                        Demand: {item.demand}
                      </span>
                      <span className="text-gray-600 dark:text-gray-400">
                        Competition: {item.competition}
                      </span>
                    </div>
                  </div>
                  
                  <div className="text-right space-y-2">
                    <div className="flex items-center gap-2">
                      <span className="text-gray-600 dark:text-gray-400 text-sm">
                        {formatCurrency(item.currentPrice)}
                      </span>
                      <span className="text-gray-400">→</span>
                      <span className="font-medium text-gray-900 dark:text-gray-100">
                        {formatCurrency(item.recommendedPrice)}
                      </span>
                    </div>
                    
                    <Badge className={getActionColor(item.action)}>
                      {item.action === 'Increase' && '↗'} 
                      {item.action === 'Decrease' && '↘'} 
                      {item.action}
                    </Badge>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Card>

      {/* Placeholder Features */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card className="p-6 bg-gradient-to-br from-teal-50 to-teal-100 dark:from-teal-900/20 dark:to-teal-800/20 border-teal-200 dark:border-teal-800">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Calendar className="w-5 h-5 text-teal-600 dark:text-teal-400" />
              <h3 className="text-lg font-medium text-teal-900 dark:text-teal-100">
                Seasonal Adjustments
              </h3>
            </div>
            <p className="text-teal-800 dark:text-teal-200">
              Automatic pricing adjustments based on seasonal demand patterns and historical data.
            </p>
          </div>
        </Card>

        <Card className="p-6 bg-gradient-to-br from-rose-50 to-rose-100 dark:from-rose-900/20 dark:to-rose-800/20 border-rose-200 dark:border-rose-800">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-rose-600 dark:text-rose-400" />
              <h3 className="text-lg font-medium text-rose-900 dark:text-rose-100">
                Margin Analysis
              </h3>
            </div>
            <p className="text-rose-800 dark:text-rose-200">
              Real-time margin tracking and profitability optimization across all product lines.
            </p>
          </div>
        </Card>
      </div>
    </div>
  )
}