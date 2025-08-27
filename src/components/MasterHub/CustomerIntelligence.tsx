'use client'

import React from 'react'
import { Card } from '../ui/card'
import { Badge } from '../ui/badge'
import { Button } from '../ui/button'
import { Brain, Users, Target, TrendingUp, Star, Crown, Calendar, Phone } from 'lucide-react'

const customerSegments = [
  {
    segment: 'VIP Clients',
    count: 342,
    revenue: 89500000,
    ltv: 425000,
    retention: 94,
    icon: Crown,
    color: 'gold'
  },
  {
    segment: 'Business Travelers',
    count: 1247,
    revenue: 67200000,
    ltv: 185000,
    retention: 78,
    icon: Users,
    color: 'blue'
  },
  {
    segment: 'Leisure Families',
    count: 2894,
    revenue: 52300000,
    ltv: 95000,
    retention: 65,
    icon: Star,
    color: 'green'
  },
  {
    segment: 'Price Sensitive',
    count: 8364,
    revenue: 36800000,
    ltv: 28000,
    retention: 42,
    icon: Target,
    color: 'orange'
  }
]

const customerJourney = [
  { stage: 'Awareness', customers: 15847, conversion: 100 },
  { stage: 'Interest', customers: 8924, conversion: 56.3 },
  { stage: 'Consideration', customers: 4156, conversion: 26.2 },
  { stage: 'Purchase', customers: 3492, conversion: 22.0 },
  { stage: 'Loyalty', customers: 2847, conversion: 18.0 },
  { stage: 'Advocacy', customers: 1247, conversion: 7.9 }
]

const predictiveInsights = [
  {
    customer: 'ТурЭксперт ООО',
    segment: 'VIP',
    nextPurchase: '7-10 дней',
    probability: 89,
    recommendedProduct: 'Antalya Premium Package',
    potentialValue: 850000
  },
  {
    customer: 'СкайТрэвел',
    segment: 'Business',
    nextPurchase: '14-21 день',
    probability: 72,
    recommendedProduct: 'Istanbul Business Package',
    potentialValue: 420000
  },
  {
    customer: 'АвиаХолидей',
    segment: 'Leisure',
    nextPurchase: '30-45 дней',
    probability: 65,
    recommendedProduct: 'Family Tour Bodrum',
    potentialValue: 280000
  }
]

