'use client'

import React from 'react'
import { Card } from '../ui/card'
import { Badge } from '../ui/badge'
import { Button } from '../ui/button'
import { TrendingUp, Users, Zap, Target, Calendar, MapPin, Building2, Plane } from 'lucide-react'
import { cn } from '../ui/utils'

// Cross-product correlations
const correlations = [
  {
    product1: 'Charter Flight',
    product2: 'Hotel Booking',
    correlation: 89,
    insight: 'Clients who book charter flights are 89% likely to book hotels at destination',
    revenue: 45800000,
    icon1: Plane,
    icon2: Building2,
    color: 'blue'
  },
  {
    product1: 'Hotel Stay',
    product2: 'Tour Package',
    correlation: 73,
    insight: 'Hotel guests often upgrade to full tour packages within 48 hours',
    revenue: 28400000,
    icon1: Building2,
    icon2: MapPin,
    color: 'green'
  },
  {
    product1: 'Tour Package',
    product2: 'Return Flight',
    correlation: 67,
    insight: 'Tour package buyers need return flights with 67% probability',
    revenue: 18900000,
    icon1: MapPin,
    icon2: Plane,
    color: 'purple'
  }
]

// Bundle opportunities
const bundleOpportunities = [
  {
    bundle: 'Antalya Complete',
    components: ['Charter Flight', '5* Hotel', 'Transfer', 'Excursions'],
    potential: 89,
    avgValue: 245000,
    currentSales: 234,
    projectedGrowth: 45
  },
  {
    bundle: 'Istanbul Business',
    components: ['Regular Flight', 'Business Hotel', 'City Tour', 'Airport Transfer'],
    potential: 76,
    avgValue: 156000,
    currentSales: 178,
    projectedGrowth: 32
  },
  {
    bundle: 'Sochi Wellness',
    components: ['Charter Flight', 'Spa Resort', 'Wellness Program', 'Meals'],
    potential: 84,
    avgValue: 198000,
    currentSales: 145,
    projectedGrowth: 56
  }
]

// Seasonal patterns
const seasonalPatterns = [
  {
    season: 'Winter Peak',
    period: 'Dec - Feb',
    insight: 'Charter flights to warm destinations spike, hotel bookings follow with 2-week delay',
    growth: '+67%',
    products: ['Charter Flights', 'Beach Hotels', 'Tour Packages']
  },
  {
    season: 'Spring Break',
    period: 'Mar - Apr',
    insight: 'Tour packages lead, followed by hotel upgrades and additional excursions',
    growth: '+43%',
    products: ['Tour Packages', 'Hotels', 'Excursions']
  },
  {
    season: 'Summer High',
    period: 'Jun - Aug',
    insight: 'All products peak, strong correlation between family packages and group bookings',
    growth: '+89%',
    products: ['All Products', 'Family Packages', 'Group Bookings']
  }
]

// Customer journey insights
const journeyInsights = [
  {
    customer: 'First-time Bookers',
    pattern: 'Flight → Hotel → Tour',
    timeline: '3-7 days',
    conversionRate: 34,
    avgValue: 125000,
    recommendation: 'Send hotel offers within 24h of flight booking'
  },
  {
    customer: 'Repeat Customers',
    pattern: 'Package → Upgrades → Extensions',
    timeline: '1-3 days',
    conversionRate: 67,
    avgValue: 298000,
    recommendation: 'Proactive upgrade offers during booking process'
  },
  {
    customer: 'Business Travelers',
    pattern: 'Flight → Hotel → Return booking',
    timeline: '2-5 days',
    conversionRate: 78,
    avgValue: 89000,
    recommendation: 'Bundle business packages with loyalty perks'
  }
]

