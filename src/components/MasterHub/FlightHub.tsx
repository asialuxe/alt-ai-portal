'use client'

import React, { useState } from 'react'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs'
import { ControlTower } from '../FlightHub/ControlTower'
import { OperationsBoard } from '../FlightHub/OperationsBoard'
import { SalesVelocity } from '../FlightHub/SalesVelocity'
import { DailyDigest } from '../FlightHub/DailyDigest'
import { RevenueMonitor } from '../FlightHub/RevenueMonitor'
import { FleetUtilization } from '../FlightHub/FleetUtilization'
import { QuickStats } from '../FlightHub/QuickStats'
import { ProblemSolver } from '../FlightHub/ProblemSolver'
import { CustomerRanking } from '../FlightHub/CustomerRanking'
import { CommandCenter } from '../FlightHub/CommandCenter'
import { PerformanceMetrics } from '../FlightHub/PerformanceMetrics'
import { useIsMobile } from '../ui/use-mobile'
import { cn } from '../ui/utils'
import { 
  Radio, Calendar, TrendingUp, FileText, DollarSign, 
  Plane, BarChart3, AlertTriangle, Users, Terminal, Activity 
} from 'lucide-react'

export function FlightHub() {
  const isMobile = useIsMobile()
  const [activeTab, setActiveTab] = useState('control-tower')

  const dashboards = [
    { id: 'control-tower', label: 'Control Tower', icon: Radio, component: ControlTower },
    { id: 'operations', label: 'Operations', icon: Calendar, component: OperationsBoard },
    { id: 'sales-velocity', label: 'Sales', icon: TrendingUp, component: SalesVelocity },
    { id: 'daily-digest', label: 'Digest', icon: FileText, component: DailyDigest },
    { id: 'revenue', label: 'Revenue', icon: DollarSign, component: RevenueMonitor },
    { id: 'fleet', label: 'Fleet', icon: Plane, component: FleetUtilization },
    { id: 'stats', label: 'Stats', icon: BarChart3, component: QuickStats },
    { id: 'problems', label: 'Problems', icon: AlertTriangle, component: ProblemSolver },
    { id: 'customers', label: 'Customers', icon: Users, component: CustomerRanking },
    { id: 'command', label: 'Command', icon: Terminal, component: CommandCenter },
    { id: 'performance', label: 'Performance', icon: Activity, component: PerformanceMetrics },
  ]

  if (isMobile) {
    return (
      <div className="h-full flex flex-col bg-white dark:bg-black">
        {/* Mobile Header */}
        <div className="flex-shrink-0 p-4 border-b border-gray-200 dark:border-gray-800">
          <div className="text-center space-y-1">
            <h1 className="text-lg font-medium text-gray-900 dark:text-gray-100">
              Flight Hub
            </h1>
            <p className="text-xs text-gray-500 dark:text-gray-400">
              Charter Flight Analytics
            </p>
          </div>
        </div>

        {/* Mobile Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="flex-1 flex flex-col">
          <div className="flex-shrink-0 p-2 border-b border-gray-200 dark:border-gray-800">
            <div className="flex gap-1 overflow-x-auto pb-2 px-2">
              {dashboards.slice(0, 8).map((dashboard) => {
                const Icon = dashboard.icon
                return (
                  <TabsTrigger
                    key={dashboard.id}
                    value={dashboard.id}
                    className={cn(
                      "flex-shrink-0 flex items-center gap-2 text-xs px-3 py-2 rounded-lg transition-colors whitespace-nowrap",
                      activeTab === dashboard.id
                        ? "bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300 font-medium"
                        : "text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100"
                    )}
                  >
                    <Icon className="w-4 h-4" />
                    {dashboard.label}
                  </TabsTrigger>
                )
              })}
            </div>
          </div>
          
          <div className="flex-1 overflow-y-auto">
            {dashboards.map((dashboard) => {
              const Component = dashboard.component
              return (
                <TabsContent key={dashboard.id} value={dashboard.id} className="h-full m-0 p-0">
                  <Component />
                </TabsContent>
              )
            })}
          </div>
        </Tabs>
      </div>
    )
  }

  return (
    <div className="h-full glass-panel rounded-3xl overflow-hidden">
      <Tabs value={activeTab} onValueChange={setActiveTab} className="h-full flex flex-col">
        {/* Desktop Header */}
        <div className="flex-shrink-0 p-6 border-b border-gray-200 dark:border-gray-800 space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-medium text-gray-900 dark:text-gray-100">
                Flight Hub
              </h1>
              <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                Charter Flight Monitoring & Analytics
              </p>
            </div>
            <div className="text-sm text-gray-500 dark:text-gray-400">
              11 Dashboards • Real-time Data
            </div>
          </div>
          
          {/* Navigation Tabs */}
          <TabsList className="w-full bg-gray-50 dark:bg-gray-900 p-1 rounded-xl">
            <div className="grid grid-cols-6 gap-1 w-full">
              {dashboards.slice(0, 6).map((dashboard) => {
                const Icon = dashboard.icon
                return (
                  <TabsTrigger
                    key={dashboard.id}
                    value={dashboard.id}
                    className={cn(
                      "flex items-center gap-2 text-sm px-3 py-2 rounded-lg transition-all duration-200",
                      activeTab === dashboard.id
                        ? "bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 font-medium shadow-sm"
                        : "text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100 hover:bg-gray-100 dark:hover:bg-gray-800"
                    )}
                  >
                    <Icon className="w-4 h-4" />
                    {dashboard.label}
                  </TabsTrigger>
                )
              })}
            </div>
          </TabsList>
          
          {/* Second Row */}
          <TabsList className="w-full bg-gray-50 dark:bg-gray-900 p-1 rounded-xl">
            <div className="grid grid-cols-5 gap-1 w-full">
              {dashboards.slice(6).map((dashboard) => {
                const Icon = dashboard.icon
                return (
                  <TabsTrigger
                    key={dashboard.id}
                    value={dashboard.id}
                    className={cn(
                      "flex items-center gap-2 text-sm px-3 py-2 rounded-lg transition-all duration-200",
                      activeTab === dashboard.id
                        ? "bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 font-medium shadow-sm"
                        : "text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100 hover:bg-gray-100 dark:hover:bg-gray-800"
                    )}
                  >
                    <Icon className="w-4 h-4" />
                    {dashboard.label}
                  </TabsTrigger>
                )
              })}
            </div>
          </TabsList>
        </div>

        {/* Content Area */}
        <div className="flex-1 overflow-y-auto glass-scroll">
          {dashboards.map((dashboard) => {
            const Component = dashboard.component
            return (
              <TabsContent key={dashboard.id} value={dashboard.id} className="h-full m-0 p-0">
                <Component />
              </TabsContent>
            )
          })}
        </div>
      </Tabs>
    </div>
  )
}