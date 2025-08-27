'use client'

import React from 'react'
import { Card } from '../ui/card'
import { Badge } from '../ui/badge'
import { TrendingUp, TrendingDown, Users, DollarSign, Target, Calendar, ArrowUpRight, Star } from 'lucide-react'
import { cn } from '../ui/utils'

// Executive KPIs
const executiveKPIs = [
  {
    label: 'Total Revenue',
    value: '245.8M ₽',
    change: 18.5,
    trend: 'up',
    icon: DollarSign,
    color: 'blue'
  },
  {
    label: 'Profit Margin',
    value: '23.4%',
    change: 2.8,
    trend: 'up',
    icon: TrendingUp,
    color: 'green'
  },
  {
    label: 'Customer Retention',
    value: '87.3%',
    change: 5.2,
    trend: 'up',
    icon: Users,
    color: 'purple'
  },
  {
    label: 'Market Share',
    value: '12.7%',
    change: -1.2,
    trend: 'down',
    icon: Target,
    color: 'orange'
  }
]

// Strategic initiatives
const initiatives = [
  {
    title: 'Bundle Revenue Growth',
    progress: 85,
    target: '15M ₽',
    actual: '12.8M ₽',
    status: 'on-track'
  },
  {
    title: 'Customer Experience',
    progress: 78,
    target: '9.5 NPS',
    actual: '8.4 NPS',
    status: 'at-risk'
  },
  {
    title: 'Operational Efficiency',
    progress: 92,
    target: '95% On-time',
    actual: '94% On-time',
    status: 'ahead'
  }
]

// Key insights
const insights = [
  {
    type: 'opportunity',
    title: 'Cross-sell Potential',
    description: 'Charter flight customers show 89% correlation with hotel bookings',
    impact: 'High',
    action: 'Launch bundle campaigns'
  },
  {
    type: 'risk',  
    title: 'Regular Flights Decline',
    description: 'Regular flights revenue down 3.2% due to market competition',
    impact: 'Medium',
    action: 'Review pricing strategy'
  },
  {
    type: 'success',
    title: 'Tour Packages Growth',
    description: 'Tour packages exceeding targets by 12% this quarter',
    impact: 'High',
    action: 'Scale successful routes'
  }
]