export function CrossProductInsights() {
  const formatNumber = (num: number) => num.toLocaleString('ru-RU')
  const formatCurrency = (num: number) => `${formatNumber(num)} ₽`

  return (
    <div className="h-full p-6 space-y-8">
      {/* Header */}
      <div className="text-center space-y-2">
        <h2 className="text-2xl font-medium text-gray-900 dark:text-gray-100">
          Cross-Product Intelligence
        </h2>
        <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
          AI-powered insights revealing hidden connections between products and untapped revenue opportunities
        </p>
      </div>

      {/* Product Correlations */}
      <Card className="p-6 bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-800">
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-medium text-gray-900 dark:text-gray-100">
              Product Correlation Matrix
            </h3>
            <Badge className="bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300">
              Machine Learning
            </Badge>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {correlations.map((corr, index) => {
              const Icon1 = corr.icon1
              const Icon2 = corr.icon2
              return (
                <div key={index} className="relative p-6 rounded-lg bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-800 dark:to-gray-900 border border-gray-200 dark:border-gray-700">
                  <div className="space-y-4">
                    <div className="flex items-center justify-center gap-3">
                      <div className={cn(
                        "w-10 h-10 rounded-lg flex items-center justify-center",
                        corr.color === 'blue' && "bg-blue-100 dark:bg-blue-900/30",
                        corr.color === 'green' && "bg-green-100 dark:bg-green-900/30",
                        corr.color === 'purple' && "bg-purple-100 dark:bg-purple-900/30"
                      )}>
                        <Icon1 className={cn(
                          "w-5 h-5",
                          corr.color === 'blue' && "text-blue-600 dark:text-blue-400",
                          corr.color === 'green' && "text-green-600 dark:text-green-400",
                          corr.color === 'purple' && "text-purple-600 dark:text-purple-400"
                        )} />
                      </div>
                      <div className="text-gray-400">→</div>
                      <div className={cn(
                        "w-10 h-10 rounded-lg flex items-center justify-center",
                        corr.color === 'blue' && "bg-blue-100 dark:bg-blue-900/30",
                        corr.color === 'green' && "bg-green-100 dark:bg-green-900/30",
                        corr.color === 'purple' && "bg-purple-100 dark:bg-purple-900/30"
                      )}>
                        <Icon2 className={cn(
                          "w-5 h-5",
                          corr.color === 'blue' && "text-blue-600 dark:text-blue-400",
                          corr.color === 'green' && "text-green-600 dark:text-green-400",
                          corr.color === 'purple' && "text-purple-600 dark:text-purple-400"
                        )} />
                      </div>
                    </div>
                    
                    <div className="text-center space-y-2">
                      <div className="text-3xl font-bold text-gray-900 dark:text-gray-100">
                        {corr.correlation}%
                      </div>
                      <div className="text-sm text-gray-600 dark:text-gray-400">
                        Correlation Score
                      </div>
                    </div>
                    
                    <div className="space-y-2">
                      <p className="text-sm text-gray-700 dark:text-gray-300">
                        {corr.insight}
                      </p>
                      <div className="text-sm font-medium text-green-600 dark:text-green-400">
                        Revenue: {formatCurrency(corr.revenue)}
                      </div>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </Card>

      {/* Bundle Opportunities */}
      <Card className="p-6 bg-gradient-to-r from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20 border-green-200 dark:border-green-800">
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-medium text-green-900 dark:text-green-100">
              High-Value Bundle Opportunities
            </h3>
            <Badge className="bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300">
              Revenue Optimization
            </Badge>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {bundleOpportunities.map((bundle, index) => (
              <div key={index} className="p-6 bg-white dark:bg-gray-900 rounded-lg border border-green-200 dark:border-green-800">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h4 className="font-medium text-gray-900 dark:text-gray-100">
                      {bundle.bundle}
                    </h4>
                    <Badge className="bg-orange-100 text-orange-700 dark:bg-orange-900 dark:text-orange-300">
                      {bundle.potential}% potential
                    </Badge>
                  </div>
                  
                  <div className="space-y-2">
                    {bundle.components.map((component, idx) => (
                      <div key={idx} className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                        <div className="w-1 h-1 rounded-full bg-green-500"></div>
                        {component}
                      </div>
                    ))}
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4 pt-2 border-t border-gray-200 dark:border-gray-700">
                    <div>
                      <div className="text-lg font-bold text-gray-900 dark:text-gray-100">
                        {formatCurrency(bundle.avgValue)}
                      </div>
                      <div className="text-xs text-gray-600 dark:text-gray-400">Avg Value</div>
                    </div>
                    <div>
                      <div className="text-lg font-bold text-green-600 dark:text-green-400">
                        +{bundle.projectedGrowth}%
                      </div>
                      <div className="text-xs text-gray-600 dark:text-gray-400">Growth</div>
                    </div>
                  </div>
                  
                  <Button size="sm" className="w-full bg-green-600 hover:bg-green-700 text-white">
                    Create Bundle Campaign
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Card>

      {/* Seasonal Patterns */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card className="p-6 bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-800">
          <div className="space-y-6">
            <div className="flex items-center gap-2">
              <Calendar className="w-5 h-5 text-blue-600 dark:text-blue-400" />
              <h3 className="text-lg font-medium text-gray-900 dark:text-gray-100">
                Seasonal Cross-Sell Patterns
              </h3>
            </div>
            
            <div className="space-y-4">
              {seasonalPatterns.map((pattern, index) => (
                <div key={index} className="p-4 rounded-lg bg-gray-50 dark:bg-gray-800">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="font-medium text-gray-900 dark:text-gray-100">
                        {pattern.season}
                      </div>
                      <Badge className="bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300">
                        {pattern.growth}
                      </Badge>
                    </div>
                    
                    <div className="text-sm text-gray-600 dark:text-gray-400">
                      {pattern.period}
                    </div>
                    
                    <p className="text-sm text-gray-700 dark:text-gray-300">
                      {pattern.insight}
                    </p>
                    
                    <div className="flex flex-wrap gap-1">
                      {pattern.products.map((product, idx) => (
                        <Badge key={idx} variant="outline" className="text-xs">
                          {product}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Card>

        {/* Customer Journey Insights */}
        <Card className="p-6 bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-800">
          <div className="space-y-6">
            <div className="flex items-center gap-2">
              <Users className="w-5 h-5 text-purple-600 dark:text-purple-400" />
              <h3 className="text-lg font-medium text-gray-900 dark:text-gray-100">
                Customer Journey Analysis
              </h3>
            </div>
            
            <div className="space-y-4">
              {journeyInsights.map((insight, index) => (
                <div key={index} className="p-4 rounded-lg bg-gray-50 dark:bg-gray-800">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="font-medium text-gray-900 dark:text-gray-100">
                        {insight.customer}
                      </div>
                      <div className="text-sm text-purple-600 dark:text-purple-400 font-medium">
                        {insight.conversionRate}% conversion
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <div className="text-gray-600 dark:text-gray-400">Pattern</div>
                        <div className="font-medium text-gray-900 dark:text-gray-100">
                          {insight.pattern}
                        </div>
                      </div>
                      <div>
                        <div className="text-gray-600 dark:text-gray-400">Timeline</div>
                        <div className="font-medium text-gray-900 dark:text-gray-100">
                          {insight.timeline}
                        </div>
                      </div>
                    </div>
                    
                    <div className="p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                      <div className="text-sm text-blue-800 dark:text-blue-200">
                        💡 {insight.recommendation}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Card>
      </div>
    </div>
  )
}