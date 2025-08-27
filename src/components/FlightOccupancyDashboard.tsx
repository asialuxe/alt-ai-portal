'use client'

import React, { useState, useEffect } from 'react'
import { Plane, Users, MapPin, Calendar, Filter, Download, Maximize2, Clock, TrendingUp, TrendingDown, BarChart3, Zap, Activity } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card'
import { Badge } from './ui/badge'
import { Button } from './ui/button'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select'
import { Progress } from './ui/progress'
import { LineChart, Line, AreaChart, Area, BarChart, Bar, ResponsiveContainer, XAxis, YAxis, CartesianGrid, Tooltip, Legend, PieChart, Pie, Cell } from 'recharts'
import { cn } from './ui/utils'

// Данные о заполняемости рейсов
const occupancyTrends = [
  { week: 'Нед 1', economy: 78, business: 92, premium: 85, total: 82 },
  { week: 'Нед 2', economy: 85, business: 88, premium: 91, total: 87 },
  { week: 'Нед 3', economy: 91, business: 95, premium: 89, total: 92 },
  { week: 'Нед 4', economy: 88, business: 90, premium: 94, total: 90 },
  { week: 'Нед 5', economy: 93, business: 96, premium: 92, total: 94 },
  { week: 'Нед 6', economy: 89, business: 89, premium: 88, total: 89 },
]

// Детальные данные по рейсам
const flightOccupancyData = [
  { flight: 'SU-1504', route: 'MOW-AER', time: '08:30', occupancy: 96, capacity: 180, booked: 173, class: 'A321', status: 'excellent' },
  { flight: 'SU-1506', route: 'MOW-AER', time: '14:45', occupancy: 89, capacity: 180, booked: 160, class: 'A321', status: 'good' },
  { flight: 'SU-1508', route: 'MOW-AER', time: '21:15', occupancy: 93, capacity: 180, booked: 167, class: 'A321', status: 'excellent' },
  { flight: 'DP-407', route: 'LED-AAQ', time: '09:15', occupancy: 84, capacity: 160, booked: 134, class: '737-800', status: 'good' },
  { flight: 'DP-409', route: 'LED-AAQ', time: '16:30', occupancy: 78, capacity: 160, booked: 125, class: '737-800', status: 'average' },
  { flight: 'U6-1234', route: 'SVX-AER', time: '11:20', occupancy: 71, capacity: 160, booked: 114, class: 'A320', status: 'below' },
  { flight: 'U6-1236', route: 'SVX-AER', time: '18:45', occupancy: 88, capacity: 160, booked: 141, class: 'A320', status: 'good' },
  { flight: 'FV-6543', route: 'KZN-SIP', time: '13:10', occupancy: 92, capacity: 180, booked: 166, class: 'A321', status: 'excellent' },
  { flight: 'FV-6545', route: 'KZN-SIP', time: '19:50', occupancy: 85, capacity: 180, booked: 153, class: 'A321', status: 'good' },
  { flight: 'S7-1087', route: 'NSK-AAQ', time: '07:45', occupancy: 73, capacity: 160, booked: 117, class: '737-800', status: 'average' },
]

// Статистика по маршрутам
const routeOccupancyStats = [
  { route: 'MOW-AER', totalFlights: 15, avgOccupancy: 93, totalPassengers: 2520, capacity: 2700, trend: 'up' },
  { route: 'LED-AAQ', totalFlights: 12, avgOccupancy: 81, totalPassengers: 1555, capacity: 1920, trend: 'stable' },
  { route: 'SVX-AER', totalFlights: 8, avgOccupancy: 79, totalPassengers: 1013, capacity: 1280, trend: 'up' },
  { route: 'KZN-SIP', totalFlights: 10, avgOccupancy: 88, totalPassengers: 1584, capacity: 1800, trend: 'up' },
  { route: 'NSK-AAQ', totalFlights: 6, avgOccupancy: 75, totalPassengers: 720, capacity: 960, trend: 'down' },
]

