'use client'

import React, { useState } from 'react'
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs'
import { ControlTower } from './FlightHub/ControlTower'
import { OperationsBoard } from './FlightHub/OperationsBoard'
import { SalesVelocity } from './FlightHub/SalesVelocity'
import { DailyDigest } from './FlightHub/DailyDigest'
import { RevenueMonitor } from './FlightHub/RevenueMonitor'
import { FleetUtilization } from './FlightHub/FleetUtilization'
import { QuickStats } from './FlightHub/QuickStats'
import { ProblemSolver } from './FlightHub/ProblemSolver'
import { CustomerRanking } from './FlightHub/CustomerRanking'
import { CommandCenter } from './FlightHub/CommandCenter'
import { PerformanceMetrics } from './FlightHub/PerformanceMetrics'
import { useIsMobile } from './ui/use-mobile'
import { cn } from './ui/utils'

export function FlightMonitoringHub() {
  const isMobile = useIsMobile()
  const [activeTab, setActiveTab] = useState('control-tower')

  const tabs = [
    { id: 'control-tower', label: 'Control Tower', component: ControlTower },
    { id: 'operations', label: 'Operations', component: OperationsBoard },
    { id: 'sales', label: 'Sales Velocity', component: SalesVelocity },
    { id: 'digest', label: 'Daily Digest', component: DailyDigest },
    { id: 'revenue', label: 'Revenue', component: RevenueMonitor },
    { id: 'fleet', label: 'Fleet', component: FleetUtilization },
    { id: 'stats', label: 'Quick Stats', component: QuickStats },
    { id: 'problems', label: 'Problems', component: ProblemSolver },
    { id: 'customers', label: 'Customers', component: CustomerRanking },
    { id: 'command', label: 'Command', component: CommandCenter },
    { id: 'performance', label: 'Performance', component: PerformanceMetrics },
  ]

  if (isMobile) {
    return (
      <div className="h-full flex flex-col bg-white dark:bg-black">
        {/* Mobile Header */}
        <div className="flex-shrink-0 p-4 border-b border-gray-200 dark:border-gray-800">
          <h1 className="text-lg font-medium text-gray-900 dark:text-gray-100">
            Flight Monitoring Hub
          </h1>
        </div>

        {/* Mobile Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="flex-1 flex flex-col">
          <TabsList className="flex-shrink-0 w-full bg-gray-50 dark:bg-gray-900 p-1 m-4 rounded-lg grid grid-cols-3 gap-1 overflow-x-auto">
            {tabs.slice(0, 6).map((tab) => (
              <TabsTrigger
                key={tab.id}
                value={tab.id}
                className={cn(
                  "text-xs px-2 py-1 rounded-md transition-colors whitespace-nowrap",
                  activeTab === tab.id
                    ? "bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 font-medium"
                    : "text-gray-600 dark:text-gray-400"
                )}
              >
                {tab.label}
              </TabsTrigger>
            ))}
          </TabsList>
          
          <div className="flex-1 overflow-y-auto">
            {tabs.map((tab) => {
              const Component = tab.component
              return (
                <TabsContent key={tab.id} value={tab.id} className="h-full m-0 p-0">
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
        {/* Desktop Header with Tabs */}
        <div className="flex-shrink-0 p-6 border-b border-gray-200 dark:border-gray-800">
          <div className="flex items-center justify-between mb-4">
            <h1 className="text-xl font-medium text-gray-900 dark:text-gray-100">
              Flight Monitoring Hub
            </h1>
            <div className="text-sm text-gray-500 dark:text-gray-400">
              Live Data • Updated: {new Date().toLocaleTimeString()}
            </div>
          </div>
          
          <TabsList className="w-full bg-gray-50 dark:bg-gray-900 p-1 rounded-lg grid grid-cols-6 gap-1">
            {tabs.slice(0, 6).map((tab) => (
              <TabsTrigger
                key={tab.id}
                value={tab.id}
                className={cn(
                  "text-sm px-4 py-2 rounded-md transition-colors",
                  activeTab === tab.id
                    ? "bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 font-medium"
                    : "text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100"
                )}
              >
                {tab.label}
              </TabsTrigger>
            ))}
          </TabsList>
          
          {/* Secondary tabs row */}
          <div className="mt-2">
            <TabsList className="w-full bg-gray-50 dark:bg-gray-900 p-1 rounded-lg grid grid-cols-5 gap-1">
              {tabs.slice(6).map((tab) => (
                <TabsTrigger
                  key={tab.id}
                  value={tab.id}
                  className={cn(
                    "text-sm px-4 py-2 rounded-md transition-colors",
                    activeTab === tab.id
                      ? "bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 font-medium"
                      : "text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100"
                  )}
                >
                  {tab.label}
                </TabsTrigger>
              ))}
            </TabsList>
          </div>
        </div>

        {/* Content Area */}
        <div className="flex-1 overflow-y-auto glass-scroll">
          {tabs.map((tab) => {
            const Component = tab.component
            return (
              <TabsContent key={tab.id} value={tab.id} className="h-full m-0 p-0">
                <Component />
              </TabsContent>
            )
          })}
        </div>
      </Tabs>
    </div>
  )
}