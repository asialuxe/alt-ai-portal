'use client'

import React, { useState } from 'react'
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs'
import { useIsMobile } from './ui/use-mobile'
import { cn } from './ui/utils'
import { DollarSign, TrendingUp, Wallet } from 'lucide-react'

import { FinanceDashboard } from './FinanceHub/FinanceDashboard'
import { CashflowManager } from './FinanceHub/CashflowManager'
import { TransactionsTable } from './FinanceHub/TransactionsTable'

export function FinanceHub() {
  const isMobile = useIsMobile()
  const [activeTab, setActiveTab] = useState('dashboard')

  const tabs = [
    { 
      id: 'dashboard', 
      label: 'Сводка', 
      icon: DollarSign, 
      component: FinanceDashboard 
    },
    { 
      id: 'cashflow', 
      label: 'Cash Flow', 
      icon: TrendingUp, 
      component: CashflowManager 
    },
    { 
      id: 'transactions', 
      label: 'Транзакции', 
      icon: Wallet, 
      component: TransactionsTable 
    },
  ]

  if (isMobile) {
    return (
      <div className="h-full bg-background">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="h-full flex flex-col">
          <TabsList className="grid w-full grid-cols-3 glass-panel rounded-none border-b border-border">
            {tabs.map((tab) => {
              const Icon = tab.icon
              return (
                <TabsTrigger 
                  key={tab.id} 
                  value={tab.id}
                  className="flex items-center gap-2 data-[state=active]:glass-button-active"
                >
                  <Icon className="w-4 h-4" />
                  <span className="hidden sm:inline">{tab.label}</span>
                </TabsTrigger>
              )
            })}
          </TabsList>
          
          <div className="flex-1 overflow-hidden">
            {tabs.map((tab) => {
              const Component = tab.component
              return (
                <TabsContent 
                  key={tab.id} 
                  value={tab.id} 
                  className="h-full m-0 overflow-hidden"
                >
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
        <div className="p-6 border-b border-liquid-border">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-2xl font-semibold text-text-primary">Finance Hub</h1>
              <p className="text-sm text-text-secondary mt-1">Финансовая аналитика и управление</p>
            </div>
          </div>
          
          <TabsList className="grid w-full grid-cols-3 glass-surface rounded-2xl p-1">
            {tabs.map((tab) => {
              const Icon = tab.icon
              return (
                <TabsTrigger 
                  key={tab.id} 
                  value={tab.id}
                  className={cn(
                    "flex items-center gap-2 rounded-xl px-6 py-3 transition-all duration-200",
                    "data-[state=active]:glass-button-active data-[state=active]:shadow-lg"
                  )}
                >
                  <Icon className="w-4 h-4" />
                  {tab.label}
                </TabsTrigger>
              )
            })}
          </TabsList>
        </div>
        
        <div className="flex-1 overflow-hidden">
          {tabs.map((tab) => {
            const Component = tab.component
            return (
              <TabsContent 
                key={tab.id} 
                value={tab.id} 
                className="h-full m-0 overflow-hidden"
              >
                <Component />
              </TabsContent>
            )
          })}
        </div>
      </Tabs>
    </div>
  )
}