export function CustomerIntelligence() {
  const formatNumber = (num: number) => num.toLocaleString('ru-RU')
  const formatCurrency = (num: number) => `${formatNumber(num)} ₽`

  const getSegmentColor = (color: string) => {
    switch (color) {
      case 'gold': return 'from-yellow-100 to-yellow-200 dark:from-yellow-900/30 dark:to-yellow-800/30 border-yellow-200 dark:border-yellow-800'
      case 'blue': return 'from-blue-100 to-blue-200 dark:from-blue-900/30 dark:to-blue-800/30 border-blue-200 dark:border-blue-800'
      case 'green': return 'from-green-100 to-green-200 dark:from-green-900/30 dark:to-green-800/30 border-green-200 dark:border-green-800'
      case 'orange': return 'from-orange-100 to-orange-200 dark:from-orange-900/30 dark:to-orange-800/30 border-orange-200 dark:border-orange-800'
      default: return 'from-gray-100 to-gray-200 dark:from-gray-900/30 dark:to-gray-800/30 border-gray-200 dark:border-gray-800'
    }
  }

  const getIconColor = (color: string) => {
    switch (color) {
      case 'gold': return 'text-yellow-600 dark:text-yellow-400'
      case 'blue': return 'text-blue-600 dark:text-blue-400'
      case 'green': return 'text-green-600 dark:text-green-400'
      case 'orange': return 'text-orange-600 dark:text-orange-400'
      default: return 'text-gray-600 dark:text-gray-400'
    }
  }

  return (
    <div className="h-full p-6 space-y-8">
      {/* Header */}
      <div className="text-center space-y-4">
        <div className="w-20 h-20 mx-auto rounded-3xl bg-gradient-to-br from-indigo-100 to-indigo-200 dark:from-indigo-900/30 dark:to-indigo-800/30 flex items-center justify-center">
          <Brain className="w-8 h-8 text-indigo-600 dark:text-indigo-400" />
        </div>
        <div>
          <h2 className="text-2xl font-medium text-gray-900 dark:text-gray-100">
            Customer Intelligence
          </h2>
          <p className="text-gray-600 dark:text-gray-400 max-w-md mx-auto">
            AI-powered customer insights, segmentation, and predictive analytics
          </p>
        </div>
      </div>

      {/* Customer Segments */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {customerSegments.map((segment, index) => {
          const Icon = segment.icon
          return (
            <Card key={index} className={`p-6 bg-gradient-to-br ${getSegmentColor(segment.color)} border-2`}>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <Icon className={`w-6 h-6 ${getIconColor(segment.color)}`} />
                  <Badge className="bg-white/50 text-gray-700 dark:bg-gray-900/50 dark:text-gray-300">
                    {segment.retention}% retention
                  </Badge>
                </div>
                
                <div>
                  <div className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                    {formatNumber(segment.count)}
                  </div>
                  <div className="text-sm text-gray-700 dark:text-gray-300 mt-1">
                    {segment.segment}
                  </div>
                </div>
                
                <div className="space-y-1">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600 dark:text-gray-400">LTV</span>
                    <span className="font-medium text-gray-900 dark:text-gray-100">
                      {formatCurrency(segment.ltv)}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600 dark:text-gray-400">Revenue</span>
                    <span className="font-medium text-gray-900 dark:text-gray-100">
                      {formatCurrency(segment.revenue)}
                    </span>
                  </div>
                </div>
              </div>
            </Card>
          )
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Customer Journey */}
        <Card className="p-6 bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-800">
          <div className="space-y-6">
            <h3 className="text-lg font-medium text-gray-900 dark:text-gray-100">
              Customer Journey Funnel
            </h3>
            
            <div className="space-y-4">
              {customerJourney.map((stage, index) => (
                <div key={index} className="relative">
                  <div className="flex items-center justify-between p-3 rounded-lg bg-gray-50 dark:bg-gray-800">
                    <div className="flex items-center gap-3">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white text-sm font-medium ${
                        index === 0 ? 'bg-blue-500' :
                        index === 1 ? 'bg-indigo-500' :
                        index === 2 ? 'bg-purple-500' :
                        index === 3 ? 'bg-pink-500' :
                        index === 4 ? 'bg-orange-500' : 'bg-red-500'
                      }`}>
                        {index + 1}
                      </div>
                      <div>
                        <div className="font-medium text-gray-900 dark:text-gray-100">
                          {stage.stage}
                        </div>
                        <div className="text-sm text-gray-600 dark:text-gray-400">
                          {stage.conversion}% conversion
                        </div>
                      </div>
                    </div>
                    
                    <div className="text-right">
                      <div className="font-bold text-gray-900 dark:text-gray-100">
                        {formatNumber(stage.customers)}
                      </div>
                    </div>
                  </div>
                  
                  {index < customerJourney.length - 1 && (
                    <div className="flex justify-center py-1">
                      <div className="w-px h-3 bg-gray-300 dark:bg-gray-600"></div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </Card>

        {/* Predictive Insights */}
        <Card className="p-6 bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20 border-green-200 dark:border-green-800">
          <div className="space-y-6">
            <div className="flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-green-600 dark:text-green-400" />
              <h3 className="text-lg font-medium text-green-900 dark:text-green-100">
                Predictive Next Purchase
              </h3>
            </div>
            
            <div className="space-y-4">
              {predictiveInsights.map((insight, index) => (
                <div key={index} className="p-4 bg-white dark:bg-gray-900 rounded-lg border border-green-200 dark:border-green-800">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="font-medium text-gray-900 dark:text-gray-100">
                          {insight.customer}
                        </div>
                        <Badge className="mt-1 bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300">
                          {insight.segment}
                        </Badge>
                      </div>
                      <div className="text-right">
                        <div className="text-sm text-green-600 dark:text-green-400 font-medium">
                          {insight.probability}% probability
                        </div>
                        <div className="text-xs text-gray-600 dark:text-gray-400">
                          {insight.nextPurchase}
                        </div>
                      </div>
                    </div>
                    
                    <div className="space-y-2">
                      <div className="text-sm text-gray-600 dark:text-gray-400">
                        Recommended: {insight.recommendedProduct}
                      </div>
                      <div className="text-sm font-medium text-gray-900 dark:text-gray-100">
                        Potential Value: {formatCurrency(insight.potentialValue)}
                      </div>
                    </div>
                    
                    <div className="flex gap-2">
                      <Button size="sm" className="bg-green-600 hover:bg-green-700 text-white">
                        <Phone className="w-3 h-3 mr-1" />
                        Call
                      </Button>
                      <Button size="sm" variant="outline">
                        Send Offer
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Card>
      </div>

      {/* Placeholder Features */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card className="p-6 bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20 border-purple-200 dark:border-purple-800">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Calendar className="w-5 h-5 text-purple-600 dark:text-purple-400" />
              <h3 className="text-lg font-medium text-purple-900 dark:text-purple-100">
                Purchase History Timeline
              </h3>
            </div>
            <p className="text-purple-800 dark:text-purple-200">
              Detailed timeline of customer interactions and purchase patterns across all products.
            </p>
          </div>
        </Card>

        <Card className="p-6 bg-gradient-to-br from-cyan-50 to-cyan-100 dark:from-cyan-900/20 dark:to-cyan-800/20 border-cyan-200 dark:border-cyan-800">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Target className="w-5 h-5 text-cyan-600 dark:text-cyan-400" />
              <h3 className="text-lg font-medium text-cyan-900 dark:text-cyan-100">
                Lifetime Value Prediction
              </h3>
            </div>
            <p className="text-cyan-800 dark:text-cyan-200">
              ML-powered LTV predictions and customer value optimization recommendations.
            </p>
          </div>
        </Card>
      </div>
    </div>
  )
}