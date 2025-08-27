'use client'

import React, { useState } from 'react'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs'
import { DollarSign, TrendingUp, Wallet } from 'lucide-react'
import { CashflowManager } from './CashflowManager'
import { TransactionsTable } from './TransactionsTable'

interface FinanceHubProps {
  initialTab?: string
}

export function FinanceHub({ initialTab = 'transactions' }: FinanceHubProps) {
  const [activeTab, setActiveTab] = useState(initialTab)

  return (
    <div className="h-full bg-background">
      <div className="flex flex-col h-full">
        {/* Заголовок */}
        <div className="border-b border-border p-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center">
              <DollarSign className="w-5 h-5 text-primary" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-text-primary">Finance Hub</h1>
              <p className="text-sm text-text-secondary">Управление финансами и аналитика</p>
            </div>
          </div>
        </div>

        {/* Табы */}
        <div className="flex-1 p-6">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="h-full">
            <TabsList className="flex w-full mb-6 space-x-1">
              <TabsTrigger value="transactions" className="flex-1 flex items-center justify-center gap-2">
                <Wallet className="w-4 h-4" />
                Транзакции
              </TabsTrigger>
              <TabsTrigger value="cashflow" className="flex-1 flex items-center justify-center gap-2">
                <TrendingUp className="w-4 h-4" />
                Cash Flow по организациям
              </TabsTrigger>
            </TabsList>
            
            <div className="h-[calc(100%-4rem)]">
              <TabsContent value="transactions" className="h-full m-0">
                <TransactionsTable />
              </TabsContent>
              
              <TabsContent value="cashflow" className="h-full m-0">
                <CashflowManager />
              </TabsContent>
            </div>
          </Tabs>
        </div>
      </div>
    </div>
  )
}
