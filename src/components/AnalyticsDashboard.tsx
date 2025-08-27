'use client'

import React, { useState, useEffect } from 'react'
import { BarChart3, DollarSign, Plane, TrendingUp, TrendingDown, Users, Zap, Target, Calendar, Download, Filter, Maximize2, Activity, Award, Clock } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card'
import { Badge } from './ui/badge'
import { Button } from './ui/button'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select'
import { Progress } from './ui/progress'
import { LineChart, Line, AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell, ResponsiveContainer, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from 'recharts'
import { cn } from './ui/utils'
import { FinanceDashboard } from './FinanceDashboard'
import { FlightsDashboard } from './FlightsDashboard'
import { useIsMobile } from './ui/use-mobile'

// Общие данные аналитики
const overallKPIs = [
  { title: 'Total Revenue', value: '₽47.2M', change: '+12.8%', trend: 'up', icon: DollarSign },
  { title: 'Flight Efficiency', value: '94.2%', change: '+3.1%', trend: 'up', icon: Plane },
  { title: 'Passenger Volume', value: '12,847', change: '+8.5%', trend: 'up', icon: Users },
  { title: 'Profit Margin', value: '28.4%', change: '+2.3%', trend: 'up', icon: Target },
]

// Сводные данные по месяцам
const summaryData = [
  { month: 'Янв', revenue: 7800000, flights: 156, passengers: 18500, efficiency: 87 },
  { month: 'Фев', revenue: 8200000, flights: 168, passengers: 19200, efficiency: 91 },
  { month: 'Мар', revenue: 8900000, flights: 178, passengers: 20100, efficiency: 93 },
  { month: 'Апр', revenue: 8400000, flights: 165, passengers: 18800, efficiency: 89 },
  { month: 'Май', revenue: 9600000, flights: 192, passengers: 21500, efficiency: 95 },
  { month: 'Июн', revenue: 10300000, flights: 205, passengers: 22800, efficiency: 97 },
]

// Распределение по бизнес-сегментам
const businessSegments = [
  { segment: 'Чартерные рейсы', value: 28500000, percentage: 60, color: '#0073FF' },
  { segment: 'Регулярные рейсы', value: 14200000, percentage: 30, color: '#BFF205' },
  { segment: 'Карго перевозки', value: 4750000, percentage: 10, color: '#8B5CF6' },
]

// Топ маршруты
const topRoutes = [
  { route: 'MOW-AER', revenue: 4200000, flights: 42, occupancy: 94, status: 'excellent' },
  { route: 'LED-AAQ', revenue: 3800000, flights: 38, occupancy: 89, status: 'good' },
  { route: 'SVX-AER', revenue: 3200000, flights: 32, occupancy: 86, status: 'good' },
  { route: 'KZN-SIP', revenue: 2900000, flights: 29, occupancy: 82, status: 'average' },
  { route: 'NSK-AAQ', revenue: 2400000, flights: 24, occupancy: 78, status: 'average' },
]

// Performance trends
const performanceData = [
  { period: 'Q1 2024', revenue: 25.1, profit: 7.2, efficiency: 89 },
  { period: 'Q2 2024', revenue: 28.3, profit: 8.1, efficiency: 92 },
  { period: 'Q3 2024', revenue: 31.8, profit: 9.4, efficiency: 94 },
  { period: 'Q4 2024', revenue: 35.2, profit: 10.8, efficiency: 96 },
]

const navigationTabs = [
  { 
    id: 'overview', 
    label: 'Общий обзор', 
    shortLabel: 'Обзор', 
    icon: Activity,
    title: 'Общий обзор',
    description: 'Сводные показатели компании'
  },
  { 
    id: 'finance', 
    label: 'Финансовая аналитика', 
    shortLabel: 'Финансы', 
    icon: DollarSign,
    title: 'Финансовая аналитика',
    description: 'Детальная финансовая отчетность'
  },
  { 
    id: 'flights', 
    label: 'Авиационная аналитика', 
    shortLabel: 'Рейсы', 
    icon: Plane,
    title: 'Авиационная аналитика',
    description: 'Управление рейсами и логистика'
  },
]

export function AnalyticsDashboard() {
  const isMobile = useIsMobile()
  const [selectedPeriod, setSelectedPeriod] = useState('quarter')
  const [animatedKPIs, setAnimatedKPIs] = useState({})
  const [activeTab, setActiveTab] = useState('overview')

  // Получить данные активного таба
  const activeTabData = navigationTabs.find(tab => tab.id === activeTab)

  // Анимация чисел
  const animateKPI = (target: string, key: string) => {
    if (target.includes('₽')) {
      const numValue = parseFloat(target.replace('₽', '').replace('M', ''))
      let start = 0
      const duration = 2000
      const increment = numValue / (duration / 16)
      
      const timer = setInterval(() => {
        start += increment
        if (start >= numValue) {
          start = numValue
          clearInterval(timer)
        }
        setAnimatedKPIs(prev => ({ ...prev, [key]: `₽${start.toFixed(1)}M` }))
      }, 16)
    } else if (target.includes('%')) {
      const numValue = parseFloat(target.replace('%', ''))
      let start = 0
      const duration = 1500
      const increment = numValue / (duration / 16)
      
      const timer = setInterval(() => {
        start += increment
        if (start >= numValue) {
          start = numValue
          clearInterval(timer)
        }
        setAnimatedKPIs(prev => ({ ...prev, [key]: `${Math.floor(start)}%` }))
      }, 16)
    } else {
      const numValue = parseInt(target.replace(',', ''))
      let start = 0
      const duration = 1800
      const increment = numValue / (duration / 16)
      
      const timer = setInterval(() => {
        start += increment
        if (start >= numValue) {
          start = numValue
          clearInterval(timer)
        }
        setAnimatedKPIs(prev => ({ ...prev, [key]: Math.floor(start).toLocaleString() }))
      }, 16)
    }
  }

  useEffect(() => {
    overallKPIs.forEach((kpi, index) => {
      setTimeout(() => animateKPI(kpi.value, `kpi-${index}`), index * 200)
    })
  }, [])

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'excellent': return 'text-green-500'
      case 'good': return 'text-blue-500'
      case 'average': return 'text-yellow-500'
      default: return 'text-gray-500'
    }
  }

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('ru-RU', {
      style: 'currency',
      currency: 'RUB',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(value)
  }

  return (
    <div className="h-full overflow-y-auto glass-scroll liquid-bg">
      {/* Clean Navigation */}
      <div className={cn("border-b border-white/10", isMobile ? "p-4 pb-3" : "p-6 pb-4")}>
        {/* Compact Mobile Navigation */}
        {isMobile ? (
          <div className="liquid-nav-container p-1 rounded-xl overflow-x-auto">
            <div className="flex gap-1">
              {navigationTabs.map((tab) => {
                const Icon = tab.icon
                const isActive = activeTab === tab.id
                
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={cn(
                      "flex items-center gap-2 px-4 py-2 text-sm font-medium transition-all duration-200 whitespace-nowrap flex-shrink-0",
                      isActive 
                        ? "liquid-nav-pill-active" 
                        : "liquid-nav-pill"
                    )}
                  >
                    <Icon className="w-4 h-4" />
                    {tab.shortLabel}
                  </button>
                )
              })}
            </div>
          </div>
        ) : (
          /* Desktop Navigation */
          <div className="liquid-nav-container p-1 rounded-2xl">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-1">
              {navigationTabs.map((tab) => {
                const Icon = tab.icon
                const isActive = activeTab === tab.id
                
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={cn(
                      "p-3 transition-all duration-200 text-left",
                      isActive 
                        ? "liquid-nav-pill-active" 
                        : "liquid-nav-pill"
                    )}
                  >
                    <div className="flex items-center gap-2">
                      <Icon className="w-4 h-4" />
                      <span className="text-sm font-medium">
                        {tab.shortLabel}
                      </span>
                    </div>
                  </button>
                )
              })}
            </div>
          </div>
        )}
      </div>

      {/* Active Tab Header & Content */}
      <div className={cn(isMobile ? "p-4" : "p-6")}>
        {/* Tab Specific Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className={cn("rounded-2xl ai-icon-primary flex items-center justify-center", isMobile ? "w-10 h-10" : "w-12 h-12")}>
              {activeTabData && <activeTabData.icon className={cn("text-blue-600 dark:text-blue-400", isMobile ? "w-5 h-5" : "w-6 h-6")} />}
            </div>
            <div>
              <h1 className={isMobile ? "text-lg" : "text-2xl"}>{activeTabData?.title}</h1>
              {!isMobile && <p className="opacity-70 text-sm">{activeTabData?.description}</p>}
            </div>
          </div>
          
          {/* Tab Specific Controls */}
          {activeTab === 'overview' && !isMobile && (
            <div className="flex items-center gap-3">
              <Select value={selectedPeriod} onValueChange={setSelectedPeriod}>
                <SelectTrigger className="w-40 glass-input">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="glass-panel">
                  <SelectItem value="month">Месяц</SelectItem>
                  <SelectItem value="quarter">Квартал</SelectItem>
                  <SelectItem value="year">Год</SelectItem>
                </SelectContent>
              </Select>
              <Button className="glass-button glass-hover">
                <Download className="w-4 h-4 mr-2" />
                Экспорт
              </Button>
            </div>
          )}
        </div>

        {/* Tab Content */}
        {activeTab === 'overview' && (
          <div className={cn("space-y-4", !isMobile && "space-y-6")}>
            {/* KPI Cards */}
            <div className={cn("grid gap-4", isMobile ? "grid-cols-2" : "grid-cols-1 md:grid-cols-2 lg:grid-cols-4", !isMobile && "gap-6")}>
              {overallKPIs.map((kpi, index) => {
                const Icon = kpi.icon
                return (
                  <Card key={index} className="liquid-kpi liquid-kpi-accent">
                    <CardHeader className={cn("flex flex-row items-center justify-between space-y-0", isMobile ? "pb-1" : "pb-2")}>
                      <CardTitle className={cn("font-medium", isMobile ? "text-xs" : "text-sm")}>{kpi.title}</CardTitle>
                      <Icon className={cn("text-blue-600 dark:text-blue-400", isMobile ? "h-3 w-3" : "h-4 w-4")} />
                    </CardHeader>
                    <CardContent className={isMobile ? "pt-1" : ""}>
                      <div className={cn("font-bold", isMobile ? "text-lg" : "text-2xl")}>
                        {animatedKPIs[`kpi-${index}`] || kpi.value}
                      </div>
                      <p className={cn("text-muted-foreground", isMobile ? "text-xs" : "text-xs")}>
                        <TrendingUp className={cn("inline mr-1 text-green-500", isMobile ? "w-2 h-2" : "w-3 h-3")} />
                        {kpi.change} от прошлого периода
                      </p>
                    </CardContent>
                  </Card>
                )
              })}
            </div>

            {/* Main Charts */}
            <div className={cn("grid gap-4", isMobile ? "grid-cols-1" : "grid-cols-1 lg:grid-cols-2", !isMobile && "gap-6")}>
              
              {/* Revenue Trend */}
              <Card className="liquid-glass">
                <CardHeader>
                  <CardTitle className={isMobile ? "text-base" : ""}>Динамика выручки</CardTitle>
                  <CardDescription className={isMobile ? "text-xs" : ""}>Помесячные показатели</CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={isMobile ? 200 : 300}>
                    <AreaChart data={summaryData}>
                      <defs>
                        <linearGradient id="revenueGradient" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#0073FF" stopOpacity={0.8}/>
                          <stop offset="100%" stopColor="#0073FF" stopOpacity={0.1}/>
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="rgba(0, 115, 255, 0.1)" />
                      <XAxis dataKey="month" stroke="currentColor" fontSize={isMobile ? 10 : 12} />
                      <YAxis stroke="currentColor" tickFormatter={(value) => `${value/1000000}M`} fontSize={isMobile ? 10 : 12} />
                      <Tooltip 
                        contentStyle={{ 
                          backgroundColor: 'rgba(255, 255, 255, 0.95)', 
                          border: '1px solid rgba(0, 115, 255, 0.2)',
                          borderRadius: '12px',
                          backdropFilter: 'blur(20px)',
                          fontSize: isMobile ? '12px' : '14px'
                        }}
                        formatter={(value: number) => [formatCurrency(value), 'Выручка']}
                      />
                      <Area 
                        type="monotone" 
                        dataKey="revenue" 
                        stroke="#0073FF" 
                        fill="url(#revenueGradient)"
                        strokeWidth={3}
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              {/* Business Segments */}
              <Card className="liquid-glass">
                <CardHeader>
                  <CardTitle className={isMobile ? "text-base" : ""}>Бизнес-сегменты</CardTitle>
                  <CardDescription className={isMobile ? "text-xs" : ""}>Распределение выручки</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className={cn("grid gap-4", isMobile ? "grid-cols-1" : "grid-cols-1 md:grid-cols-2")}>
                    <ResponsiveContainer width="100%" height={isMobile ? 150 : 200}>
                      <PieChart>
                        <Pie
                          data={businessSegments}
                          cx="50%"
                          cy="50%"
                          outerRadius={isMobile ? 50 : 60}
                          dataKey="value"
                          label={({ percentage }) => `${percentage}%`}
                        >
                          {businessSegments.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color} />
                          ))}
                        </Pie>
                        <Tooltip 
                          contentStyle={{ 
                            backgroundColor: 'rgba(255, 255, 255, 0.95)', 
                            border: '1px solid rgba(0, 115, 255, 0.2)',
                            borderRadius: '12px',
                            fontSize: isMobile ? '12px' : '14px'
                          }}
                          formatter={(value: number) => [formatCurrency(value), '']}
                        />
                      </PieChart>
                    </ResponsiveContainer>
                    
                    <div className="space-y-2">
                      {businessSegments.map((segment, index) => (
                        <div key={index} className={cn("liquid-btn rounded-xl", isMobile ? "p-2" : "p-3")}>
                          <div className="flex items-center justify-between mb-1">
                            <div className="flex items-center gap-2">
                              <div 
                                className="w-3 h-3 rounded-full" 
                                style={{ backgroundColor: segment.color }}
                              />
                              <span className={cn("font-medium", isMobile ? "text-xs" : "text-sm")}>{segment.segment}</span>
                            </div>
                            <span className={cn("font-semibold text-green-600", isMobile ? "text-xs" : "text-xs")}>{segment.percentage}%</span>
                          </div>
                          <div className={cn("opacity-70", isMobile ? "text-xs" : "text-xs")}>
                            {formatCurrency(segment.value)}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {!isMobile && (
              <>
                {/* Performance Overview */}
                <Card className="liquid-glass">
                  <CardHeader>
                    <CardTitle>Квартальная динамика</CardTitle>
                    <CardDescription>Основные показатели эффективности</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ResponsiveContainer width="100%" height={300}>
                      <BarChart data={performanceData}>
                        <CartesianGrid strokeDasharray="3 3" stroke="rgba(0, 115, 255, 0.1)" />
                        <XAxis dataKey="period" stroke="currentColor" />
                        <YAxis stroke="currentColor" />
                        <Tooltip 
                          contentStyle={{ 
                            backgroundColor: 'rgba(255, 255, 255, 0.95)', 
                            border: '1px solid rgba(0, 115, 255, 0.2)',
                            borderRadius: '12px'
                          }}
                        />
                        <Legend />
                        <Bar dataKey="revenue" fill="#0073FF" name="Выручка (млн ₽)" radius={[4, 4, 0, 0]} />
                        <Bar dataKey="profit" fill="#BFF205" name="Прибыль (млн ₽)" radius={[4, 4, 0, 0]} />
                        <Bar dataKey="efficiency" fill="#8B5CF6" name="Эффективность (%)" radius={[4, 4, 0, 0]} />
                      </BarChart>
                    </ResponsiveContainer>
                  </CardContent>
                </Card>

                {/* Top Routes */}
                <Card className="liquid-glass">
                  <CardHeader>
                    <CardTitle>Топ маршруты</CardTitle>
                    <CardDescription>Лучшие направления по выручке</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {topRoutes.map((route, index) => (
                        <div key={index} className="liquid-btn p-4 rounded-xl">
                          <div className="flex items-center justify-between mb-3">
                            <span className="font-semibold">{route.route}</span>
                            <Badge className={cn("text-xs", getStatusColor(route.status))}>
                              {route.status}
                            </Badge>
                          </div>
                          <div className="grid grid-cols-3 gap-4 text-sm">
                            <div>
                              <span className="opacity-70">Выручка:</span>
                              <div className="font-semibold text-green-600">{formatCurrency(route.revenue)}</div>
                            </div>
                            <div>
                              <span className="opacity-70">Рейсы:</span>
                              <div className="font-semibold">{route.flights}</div>
                            </div>
                            <div>
                              <span className="opacity-70">Заполняемость:</span>
                              <div className="font-semibold text-blue-600">{route.occupancy}%</div>
                            </div>
                          </div>
                          <div className="mt-3">
                            <Progress value={route.occupancy} className="h-2" />
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </>
            )}
          </div>
        )}

        {activeTab === 'finance' && (
          <FinanceDashboard />
        )}

        {activeTab === 'flights' && (
          <FlightsDashboard />
        )}
      </div>
    </div>
  )
}