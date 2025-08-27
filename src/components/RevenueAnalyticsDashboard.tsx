'use client'

import React, { useState, useEffect } from 'react'
import { TrendingUp, DollarSign, Target, Brain, AlertCircle, Download, Zap, BarChart, PieChart, Activity } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card'
import { Badge } from './ui/badge'
import { Button } from './ui/button'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select'
import { Progress } from './ui/progress'
import { LineChart, Line, AreaChart, Area, BarChart as RechartsBarChart, Bar, PieChart as RechartsPieChart, Pie, Cell, ResponsiveContainer, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from 'recharts'
import { cn } from './ui/utils'

// Revenue data
const revenueData = [
  { month: 'Jan', actual: 4200000, predicted: 4150000, target: 4000000, efficiency: 87 },
  { month: 'Feb', actual: 4800000, predicted: 4750000, target: 4500000, efficiency: 92 },
  { month: 'Mar', actual: 5200000, predicted: 5180000, target: 5000000, efficiency: 94 },
  { month: 'Apr', actual: 4900000, predicted: 4920000, target: 4800000, efficiency: 89 },
  { month: 'May', actual: 5800000, predicted: 5750000, target: 5500000, efficiency: 96 },
  { month: 'Jun', actual: 6200000, predicted: 6180000, target: 6000000, efficiency: 98 },
]

const revenueBreakdown = [
  { segment: 'Business', value: 3200000, percentage: 52, growth: 12.5, color: '#0073FF' },
  { segment: 'Economy', value: 2400000, percentage: 39, growth: 8.2, color: '#BFF205' },
  { segment: 'Premium', value: 600000, percentage: 9, growth: 15.7, color: '#FF6B6B' },
]

const routeRevenue = [
  { route: 'MOW-AER', revenue: 1850000, margin: 34, passengers: 2840, yield: 651, trend: 'up' },
  { route: 'LED-AAQ', revenue: 1620000, margin: 29, passengers: 2560, yield: 633, trend: 'up' },
  { route: 'SVX-AER', revenue: 1340000, margin: 28, passengers: 2180, yield: 615, trend: 'stable' },
  { route: 'KZN-SIP', revenue: 890000, margin: 22, passengers: 1680, yield: 530, trend: 'down' },
  { route: 'NSK-AAQ', revenue: 720000, margin: 18, passengers: 1420, yield: 507, trend: 'down' },
]

const mlPredictions = [
  { metric: 'Next Week Revenue', current: 1450000, predicted: 1580000, confidence: 87, status: 'positive' },
  { metric: 'Optimal Pricing', current: 12500, predicted: 13200, confidence: 92, status: 'positive' },
  { metric: 'Demand Forecast', current: 1240, predicted: 1380, confidence: 79, status: 'positive' },
  { metric: 'Fuel Cost Impact', current: 280000, predicted: 310000, confidence: 84, status: 'negative' },
]

const priceOptimization = [
  { route: 'MOW-AER', current: 15500, optimal: 16800, potential: 125000, impact: '+8.4%' },
  { route: 'LED-AAQ', current: 14200, optimal: 15100, potential: 98000, impact: '+6.3%' },
  { route: 'SVX-AER', current: 13800, optimal: 14500, potential: 76000, impact: '+5.1%' },
  { route: 'KZN-SIP', current: 11200, optimal: 10800, potential: -45000, impact: '-3.6%' },
]

export function RevenueAnalyticsDashboard() {
  const [selectedMetric, setSelectedMetric] = useState('revenue')
  const [animatedValues, setAnimatedValues] = useState({})
  const [isMLProcessing, setIsMLProcessing] = useState(false)
  const [parallaxOffset, setParallaxOffset] = useState(0)

  // Animated counter
  const animateValue = (target: number, key: string, format: 'currency' | 'number' | 'percentage' = 'number') => {
    let start = 0
    const duration = 2000
    const increment = target / (duration / 16)
    
    const timer = setInterval(() => {
      start += increment
      if (start >= target) {
        start = target
        clearInterval(timer)
      }
      
      let formattedValue = Math.floor(start)
      if (format === 'currency') {
        formattedValue = `$${Math.floor(start).toLocaleString()}`
      } else if (format === 'percentage') {
        formattedValue = `${Math.floor(start)}%`
      }
      
      setAnimatedValues(prev => ({ ...prev, [key]: formattedValue }))
    }, 16)
  }

  // ML Processing simulation
  const triggerMLProcessing = () => {
    setIsMLProcessing(true)
    setTimeout(() => setIsMLProcessing(false), 3000)
  }

  // Parallax effect
  useEffect(() => {
    const handleScroll = () => {
      setParallaxOffset(window.scrollY * 0.3)
    }
    
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Initialize animations
  useEffect(() => {
    animateValue(31200000, 'totalRevenue', 'currency')
    animateValue(94, 'efficiency', 'percentage')
    animateValue(12840, 'avgYield', 'currency')
    animateValue(87, 'mlAccuracy', 'percentage')
    triggerMLProcessing()
  }, [])

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(value)
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'positive': return <TrendingUp className="w-4 h-4 text-lime-500 dark:text-lime-400" />
      case 'negative': return <AlertCircle className="w-4 h-4 text-red-500 dark:text-red-400" />
      default: return <Target className="w-4 h-4 text-blue-500 dark:text-blue-400" />
    }
  }

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case 'up': return <TrendingUp className="w-4 h-4 text-lime-500 dark:text-lime-400" />
      case 'down': return <TrendingUp className="w-4 h-4 text-red-500 dark:text-red-400 rotate-180" />
      default: return <Activity className="w-4 h-4 text-gray-500 dark:text-gray-400" />
    }
  }

  return (
    <div className="liquid-bg min-h-screen">
      {/* Floating Navigation */}
      <div className="liquid-nav px-6 py-3 mx-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-8 h-8 rounded-full bg-gradient-to-r from-lime-400 to-blue-500 flex items-center justify-center">
              <BarChart className="w-4 h-4 text-black" />
            </div>
            <span className="liquid-text-primary font-semibold">Revenue Analytics</span>
          </div>
          
          <div className="flex items-center gap-3">
            <Button 
              className="liquid-btn-primary"
              onClick={triggerMLProcessing}
              disabled={isMLProcessing}
            >
              {isMLProcessing ? (
                <div className="w-4 h-4 border-2 border-black border-t-transparent rounded-full animate-spin" />
              ) : (
                <Brain className="w-4 h-4" />
              )}
              {isMLProcessing ? 'Processing...' : 'Run ML Analysis'}
            </Button>
            
            <div className="w-10 h-10 rounded-full liquid-glass-light flex items-center justify-center liquid-magnetic">
              <div className="w-6 h-6 rounded-full bg-gradient-to-br from-lime-400 via-blue-500 to-purple-500"></div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="liquid-parallax pt-24 px-6 pb-12 space-y-8">
        
        {/* Header */}
        <div 
          className="liquid-parallax-layer text-center space-y-4"
          style={{ transform: `translateY(${parallaxOffset}px)` }}
        >
          <h1 className="text-4xl font-bold liquid-text-primary">Revenue Analytics</h1>
          <p className="liquid-text-secondary text-lg">AI-powered revenue optimization and predictive insights</p>
        </div>

        {/* KPI Cards with ML Indicators */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="liquid-kpi p-6 liquid-magnetic liquid-success">
            <div className="flex items-center justify-between mb-2">
              <span className="liquid-text-secondary text-sm">Total Revenue</span>
              <DollarSign className="w-5 h-5 liquid-text-lime" />
            </div>
            <div className="text-3xl font-bold liquid-text-primary">
              {animatedValues.totalRevenue || '$0'}
            </div>
            <div className="text-sm liquid-text-lime mt-1">+12.8% YoY growth</div>
            {isMLProcessing && (
              <div className="absolute inset-0 bg-lime-500/10 rounded-2xl animate-pulse"></div>
            )}
          </div>

          <div className="liquid-kpi p-6 liquid-magnetic">
            <div className="flex items-center justify-between mb-2">
              <span className="liquid-text-secondary text-sm">ML Accuracy</span>
              <Brain className="w-5 h-5 liquid-text-blue" />
            </div>
            <div className="text-3xl font-bold liquid-text-primary">
              {animatedValues.mlAccuracy || '0%'}
            </div>
            <div className="text-sm liquid-text-blue mt-1">Prediction model</div>
          </div>

          <div className="liquid-kpi p-6 liquid-magnetic">
            <div className="flex items-center justify-between mb-2">
              <span className="liquid-text-secondary text-sm">Avg Yield</span>
              <Target className="w-5 h-5 liquid-text-lime" />
            </div>
            <div className="text-3xl font-bold liquid-text-primary">
              {animatedValues.avgYield || '$0'}
            </div>
            <div className="text-sm liquid-text-lime mt-1">Per passenger</div>
          </div>

          <div className="liquid-kpi p-6 liquid-magnetic">
            <div className="flex items-center justify-between mb-2">
              <span className="liquid-text-secondary text-sm">Efficiency</span>
              <Zap className="w-5 h-5 liquid-text-blue" />
            </div>
            <div className="text-3xl font-bold liquid-text-primary">
              {animatedValues.efficiency || '0%'}
            </div>
            <div className="text-sm liquid-text-blue mt-1">Revenue optimization</div>
          </div>
        </div>

        {/* Main Analytics Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Revenue Chart with ML Predictions */}
          <div className="lg:col-span-2">
            <div className="liquid-glass p-8 liquid-magnetic">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="text-xl font-semibold liquid-text-primary">Revenue Performance</h3>
                  <p className="liquid-text-secondary">Actual vs Predicted vs Target</p>
                </div>
                <Select value={selectedMetric} onValueChange={setSelectedMetric}>
                  <SelectTrigger className="liquid-btn w-40">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="liquid-dropdown">
                    <SelectItem value="revenue">Revenue</SelectItem>
                    <SelectItem value="efficiency">Efficiency</SelectItem>
                    <SelectItem value="yield">Yield</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <ResponsiveContainer width="100%" height={400}>
                <AreaChart data={revenueData}>
                  <defs>
                    <linearGradient id="actualGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#BFF205" stopOpacity={0.8}/>
                      <stop offset="100%" stopColor="#BFF205" stopOpacity={0.1}/>
                    </linearGradient>
                    <linearGradient id="predictedGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#0073FF" stopOpacity={0.6}/>
                      <stop offset="100%" stopColor="#0073FF" stopOpacity={0.1}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="currentColor" opacity={0.1} />
                  <XAxis dataKey="month" stroke="currentColor" className="liquid-text-secondary" />
                  <YAxis stroke="currentColor" className="liquid-text-secondary" tickFormatter={(value) => `$${value/1000000}M`} />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: 'rgba(255,255,255,0.95)', 
                      border: '1px solid rgba(0,0,0,0.1)',
                      borderRadius: '12px',
                      backdropFilter: 'blur(40px)',
                      color: '#1D1D1F'
                    }}
                    formatter={(value: number) => [formatCurrency(value), '']}
                    labelStyle={{ color: '#1D1D1F' }}
                    className="dark:!bg-black/90 dark:!border-white/10 dark:!text-white"
                  />
                  <Legend />
                  <Area 
                    type="monotone" 
                    dataKey="actual" 
                    stroke="#BFF205" 
                    fill="url(#actualGradient)"
                    strokeWidth={3}
                    name="Actual Revenue"
                  />
                  <Area 
                    type="monotone" 
                    dataKey="predicted" 
                    stroke="#0073FF" 
                    fill="url(#predictedGradient)"
                    strokeWidth={2}
                    strokeDasharray="5 5"
                    name="ML Prediction"
                  />
                  <Line 
                    type="monotone" 
                    dataKey="target" 
                    stroke="currentColor" 
                    strokeWidth={2}
                    strokeDasharray="10 5"
                    dot={false}
                    name="Target"
                    className="liquid-text-primary"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* ML Predictions Panel */}
          <div className="space-y-6">
            <div className="liquid-glass-strong p-6 liquid-magnetic">
              <div className="flex items-center gap-2 mb-4">
                <Brain className="w-5 h-5 liquid-text-lime" />
                <h3 className="text-lg font-semibold liquid-text-primary">ML Insights</h3>
                {isMLProcessing && (
                  <div className="w-2 h-2 bg-lime-400 rounded-full animate-pulse"></div>
                )}
              </div>
              
              <div className="space-y-4">
                {mlPredictions.map((prediction, index) => (
                  <div key={index} className="liquid-glass-light p-4 rounded-xl spring-smooth">
                    <div className="flex items-center justify-between mb-2">
                      <span className="liquid-text-primary text-sm font-medium">{prediction.metric}</span>
                      {getStatusIcon(prediction.status)}
                    </div>
                    
                    <div className="grid grid-cols-2 gap-2 text-xs">
                      <div>
                        <span className="liquid-text-secondary">Current:</span>
                        <div className="liquid-text-primary font-semibold">
                          {prediction.metric.includes('Revenue') || prediction.metric.includes('Cost') ? 
                            formatCurrency(prediction.current) : 
                            prediction.current.toLocaleString()
                          }
                        </div>
                      </div>
                      <div>
                        <span className="liquid-text-secondary">Predicted:</span>
                        <div className="liquid-text-lime font-semibold">
                          {prediction.metric.includes('Revenue') || prediction.metric.includes('Cost') ? 
                            formatCurrency(prediction.predicted) : 
                            prediction.predicted.toLocaleString()
                          }
                        </div>
                      </div>
                    </div>
                    
                    <div className="mt-3">
                      <div className="flex justify-between text-xs mb-1">
                        <span className="liquid-text-secondary">Confidence</span>
                        <span className="liquid-text-blue">{prediction.confidence}%</span>
                      </div>
                      <Progress value={prediction.confidence} className="h-1" />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Actions */}
            <div className="liquid-glass p-6 liquid-magnetic">
              <h3 className="text-lg font-semibold liquid-text-primary mb-4">Quick Actions</h3>
              <div className="space-y-3">
                <Button className="w-full liquid-btn-primary spring-bounce justify-start">
                  <Download className="w-4 h-4 mr-2" />
                  Export ML Report
                </Button>
                <Button className="w-full liquid-btn spring-bounce justify-start">
                  <Target className="w-4 h-4 mr-2" />
                  Optimize Pricing
                </Button>
                <Button className="w-full liquid-btn spring-bounce justify-start">
                  <AlertCircle className="w-4 h-4 mr-2" />
                  Alert Settings
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Revenue Breakdown */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          
          {/* Segment Performance */}
          <div className="liquid-glass p-8 liquid-magnetic">
            <h3 className="text-xl font-semibold liquid-text-primary mb-6">Revenue by Segment</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <ResponsiveContainer width="100%" height={250}>
                <RechartsPieChart>
                  <Pie
                    data={revenueBreakdown}
                    cx="50%"
                    cy="50%"
                    outerRadius={80}
                    dataKey="value"
                    label={({ percentage }) => `${percentage}%`}
                  >
                    {revenueBreakdown.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: 'rgba(255,255,255,0.95)', 
                      border: '1px solid rgba(0,0,0,0.1)',
                      borderRadius: '12px',
                      color: '#1D1D1F'
                    }}
                    formatter={(value: number) => [formatCurrency(value), '']}
                    className="dark:!bg-black/90 dark:!border-white/10 dark:!text-white"
                  />
                </RechartsPieChart>
              </ResponsiveContainer>
              
              <div className="space-y-4">
                {revenueBreakdown.map((segment, index) => (
                  <div key={index} className="liquid-glass-light p-4 rounded-xl">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <div 
                          className="w-3 h-3 rounded-full" 
                          style={{ backgroundColor: segment.color }}
                        />
                        <span className="liquid-text-primary font-medium">{segment.segment}</span>
                      </div>
                      <span className="liquid-text-lime font-semibold">+{segment.growth}%</span>
                    </div>
                    <div className="liquid-text-secondary text-sm">
                      {formatCurrency(segment.value)}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Price Optimization */}
          <div className="liquid-glass p-8 liquid-magnetic">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-xl font-semibold liquid-text-primary">Price Optimization</h3>
                <p className="liquid-text-secondary">AI-recommended pricing adjustments</p>
              </div>
              <Badge className="liquid-btn-primary">AI Powered</Badge>
            </div>
            
            <div className="space-y-4">
              {priceOptimization.map((route, index) => (
                <div key={index} className="liquid-glass-light p-4 rounded-xl liquid-magnetic spring-smooth">
                  <div className="flex items-center justify-between mb-3">
                    <span className="liquid-text-primary font-semibold">{route.route}</span>
                    <Badge className={cn(
                      "border",
                      route.impact.includes('+') ? 
                        "bg-lime-500/20 text-lime-600 border-lime-500/30 dark:text-lime-400" :
                        "bg-red-500/20 text-red-600 border-red-500/30 dark:text-red-400"
                    )}>
                      {route.impact}
                    </Badge>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="liquid-text-secondary">Current:</span>
                      <div className="liquid-text-primary font-semibold">{formatCurrency(route.current)}</div>
                    </div>
                    <div>
                      <span className="liquid-text-secondary">Optimal:</span>
                      <div className="liquid-text-lime font-semibold">{formatCurrency(route.optimal)}</div>
                    </div>
                  </div>
                  
                  <div className="mt-3 pt-3 border-t border-black/10 dark:border-white/10">
                    <span className="liquid-text-secondary text-xs">Potential Impact: </span>
                    <span className={cn(
                      "font-semibold text-xs",
                      route.potential > 0 ? "liquid-text-lime" : "text-red-500 dark:text-red-400"
                    )}>
                      {route.potential > 0 ? '+' : ''}{formatCurrency(route.potential)}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Route Revenue Table */}
        <div className="liquid-glass p-8 liquid-magnetic">
          <h3 className="text-xl font-semibold liquid-text-primary mb-6">Route Performance</h3>
          
          <div className="liquid-glass-light rounded-xl overflow-hidden">
            <div className="grid grid-cols-6 gap-4 p-4 border-b border-black/10 dark:border-white/10 liquid-text-secondary text-sm font-medium">
              <span>Route</span>
              <span>Revenue</span>
              <span>Margin</span>
              <span>Passengers</span>
              <span>Yield</span>
              <span>Trend</span>
            </div>
            
            {routeRevenue.map((route, index) => (
              <div key={index} className="grid grid-cols-6 gap-4 p-4 border-b border-black/5 dark:border-white/5 last:border-0 liquid-magnetic spring-smooth hover:bg-black/5 dark:hover:bg-white/5">
                <span className="liquid-text-primary font-semibold">{route.route}</span>
                <span className="liquid-text-primary">{formatCurrency(route.revenue)}</span>
                <span className="liquid-text-lime">{route.margin}%</span>
                <span className="liquid-text-secondary">{route.passengers.toLocaleString()}</span>
                <span className="liquid-text-blue">{formatCurrency(route.yield)}</span>
                <div className="flex items-center">
                  {getTrendIcon(route.trend)}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}