export function ExecutiveDashboard() {
  const formatNumber = (num: number) => num.toLocaleString('ru-RU')

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'ahead': return 'text-green-600 dark:text-green-400 bg-green-100 dark:bg-green-900/30'
      case 'on-track': return 'text-blue-600 dark:text-blue-400 bg-blue-100 dark:bg-blue-900/30'
      case 'at-risk': return 'text-orange-600 dark:text-orange-400 bg-orange-100 dark:bg-orange-900/30'
      default: return 'text-gray-600 dark:text-gray-400 bg-gray-100 dark:bg-gray-900/30'
    }
  }

  const getInsightIcon = (type: string) => {
    switch (type) {
      case 'opportunity': return <ArrowUpRight className="w-4 h-4 text-green-500" />
      case 'risk': return <TrendingDown className="w-4 h-4 text-red-500" />
      case 'success': return <Star className="w-4 h-4 text-blue-500" />
      default: return null
    }
  }

  return (
    <div className="h-full p-6 space-y-8">
      {/* Header */}
      <div className="text-center space-y-2">
        <h2 className="text-2xl font-medium text-gray-900 dark:text-gray-100">
          Executive Dashboard
        </h2>
        <p className="text-gray-600 dark:text-gray-400">
          Strategic overview and key performance indicators
        </p>
      </div>

      {/* Executive KPIs */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {executiveKPIs.map((kpi, index) => {
          const Icon = kpi.icon
          return (
            <Card key={index} className={cn(
              "p-6 border-2",
              kpi.color === 'blue' && "bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 border-blue-200 dark:border-blue-800",
              kpi.color === 'green' && "bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 border-green-200 dark:border-green-800",
              kpi.color === 'purple' && "bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20 border-purple-200 dark:border-purple-800",
              kpi.color === 'orange' && "bg-gradient-to-br from-orange-50 to-orange-100 dark:from-orange-900/20 dark:to-orange-800/20 border-orange-200 dark:border-orange-800"
            )}>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <Icon className={cn(
                    "w-6 h-6",
                    kpi.color === 'blue' && "text-blue-600 dark:text-blue-400",
                    kpi.color === 'green' && "text-green-600 dark:text-green-400",
                    kpi.color === 'purple' && "text-purple-600 dark:text-purple-400",
                    kpi.color === 'orange' && "text-orange-600 dark:text-orange-400"
                  )} />
                  <div className="flex items-center gap-1">
                    {kpi.trend === 'up' ? (
                      <TrendingUp className="w-3 h-3 text-green-500" />
                    ) : (
                      <TrendingDown className="w-3 h-3 text-red-500" />
                    )}
                    <span className={cn(
                      "text-xs font-medium",
                      kpi.trend === 'up' ? "text-green-600 dark:text-green-400" : "text-red-600 dark:text-red-400"
                    )}>
                      {kpi.trend === 'up' ? '+' : ''}{kpi.change}%
                    </span>
                  </div>
                </div>
                
                <div>
                  <div className={cn(
                    "text-3xl font-bold",
                    kpi.color === 'blue' && "text-blue-900 dark:text-blue-100",
                    kpi.color === 'green' && "text-green-900 dark:text-green-100",
                    kpi.color === 'purple' && "text-purple-900 dark:text-purple-100",
                    kpi.color === 'orange' && "text-orange-900 dark:text-orange-100"
                  )}>
                    {kpi.value}
                  </div>
                  <div className={cn(
                    "text-sm mt-1",
                    kpi.color === 'blue' && "text-blue-700 dark:text-blue-300",
                    kpi.color === 'green' && "text-green-700 dark:text-green-300",
                    kpi.color === 'purple' && "text-purple-700 dark:text-purple-300",
                    kpi.color === 'orange' && "text-orange-700 dark:text-orange-300"
                  )}>
                    {kpi.label}
                  </div>
                </div>
              </div>
            </Card>
          )
        })}
      </div>

      {/* Strategic Initiatives */}
      <Card className="p-6 bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-800">
        <div className="space-y-6">
          <h3 className="text-lg font-medium text-gray-900 dark:text-gray-100">
            Strategic Initiatives Progress
          </h3>
          
          <div className="space-y-6">
            {initiatives.map((initiative, index) => (
              <div key={index} className="space-y-3">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-medium text-gray-900 dark:text-gray-100">
                      {initiative.title}
                    </h4>
                    <div className="text-sm text-gray-600 dark:text-gray-400">
                      Target: {initiative.target} • Actual: {initiative.actual}
                    </div>
                  </div>
                  <Badge className={getStatusColor(initiative.status)}>
                    {initiative.status === 'ahead' && 'Ahead'}
                    {initiative.status === 'on-track' && 'On Track'}
                    {initiative.status === 'at-risk' && 'At Risk'}
                  </Badge>
                </div>
                
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600 dark:text-gray-400">Progress</span>
                    <span className="font-medium text-gray-900 dark:text-gray-100">{initiative.progress}%</span>
                  </div>
                  <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                    <div 
                      className={cn(
                        "h-2 rounded-full transition-all duration-500",
                        initiative.status === 'ahead' && "bg-green-500",
                        initiative.status === 'on-track' && "bg-blue-500",
                        initiative.status === 'at-risk' && "bg-orange-500"
                      )}
                      style={{ width: `${initiative.progress}%` }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Card>

      {/* Key Insights */}
      <Card className="p-6 bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-800">
        <div className="space-y-6">
          <h3 className="text-lg font-medium text-gray-900 dark:text-gray-100">
            Key Strategic Insights
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {insights.map((insight, index) => (
              <div key={index} className="p-4 rounded-lg bg-gray-50 dark:bg-gray-800">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      {getInsightIcon(insight.type)}
                      <span className="text-sm font-medium text-gray-900 dark:text-gray-100">
                        {insight.title}
                      </span>
                    </div>
                    <Badge variant="outline" className="text-xs">
                      {insight.impact}
                    </Badge>
                  </div>
                  
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    {insight.description}
                  </p>
                  
                  <div className="pt-2 border-t border-gray-200 dark:border-gray-700">
                    <div className="text-xs font-medium text-blue-600 dark:text-blue-400">
                      → {insight.action}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Card>
    </div>
  )
}