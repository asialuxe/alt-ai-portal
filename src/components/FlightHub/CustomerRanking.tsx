'use client'

import React from 'react'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table'
import { Button } from '../ui/button'
import { Badge } from '../ui/badge'
import { Card } from '../ui/card'
import { Crown, Send, Calendar } from 'lucide-react'

const customers = [
  {
    id: 1,
    name: 'ТурЭксперт',
    flights: 45,
    revenue: 8500000,
    lastFlight: '2025-01-05',
    status: 'vip',
    activity: 'active'
  },
  {
    id: 2,
    name: 'АвиаТранс',
    flights: 32,
    revenue: 6200000,
    lastFlight: '2025-01-06',
    status: 'regular',
    activity: 'active'
  },
  {
    id: 3,
    name: 'СкайЛайн',
    flights: 28,
    revenue: 4800000,
    lastFlight: '2024-12-28',
    status: 'regular',
    activity: 'sleeping'
  },
  {
    id: 4,
    name: 'ГлобалФлай',
    flights: 18,
    revenue: 3200000,
    lastFlight: '2025-01-07',
    status: 'regular',
    activity: 'active'
  },
  {
    id: 5,
    name: 'НовыйПартнер',
    flights: 3,
    revenue: 450000,
    lastFlight: '2025-01-06',
    status: 'regular',
    activity: 'new'
  },
]

export function CustomerRanking() {
  const formatNumber = (num: number) => num.toLocaleString('ru-RU')

  const getActivityBadge = (activity: string) => {
    switch (activity) {
      case 'active':
        return <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">Активен</Badge>
      case 'sleeping':
        return <Badge className="bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200">Спящий</Badge>
      case 'new':
        return <Badge className="bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200">Новый</Badge>
      default:
        return <Badge variant="secondary">Неизвестно</Badge>
    }
  }

  return (
    <div className="h-full p-6 space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-medium text-gray-900 dark:text-gray-100">
          Customer Ranking
        </h2>
        <div className="text-sm text-gray-600 dark:text-gray-400">
          Топ {customers.length} клиентов
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="p-4 bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-800">
          <div className="space-y-2">
            <div className="text-sm text-gray-600 dark:text-gray-400">Общая выручка</div>
            <div className="text-2xl font-bold text-gray-900 dark:text-gray-100">
              {formatNumber(customers.reduce((acc, c) => acc + c.revenue, 0))} ₽
            </div>
          </div>
        </Card>

        <Card className="p-4 bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-800">
          <div className="space-y-2">
            <div className="text-sm text-gray-600 dark:text-gray-400">Всего рейсов</div>
            <div className="text-2xl font-bold text-gray-900 dark:text-gray-100">
              {customers.reduce((acc, c) => acc + c.flights, 0)}
            </div>
          </div>
        </Card>

        <Card className="p-4 bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-800">
          <div className="space-y-2">
            <div className="text-sm text-gray-600 dark:text-gray-400">VIP клиентов</div>
            <div className="text-2xl font-bold text-gray-900 dark:text-gray-100">
              {customers.filter(c => c.status === 'vip').length}
            </div>
          </div>
        </Card>
      </div>

      <Card className="bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-800">
        <Table>
          <TableHeader>
            <TableRow className="border-gray-200 dark:border-gray-800">
              <TableHead className="text-gray-900 dark:text-gray-100">Клиент</TableHead>
              <TableHead className="text-gray-900 dark:text-gray-100">Рейсов</TableHead>
              <TableHead className="text-gray-900 dark:text-gray-100">Выручка</TableHead>
              <TableHead className="text-gray-900 dark:text-gray-100">Последний полет</TableHead>
              <TableHead className="text-gray-900 dark:text-gray-100">Статус</TableHead>
              <TableHead className="text-gray-900 dark:text-gray-100">Действия</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {customers.map((customer) => (
              <TableRow key={customer.id} className="border-gray-200 dark:border-gray-800">
                <TableCell>
                  <div className="flex items-center gap-2">
                    {customer.status === 'vip' && (
                      <Crown className="w-4 h-4 text-yellow-500" />
                    )}
                    <span className="font-medium text-gray-900 dark:text-gray-100">
                      {customer.name}
                    </span>
                  </div>
                </TableCell>
                
                <TableCell className="text-gray-900 dark:text-gray-100">
                  {customer.flights}
                </TableCell>
                
                <TableCell className="text-gray-900 dark:text-gray-100">
                  {formatNumber(customer.revenue)} ₽
                </TableCell>
                
                <TableCell>
                  <div className="flex items-center gap-1 text-gray-900 dark:text-gray-100">
                    <Calendar className="w-4 h-4 text-gray-400" />
                    {new Date(customer.lastFlight).toLocaleDateString('ru-RU')}
                  </div>
                </TableCell>
                
                <TableCell>
                  {getActivityBadge(customer.activity)}
                </TableCell>
                
                <TableCell>
                  <Button size="sm" variant="outline" className="flex items-center gap-1">
                    <Send className="w-3 h-3" />
                    Предложить рейс
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>
    </div>
  )
}