// Данные по классам обслуживания
const classOccupancyData = [
  { class: 'Business', occupancy: 94, revenue: 45, color: '#0073FF' },
  { class: 'Premium', occupancy: 87, revenue: 25, color: '#8B5CF6' },
  { class: 'Economy', occupancy: 82, revenue: 30, color: '#BFF205' },
]

// Временной анализ
const hourlyOccupancy = [
  { hour: '06:00', occupancy: 68, flights: 2 },
  { hour: '08:00', occupancy: 85, flights: 8 },
  { hour: '10:00', occupancy: 92, flights: 12 },
  { hour: '12:00', occupancy: 89, flights: 15 },
  { hour: '14:00', occupancy: 94, flights: 18 },
  { hour: '16:00', occupancy: 91, flights: 16 },
  { hour: '18:00', occupancy: 88, flights: 14 },
  { hour: '20:00', occupancy: 86, flights: 10 },
  { hour: '22:00', occupancy: 79, flights: 6 },
]

export function FlightOccupancyDashboard() {
  const [selectedPeriod, setSelectedPeriod] = useState('week')
  const [selectedRoute, setSelectedRoute] = useState('all')
  const [animatedNumbers, setAnimatedNumbers] = useState({})
  const [parallaxOffset, setParallaxOffset] = useState(0)

  // Animated counter effect
  const animateNumber = (target: number, key: string) => {
    let start = 0
    const duration = 1500
    const increment = target / (duration / 16)
    
    const timer = setInterval(() => {
      start += increment
      if (start >= target) {
        start = target
        clearInterval(timer)
      }
      setAnimatedNumbers(prev => ({ ...prev, [key]: Math.floor(start) }))
    }, 16)
  }

  // Parallax effect
  useEffect(() => {
    const handleScroll = () => {
      setParallaxOffset(window.scrollY * 0.5)
    }
    
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Initialize animated numbers
  useEffect(() => {
    animateNumber(87, 'avgOccupancy')
    animateNumber(8247, 'totalPassengers')
    animateNumber(51, 'totalFlights')
    animateNumber(9540, 'totalCapacity')
  }, [])

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'excellent': return 'liquid-text-lime'
      case 'good': return 'liquid-text-blue'
      case 'average': return 'liquid-text-secondary'
      case 'below': return 'text-red-400'
      default: return 'liquid-text-secondary'
    }
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'excellent': return 'bg-lime-500/20 text-lime-600 border-lime-500/30 dark:text-lime-400'
      case 'good': return 'bg-blue-500/20 text-blue-600 border-blue-500/30 dark:text-blue-400'
      case 'average': return 'bg-yellow-500/20 text-yellow-600 border-yellow-500/30 dark:text-yellow-400'
      case 'below': return 'bg-red-500/20 text-red-600 border-red-500/30 dark:text-red-400'
      default: return 'bg-gray-500/20 text-gray-600 border-gray-500/30 dark:text-gray-400'
    }
  }

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case 'up': return <TrendingUp className="w-4 h-4 text-lime-500 dark:text-lime-400" />
      case 'down': return <TrendingDown className="w-4 h-4 text-red-500 dark:text-red-400" />
      default: return <Activity className="w-4 h-4 text-gray-500 dark:text-gray-400" />
    }
  }

  return (
    <div className="liquid-bg min-h-screen">
      {/* Floating Navigation */}
      <div className="liquid-nav px-6 py-3 mx-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-8 h-8 rounded-full bg-lime-500 flex items-center justify-center">
              <Users className="w-4 h-4 text-black" />
            </div>
            <span className="liquid-text-primary font-semibold">Flight Occupancy Analytics</span>
          </div>
          
          <div className="flex items-center gap-3">
            <Select value={selectedPeriod} onValueChange={setSelectedPeriod}>
              <SelectTrigger className="liquid-btn w-32">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="liquid-dropdown">
                <SelectItem value="day">День</SelectItem>
                <SelectItem value="week">Неделя</SelectItem>
                <SelectItem value="month">Месяц</SelectItem>
              </SelectContent>
            </Select>
            
            <div className="w-10 h-10 rounded-full liquid-glass-light flex items-center justify-center liquid-magnetic">
              <div className="w-6 h-6 rounded-full bg-gradient-to-br from-lime-400 to-blue-500"></div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="liquid-parallax pt-24 px-6 pb-12 space-y-8">
        
        {/* Header Section */}
        <div 
          className="liquid-parallax-layer text-center space-y-4"
          style={{ transform: `translateY(${parallaxOffset}px)` }}
        >
          <h1 className="text-4xl font-bold liquid-text-primary">Flight Occupancy Analytics</h1>
          <p className="liquid-text-secondary text-lg">Real-time passenger load factors across all routes</p>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="liquid-kpi p-6 liquid-magnetic">
            <div className="flex items-center justify-between mb-2">
              <span className="liquid-text-secondary text-sm">Average Occupancy</span>
              <Users className="w-5 h-5 liquid-text-lime" />
            </div>
            <div className="text-3xl font-bold liquid-text-primary">
              {animatedNumbers.avgOccupancy || 0}%
            </div>
            <div className="text-sm liquid-text-lime mt-1">+3.2% from last period</div>
          </div>

          <div className="liquid-kpi p-6 liquid-magnetic">
            <div className="flex items-center justify-between mb-2">
              <span className="liquid-text-secondary text-sm">Total Passengers</span>
              <Plane className="w-5 h-5 liquid-text-blue" />
            </div>
            <div className="text-3xl font-bold liquid-text-primary">
              {animatedNumbers.totalPassengers?.toLocaleString() || 0}
            </div>
            <div className="text-sm liquid-text-blue mt-1">Today's flights</div>
          </div>

          <div className="liquid-kpi p-6 liquid-magnetic">
            <div className="flex items-center justify-between mb-2">
              <span className="liquid-text-secondary text-sm">Total Flights</span>
              <BarChart3 className="w-5 h-5 liquid-text-lime" />
            </div>
            <div className="text-3xl font-bold liquid-text-primary">
              {animatedNumbers.totalFlights || 0}
            </div>
            <div className="text-sm liquid-text-lime mt-1">Active routes</div>
          </div>

          <div className="liquid-kpi p-6 liquid-magnetic">
            <div className="flex items-center justify-between mb-2">
              <span className="liquid-text-secondary text-sm">Load Factor</span>
              <Zap className="w-5 h-5 liquid-text-blue" />
            </div>
            <div className="text-3xl font-bold liquid-text-primary">
              {animatedNumbers.totalPassengers && animatedNumbers.totalCapacity ? 
                Math.round((animatedNumbers.totalPassengers / animatedNumbers.totalCapacity) * 100) : 0}%
            </div>
            <div className="text-sm liquid-text-blue mt-1">Efficiency ratio</div>
          </div>
        </div>

        {/* Main Analytics Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Flight Occupancy Table */}
          <div className="lg:col-span-2">
            <div className="liquid-glass p-8 liquid-magnetic">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="text-xl font-semibold liquid-text-primary">Live Flight Occupancy</h3>
                  <p className="liquid-text-secondary">Real-time passenger loads by flight</p>
                </div>
                <div className="flex items-center gap-3">
                  <Select value={selectedRoute} onValueChange={setSelectedRoute}>
                    <SelectTrigger className="liquid-btn w-32">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="liquid-dropdown">
                      <SelectItem value="all">All Routes</SelectItem>
                      <SelectItem value="MOW-AER">MOW-AER</SelectItem>
                      <SelectItem value="LED-AAQ">LED-AAQ</SelectItem>
                      <SelectItem value="SVX-AER">SVX-AER</SelectItem>
                    </SelectContent>
                  </Select>
                  <Button className="liquid-btn" size="sm">
                    <Maximize2 className="w-4 h-4" />
                  </Button>
                </div>
              </div>
              
              {/* Flight Data Table */}
              <div className="liquid-glass-light rounded-2xl overflow-hidden">
                <div className="grid grid-cols-7 gap-4 p-4 border-b border-black/10 dark:border-white/10 liquid-text-secondary text-sm font-medium">
                  <span>Flight</span>
                  <span>Route</span>
                  <span>Time</span>
                  <span>Aircraft</span>
                  <span>Occupancy</span>
                  <span>Passengers</span>
                  <span>Status</span>
                </div>
                
                <div className="max-h-96 overflow-y-auto glass-scroll">
                  {flightOccupancyData.map((flight, index) => (
                    <div key={index} className="grid grid-cols-7 gap-4 p-4 border-b border-black/5 dark:border-white/5 last:border-0 liquid-magnetic spring-smooth hover:bg-black/5 dark:hover:bg-white/5">
                      <span className="liquid-text-primary font-semibold">{flight.flight}</span>
                      <span className="liquid-text-primary">{flight.route}</span>
                      <span className="liquid-text-secondary">{flight.time}</span>
                      <span className="liquid-text-secondary">{flight.class}</span>
                      <div className="flex items-center gap-2">
                        <span className={cn("font-semibold", getStatusColor(flight.status))}>
                          {flight.occupancy}%
                        </span>
                        <div className="w-16">
                          <Progress value={flight.occupancy} className="h-1" />
                        </div>
                      </div>
                      <span className="liquid-text-secondary">{flight.booked}/{flight.capacity}</span>
                      <Badge className={cn("border text-xs", getStatusBadge(flight.status))}>
                        {flight.status}
                      </Badge>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Route Statistics */}
          <div className="space-y-6">
            <div className="liquid-glass p-6 liquid-magnetic">
              <h3 className="text-lg font-semibold liquid-text-primary mb-4">Route Performance</h3>
              <div className="space-y-4">
                {routeOccupancyStats.map((route, index) => (
                  <div key={index} className="liquid-glass-light p-4 rounded-xl spring-smooth">
                    <div className="flex items-center justify-between mb-3">
                      <span className="liquid-text-primary font-medium">{route.route}</span>
                      <div className="flex items-center gap-1">
                        {getTrendIcon(route.trend)}
                        <span className={cn("font-semibold text-sm", 
                          route.trend === 'up' ? 'liquid-text-lime' : 
                          route.trend === 'down' ? 'text-red-500' : 'liquid-text-secondary'
                        )}>
                          {route.avgOccupancy}%
                        </span>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-3 text-xs">
                      <div>
                        <span className="liquid-text-secondary">Flights:</span>
                        <div className="liquid-text-primary font-semibold">{route.totalFlights}</div>
                      </div>
                      <div>
                        <span className="liquid-text-secondary">Passengers:</span>
                        <div className="liquid-text-primary font-semibold">{route.totalPassengers.toLocaleString()}</div>
                      </div>
                    </div>
                    
                    <div className="mt-3">
                      <Progress value={route.avgOccupancy} className="h-2" />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Actions */}
            <div className="liquid-glass p-6 liquid-magnetic">
              <h3 className="text-lg font-semibold liquid-text-primary mb-4">Quick Actions</h3>
              <div className="space-y-3">
                <Button className="w-full liquid-btn spring-bounce justify-start">
                  <Download className="w-4 h-4 mr-2" />
                  Export Report
                </Button>
                <Button className="w-full liquid-btn spring-bounce justify-start">
                  <Filter className="w-4 h-4 mr-2" />
                  Filter Flights
                </Button>
                <Button className="w-full liquid-btn spring-bounce justify-start">
                  <BarChart3 className="w-4 h-4 mr-2" />
                  Advanced Analytics
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          
          {/* Occupancy Trends Chart */}
          <div className="liquid-glass p-8 liquid-magnetic">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-xl font-semibold liquid-text-primary">Occupancy Trends</h3>
                <p className="liquid-text-secondary">Weekly passenger load factors by class</p>
              </div>
              <Button className="liquid-btn">
                <Calendar className="w-4 h-4 mr-2" />
                Last 6 Weeks
              </Button>
            </div>
            
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={occupancyTrends}>
                <defs>
                  <linearGradient id="limeGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#BFF205" stopOpacity={0.8}/>
                    <stop offset="100%" stopColor="#BFF205" stopOpacity={0.1}/>
                  </linearGradient>
                  <linearGradient id="blueGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#0073FF" stopOpacity={0.8}/>
                    <stop offset="100%" stopColor="#0073FF" stopOpacity={0.1}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="currentColor" opacity={0.1} />
                <XAxis dataKey="week" stroke="currentColor" className="liquid-text-secondary" />
                <YAxis stroke="currentColor" className="liquid-text-secondary" />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'rgba(255,255,255,0.95)', 
                    border: '1px solid rgba(0,0,0,0.1)',
                    borderRadius: '12px',
                    backdropFilter: 'blur(20px)',
                    color: '#1D1D1F'
                  }}
                  labelStyle={{ color: '#1D1D1F' }}
                  className="dark:!bg-black/90 dark:!border-white/10 dark:!text-white"
                />
                <Legend />
                <Area 
                  type="monotone" 
                  dataKey="business" 
                  stackId="1" 
                  stroke="#0073FF" 
                  fill="url(#blueGradient)"
                  name="Business"
                  strokeWidth={2}
                />
                <Area 
                  type="monotone" 
                  dataKey="economy" 
                  stackId="2" 
                  stroke="#BFF205" 
                  fill="url(#limeGradient)"
                  name="Economy"
                  strokeWidth={2}
                />
                <Line 
                  type="monotone" 
                  dataKey="total" 
                  stroke="currentColor" 
                  strokeWidth={3}
                  dot={{ fill: 'currentColor', strokeWidth: 2, r: 4 }}
                  name="Total"
                  className="liquid-text-primary"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          {/* Class Distribution */}
          <div className="liquid-glass p-8 liquid-magnetic">
            <h3 className="text-xl font-semibold liquid-text-primary mb-6">Class Distribution</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <ResponsiveContainer width="100%" height={200}>
                <PieChart>
                  <Pie
                    data={classOccupancyData}
                    cx="50%"
                    cy="50%"
                    outerRadius={60}
                    dataKey="occupancy"
                    label={({ occupancy }) => `${occupancy}%`}
                  >
                    {classOccupancyData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: 'rgba(255,255,255,0.95)', 
                      border: '1px solid rgba(0,0,0,0.1)',
                      borderRadius: '12px'
                    }}
                    className="dark:!bg-black/90 dark:!border-white/10 dark:!text-white"
                  />
                </PieChart>
              </ResponsiveContainer>
              
              <div className="space-y-3">
                {classOccupancyData.map((item, index) => (
                  <div key={index} className="liquid-glass-light p-3 rounded-xl">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <div 
                          className="w-3 h-3 rounded-full" 
                          style={{ backgroundColor: item.color }}
                        />
                        <span className="liquid-text-primary font-medium text-sm">{item.class}</span>
                      </div>
                      <span className="liquid-text-lime font-semibold text-sm">{item.occupancy}%</span>
                    </div>
                    <div className="liquid-text-secondary text-xs">
                      Revenue: {item.revenue}%
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Hourly Analysis */}
        <div className="liquid-glass p-8 liquid-magnetic">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-xl font-semibold liquid-text-primary">Hourly Occupancy Pattern</h3>
              <p className="liquid-text-secondary">Passenger load factors throughout the day</p>
            </div>
          </div>
          
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={hourlyOccupancy}>
              <CartesianGrid strokeDasharray="3 3" stroke="currentColor" opacity={0.1} />
              <XAxis dataKey="hour" stroke="currentColor" className="liquid-text-secondary" />
              <YAxis stroke="currentColor" className="liquid-text-secondary" />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: 'rgba(255,255,255,0.95)', 
                  border: '1px solid rgba(0,0,0,0.1)',
                  borderRadius: '12px',
                  backdropFilter: 'blur(20px)',
                  color: '#1D1D1F'
                }}
                className="dark:!bg-black/90 dark:!border-white/10 dark:!text-white"
              />
              <Bar 
                dataKey="occupancy" 
                fill="url(#limeGradient)" 
                radius={[4, 4, 0, 0]}
                name="Occupancy %"
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  )
}