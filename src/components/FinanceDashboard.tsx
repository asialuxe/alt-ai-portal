'use client'

import React, { useState } from 'react'
import { DollarSign, TrendingUp, TrendingDown, CreditCard, Wallet, PieChart, BarChart3, Calendar } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card'
import { Badge } from './ui/badge'
import { Button } from './ui/button'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select'
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs'
import { LineChart, Line, AreaChart, Area, BarChart, Bar, PieChart as RechartsPieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'
import { cn } from './ui/utils'

// Финансовые данные
const revenueData = [
  { month: 'Янв', revenue: 4200000, expenses: 3100000, profit: 1100000, cashFlow: 950000 },
  { month: 'Фев', revenue: 4800000, expenses: 3400000, profit: 1400000, cashFlow: 1200000 },
  { month: 'Мар', revenue: 5200000, expenses: 3600000, profit: 1600000, cashFlow: 1350000 },
  { month: 'Апр', revenue: 4900000, expenses: 3500000, profit: 1400000, cashFlow: 1180000 },
  { month: 'Май', revenue: 5800000, expenses: 3900000, profit: 1900000, cashFlow: 1650000 },
  { month: 'Июн', revenue: 6200000, expenses: 4100000, profit: 2100000, cashFlow: 1850000 },
]

const expenseBreakdown = [
  { category: 'Топливо', amount: 1800000, percentage: 44, color: '#ef4444' },
  { category: 'Зарплаты', amount: 900000, percentage: 22, color: '#3b82f6' },
  { category: 'Обслуживание', amount: 600000, percentage: 15, color: '#f59e0b' },
  { category: 'Аэропортовые сборы', amount: 400000, percentage: 10, color: '#8b5cf6' },
  { category: 'Прочие', amount: 400000, percentage: 9, color: '#10b981' },
]

const cashFlowData = [
  { week: 'Нед 1', inflow: 1200000, outflow: 980000, net: 220000 },
  { week: 'Нед 2', inflow: 1450000, outflow: 1100000, net: 350000 },
  { week: 'Нед 3', inflow: 1380000, outflow: 1050000, net: 330000 },
  { week: 'Нед 4', inflow: 1620000, outflow: 1200000, net: 420000 },
]

const profitabilityByRoute = [
  { route: 'Москва - Сочи', margin: 28, revenue: 1200000, cost: 864000 },
  { route: 'СПб - Анапа', margin: 26, revenue: 980000, cost: 725200 },
  { route: 'Москва - Симферополь', margin: 32, revenue: 1100000, cost: 748000 },
  { route: 'Екатеринбург - Сочи', margin: 12, revenue: 650000, cost: 572000 },
  { route: 'Новосибирск - Анапа', margin: -15, revenue: 520000, cost: 598000 },
]

const financialKPIs = [
  { metric: 'EBITDA', value: 2100000, change: '+12.5%', trend: 'up' },
  { metric: 'ROI', value: '18.5%', change: '+2.1%', trend: 'up' },
  { metric: 'Рентабельность', value: '33.8%', change: '+4.2%', trend: 'up' },
  { metric: 'Долговая нагрузка', value: '24.5%', change: '-1.8%', trend: 'down' },
]

export function FinanceDashboard() {
  const [selectedPeriod, setSelectedPeriod] = useState('month')
  const [selectedMetric, setSelectedMetric] = useState('revenue')

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('ru-RU', {
      style: 'currency',
      currency: 'RUB',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(value)
  }

  const totalRevenue = revenueData.reduce((sum, item) => sum + item.revenue, 0)
  const totalExpenses = revenueData.reduce((sum, item) => sum + item.expenses, 0)
  const totalProfit = totalRevenue - totalExpenses
  const avgMargin = Math.round((totalProfit / totalRevenue) * 100)

  return (
    <div className="h-full overflow-y-auto glass-scroll p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl ai-icon-accent flex items-center justify-center">
            <DollarSign className="w-6 h-6 text-green-600 dark:text-green-400" />
          </div>
          <div>
            <h1 className="text-2xl">Финансовая аналитика</h1>
            <p className="opacity-60">Доходы, расходы и рентабельность</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <Select value={selectedPeriod} onValueChange={setSelectedPeriod}>
            <SelectTrigger className="w-40 glass-input">
              <SelectValue />
            </SelectTrigger>
            <SelectContent className="glass-panel">
              <SelectItem value="week">Неделя</SelectItem>
              <SelectItem value="month">Месяц</SelectItem>
              <SelectItem value="quarter">Квартал</SelectItem>
              <SelectItem value="year">Год</SelectItem>
            </SelectContent>
          </Select>
          <Button className="glass-button glass-hover">
            <BarChart3 className="w-4 h-4 mr-2" />
            Финансовый отчет
          </Button>
        </div>
      </div>

      {/* Key Financial Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="glass-card">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Общая выручка</CardTitle>
            <DollarSign className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{formatCurrency(totalRevenue)}</div>
            <p className="text-xs text-muted-foreground">
              <TrendingUp className="inline w-3 h-3 mr-1 text-green-500" />
              +15.2% от прошлого периода
            </p>
          </CardContent>
        </Card>

        <Card className="glass-card">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Чистая прибыль</CardTitle>
            <TrendingUp className="h-4 w-4 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{formatCurrency(totalProfit)}</div>
            <p className="text-xs text-muted-foreground">
              <TrendingUp className="inline w-3 h-3 mr-1 text-green-500" />
              +18.7% от прошлого периода
            </p>
          </CardContent>
        </Card>

        <Card className="glass-card">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Маржинальность</CardTitle>
            <PieChart className="h-4 w-4 text-purple-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{avgMargin}%</div>
            <p className="text-xs text-muted-foreground">
              <TrendingUp className="inline w-3 h-3 mr-1 text-green-500" />
              +2.1% от прошлого периода
            </p>
          </CardContent>
        </Card>

        <Card className="glass-card">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Операц. расходы</CardTitle>
            <CreditCard className="h-4 w-4 text-red-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{formatCurrency(totalExpenses)}</div>
            <p className="text-xs text-muted-foreground">
              <TrendingDown className="inline w-3 h-3 mr-1 text-green-500" />
              -2.3% от прошлого периода
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Tabs for different financial views */}
      <Tabs defaultValue="overview" className="space-y-6">
        <TabsList className="glass-card">
          <TabsTrigger value="overview" className="glass-button-sidebar">Обзор</TabsTrigger>
          <TabsTrigger value="cashflow" className="glass-button-sidebar">Денежный поток</TabsTrigger>
          <TabsTrigger value="profitability" className="glass-button-sidebar">Рентабельность</TabsTrigger>
          <TabsTrigger value="kpis" className="glass-button-sidebar">KPI</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Revenue vs Expenses */}
            <Card className="glass-card">
              <CardHeader>
                <CardTitle>Доходы vs Расходы</CardTitle>
                <CardDescription>Помесячная динамика</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <AreaChart data={revenueData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(0, 115, 255, 0.1)" />
                    <XAxis dataKey="month" stroke="currentColor" />
                    <YAxis stroke="currentColor" tickFormatter={(value) => `${value / 1000000}M`} />
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: 'rgba(255, 255, 255, 0.9)', 
                        border: '1px solid rgba(0, 115, 255, 0.3)',
                        borderRadius: '12px',
                        backdropFilter: 'blur(12px)'
                      }}
                      formatter={(value: number) => [formatCurrency(value), '']}
                    />
                    <Legend />
                    <Area 
                      type="monotone" 
                      dataKey="revenue" 
                      stackId="1" 
                      stroke="#10b981" 
                      fill="rgba(16, 185, 129, 0.2)" 
                      name="Доходы"
                    />
                    <Area 
                      type="monotone" 
                      dataKey="expenses" 
                      stackId="2" 
                      stroke="#ef4444" 
                      fill="rgba(239, 68, 68, 0.2)" 
                      name="Расходы"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Expense Breakdown */}
            <Card className="glass-card">
              <CardHeader>
                <CardTitle>Структура расходов</CardTitle>
                <CardDescription>Распределение операционных расходов</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                  <ResponsiveContainer width="100%" height={200}>
                    <RechartsPieChart>
                      <Pie
                        data={expenseBreakdown}
                        cx="50%"
                        cy="50%"
                        outerRadius={60}
                        dataKey="amount"
                        label={({ percentage }) => `${percentage}%`}
                      >
                        {expenseBreakdown.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip 
                        contentStyle={{ 
                          backgroundColor: 'rgba(255, 255, 255, 0.9)', 
                          border: '1px solid rgba(0, 115, 255, 0.3)',
                          borderRadius: '12px',
                          backdropFilter: 'blur(12px)'
                        }}
                        formatter={(value: number) => [formatCurrency(value), '']}
                      />
                    </RechartsPieChart>
                  </ResponsiveContainer>
                  <div className="space-y-2">
                    {expenseBreakdown.map((item, index) => (
                      <div key={index} className="flex items-center justify-between p-2 glass-button rounded-xl">
                        <div className="flex items-center gap-2">
                          <div 
                            className="w-3 h-3 rounded-full" 
                            style={{ backgroundColor: item.color }}
                          />
                          <span className="text-sm">{item.category}</span>
                        </div>
                        <div className="text-right">
                          <p className="text-sm font-medium">{formatCurrency(item.amount)}</p>
                          <p className="text-xs opacity-60">{item.percentage}%</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Profit Trend */}
          <Card className="glass-card">
            <CardHeader>
              <CardTitle>Динамика прибыли</CardTitle>
              <CardDescription>Тренд чистой прибыли по месяцам</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={revenueData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(0, 115, 255, 0.1)" />
                  <XAxis dataKey="month" stroke="currentColor" />
                  <YAxis stroke="currentColor" tickFormatter={(value) => `${value / 1000000}M`} />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: 'rgba(255, 255, 255, 0.9)', 
                      border: '1px solid rgba(0, 115, 255, 0.3)',
                      borderRadius: '12px',
                      backdropFilter: 'blur(12px)'
                    }}
                    formatter={(value: number) => [formatCurrency(value), 'Прибыль']}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="profit" 
                    stroke="#0073FF" 
                    strokeWidth={4}
                    dot={{ fill: '#0073FF', strokeWidth: 2, r: 6 }}
                    activeDot={{ r: 8, stroke: '#0073FF', strokeWidth: 2 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="cashflow" className="space-y-6">
          <Card className="glass-card">
            <CardHeader>
              <CardTitle>Денежный поток</CardTitle>
              <CardDescription>Приток и отток денежных средств по неделям</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={400}>
                <BarChart data={cashFlowData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(0, 115, 255, 0.1)" />
                  <XAxis dataKey="week" stroke="currentColor" />
                  <YAxis stroke="currentColor" tickFormatter={(value) => `${value / 1000000}M`} />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: 'rgba(255, 255, 255, 0.9)', 
                      border: '1px solid rgba(0, 115, 255, 0.3)',
                      borderRadius: '12px',
                      backdropFilter: 'blur(12px)'
                    }}
                    formatter={(value: number) => [formatCurrency(value), '']}
                  />
                  <Legend />
                  <Bar dataKey="inflow" fill="#10b981" name="Приток" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="outflow" fill="#ef4444" name="Отток" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="net" fill="#0073FF" name="Чистый поток" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="profitability" className="space-y-6">
          <Card className="glass-card">
            <CardHeader>
              <CardTitle>Рентабельность по маршрутам</CardTitle>
              <CardDescription>Маржинальность каждого направления</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {profitabilityByRoute.map((route, index) => (
                  <div key={index} className="p-4 glass-button rounded-2xl">
                    <div className="flex items-center justify-between mb-3">
                      <h4 className="font-medium">{route.route}</h4>
                      <Badge 
                        className={cn(
                          "border",
                          route.margin > 20 ? "bg-green-100 text-green-800 border-green-200 dark:bg-green-900/30 dark:text-green-400 dark:border-green-800" :
                          route.margin > 0 ? "bg-yellow-100 text-yellow-800 border-yellow-200 dark:bg-yellow-900/30 dark:text-yellow-400 dark:border-yellow-800" :
                          "bg-red-100 text-red-800 border-red-200 dark:bg-red-900/30 dark:text-red-400 dark:border-red-800"
                        )}
                      >
                        {route.margin > 0 ? '+' : ''}{route.margin}%
                      </Badge>
                    </div>
                    <div className="grid grid-cols-3 gap-4 text-sm">
                      <div>
                        <p className="opacity-60">Выручка</p>
                        <p className="font-medium text-green-600">{formatCurrency(route.revenue)}</p>
                      </div>
                      <div>
                        <p className="opacity-60">Затраты</p>
                        <p className="font-medium text-red-600">{formatCurrency(route.cost)}</p>
                      </div>
                      <div>
                        <p className="opacity-60">Прибыль</p>
                        <p className={cn(
                          "font-medium",
                          route.revenue - route.cost > 0 ? "text-green-600" : "text-red-600"
                        )}>
                          {formatCurrency(route.revenue - route.cost)}
                        </p>
                      </div>
                    </div>
                    <div className="mt-3">
                      <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                        <div 
                          className={cn(
                            "h-2 rounded-full transition-all duration-300",
                            route.margin > 20 ? "bg-green-600" :
                            route.margin > 0 ? "bg-yellow-600" : "bg-red-600"
                          )}
                          style={{ width: `${Math.abs(route.margin) > 100 ? 100 : Math.abs(route.margin)}%` }}
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="kpis" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {financialKPIs.map((kpi, index) => (
              <Card key={index} className="glass-card">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">{kpi.metric}</CardTitle>
                  {kpi.trend === 'up' ? (
                    <TrendingUp className="h-4 w-4 text-green-600" />
                  ) : (
                    <TrendingDown className="h-4 w-4 text-green-600" />
                  )}
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">
                    {typeof kpi.value === 'string' && kpi.value.includes('%') ? 
                      kpi.value : 
                      formatCurrency(kpi.value as number)
                    }
                  </div>
                  <p className="text-xs text-muted-foreground">
                    {kpi.trend === 'up' ? (
                      <TrendingUp className="inline w-3 h-3 mr-1 text-green-500" />
                    ) : (
                      <TrendingDown className="inline w-3 h-3 mr-1 text-green-500" />
                    )}
                    {kpi.change} от прошлого периода
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}