'use client'

import React, { useState } from 'react'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table'
import { Badge } from '../ui/badge'
import { Button } from '../ui/button'
import { Card } from '../ui/card'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select'
import { CheckCircle, Clock, AlertTriangle, Users, FileText, Shield } from 'lucide-react'
import { cn } from '../ui/utils'

// Мок данные для рейсов
const flights = [
  {
    id: 'SU-1234',
    date: '2025-01-07',
    time: '14:30',
    destination: 'Анталия',
    aircraft: 'B737-800',
    capacity: 189,
    booked: 161,
    occupancy: 85,
    payment: 'paid',
    documents: 'complete',
    crew: 'assigned',
    status: 'ready'
  },
  {
    id: 'AZ-5678',
    date: '2025-01-07',
    time: '15:45',
    destination: 'Стамбул',
    aircraft: 'A320',
    capacity: 180,
    booked: 166,
    occupancy: 92,
    payment: 'paid',
    documents: 'complete',
    crew: 'assigned',
    status: 'boarding'
  },
  {
    id: 'FL-9012',
    date: '2025-01-07',
    time: '16:20',
    destination: 'Прага',
    aircraft: 'B737-800',
    capacity: 189,
    booked: 147,
    occupancy: 78,
    payment: 'pending',
    documents: 'incomplete',
    crew: 'assigned',
    status: 'delayed'
  },
  {
    id: 'TR-3456',
    date: '2025-01-08',
    time: '09:15',
    destination: 'Бодрум',
    aircraft: 'A320',
    capacity: 180,
    booked: 158,
    occupancy: 88,
    payment: 'paid',
    documents: 'complete',
    crew: 'assigned',
    status: 'scheduled'
  },
  {
    id: 'MX-7890',
    date: '2025-01-08',
    time: '11:30',
    destination: 'Сочи',
    aircraft: 'B737-800',
    capacity: 189,
    booked: 155,
    occupancy: 82,
    payment: 'paid',
    documents: 'review',
    crew: 'pending',
    status: 'maintenance'
  },
  {
    id: 'CX-2468',
    date: '2025-01-08',
    time: '13:45',
    destination: 'Дубай',
    aircraft: 'A320',
    capacity: 180,
    booked: 162,
    occupancy: 90,
    payment: 'paid',
    documents: 'complete',
    crew: 'assigned',
    status: 'scheduled'
  },
  {
    id: 'QW-1357',
    date: '2025-01-09',
    time: '08:00',
    destination: 'Карловы Вары',
    aircraft: 'EMB-190',
    capacity: 100,
    booked: 95,
    occupancy: 95,
    payment: 'paid',
    documents: 'complete',
    crew: 'assigned',
    status: 'scheduled'
  },
]

const statusColors = {
  'ready': 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
  'boarding': 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200',
  'delayed': 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200',
  'scheduled': 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200',
  'maintenance': 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200',
}

const getStatusIcon = (status: string) => {
  switch (status) {
    case 'ready':
    case 'boarding':
      return <CheckCircle className="w-4 h-4" />
    case 'delayed':
      return <Clock className="w-4 h-4" />
    case 'maintenance':
      return <AlertTriangle className="w-4 h-4" />
    default:
      return null
  }
}

const getIndicatorColor = (status: string, type: 'payment' | 'documents' | 'crew') => {
  if (type === 'payment') {
    return status === 'paid' ? 'bg-green-500' : status === 'pending' ? 'bg-yellow-500' : 'bg-red-500'
  }
  if (type === 'documents') {
    return status === 'complete' ? 'bg-green-500' : status === 'review' ? 'bg-yellow-500' : 'bg-red-500'
  }
  if (type === 'crew') {
    return status === 'assigned' ? 'bg-green-500' : status === 'pending' ? 'bg-yellow-500' : 'bg-red-500'
  }
  return 'bg-gray-500'
}

export function OperationsBoard() {
  const [filterDestination, setFilterDestination] = useState<string>('all')
  const [filterStatus, setFilterStatus] = useState<string>('all')
  const [filterDate, setFilterDate] = useState<string>('all')

  const destinations = Array.from(new Set(flights.map(f => f.destination)))
  const statuses = Array.from(new Set(flights.map(f => f.status)))
  const dates = Array.from(new Set(flights.map(f => f.date)))

  const filteredFlights = flights.filter(flight => {
    return (
      (filterDestination === 'all' || flight.destination === filterDestination) &&
      (filterStatus === 'all' || flight.status === filterStatus) &&
      (filterDate === 'all' || flight.date === filterDate)
    )
  })

  return (
    <div className="h-full p-6 space-y-6">
      {/* Заголовок и фильтры */}
      <div className="flex flex-col sm:flex-row gap-4 justify-between items-start sm:items-center">
        <h2 className="text-xl font-medium text-gray-900 dark:text-gray-100">
          Operations Board
        </h2>
        
        <div className="flex gap-2">
          <Select value={filterDate} onValueChange={setFilterDate}>
            <SelectTrigger className="w-40">
              <SelectValue placeholder="Дата" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Все даты</SelectItem>
              {dates.map(date => (
                <SelectItem key={date} value={date}>
                  {new Date(date).toLocaleDateString('ru-RU')}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Select value={filterDestination} onValueChange={setFilterDestination}>
            <SelectTrigger className="w-40">
              <SelectValue placeholder="Направление" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Все направления</SelectItem>
              {destinations.map(dest => (
                <SelectItem key={dest} value={dest}>{dest}</SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Select value={filterStatus} onValueChange={setFilterStatus}>
            <SelectTrigger className="w-40">
              <SelectValue placeholder="Статус" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Все статусы</SelectItem>
              {statuses.map(status => (
                <SelectItem key={status} value={status}>
                  {status.charAt(0).toUpperCase() + status.slice(1)}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Статистика по фильтрам */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <Card className="p-4 bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-800">
          <div className="text-center">
            <div className="text-2xl font-bold text-gray-900 dark:text-gray-100">
              {filteredFlights.length}
            </div>
            <div className="text-sm text-gray-600 dark:text-gray-400">Рейсов</div>
          </div>
        </Card>

        <Card className="p-4 bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-800">
          <div className="text-center">
            <div className="text-2xl font-bold text-gray-900 dark:text-gray-100">
              {filteredFlights.reduce((acc, f) => acc + f.booked, 0)}
            </div>
            <div className="text-sm text-gray-600 dark:text-gray-400">Пассажиров</div>
          </div>
        </Card>

        <Card className="p-4 bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-800">
          <div className="text-center">
            <div className="text-2xl font-bold text-gray-900 dark:text-gray-100">
              {Math.round(filteredFlights.reduce((acc, f) => acc + f.occupancy, 0) / filteredFlights.length)}%
            </div>
            <div className="text-sm text-gray-600 dark:text-gray-400">Средняя загрузка</div>
          </div>
        </Card>

        <Card className="p-4 bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-800">
          <div className="text-center">
            <div className="text-2xl font-bold text-green-600 dark:text-green-400">
              {filteredFlights.filter(f => f.payment === 'paid').length}
            </div>
            <div className="text-sm text-gray-600 dark:text-gray-400">Оплачено</div>
          </div>
        </Card>
      </div>

      {/* Таблица рейсов */}
      <Card className="bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-800">
        <Table>
          <TableHeader>
            <TableRow className="border-gray-200 dark:border-gray-800">
              <TableHead className="text-gray-900 dark:text-gray-100">Рейс</TableHead>
              <TableHead className="text-gray-900 dark:text-gray-100">Дата/Время</TableHead>
              <TableHead className="text-gray-900 dark:text-gray-100">Направление</TableHead>
              <TableHead className="text-gray-900 dark:text-gray-100">Борт</TableHead>
              <TableHead className="text-gray-900 dark:text-gray-100">Загрузка</TableHead>
              <TableHead className="text-gray-900 dark:text-gray-100">Готовность</TableHead>
              <TableHead className="text-gray-900 dark:text-gray-100">Статус</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredFlights.map((flight) => (
              <TableRow key={flight.id} className="border-gray-200 dark:border-gray-800">
                <TableCell className="font-mono text-sm">
                  {flight.id}
                </TableCell>
                
                <TableCell>
                  <div className="space-y-1">
                    <div className="text-sm font-medium text-gray-900 dark:text-gray-100">
                      {new Date(flight.date).toLocaleDateString('ru-RU')}
                    </div>
                    <div className="text-sm text-gray-600 dark:text-gray-400 font-mono">
                      {flight.time}
                    </div>
                  </div>
                </TableCell>
                
                <TableCell className="font-medium text-gray-900 dark:text-gray-100">
                  {flight.destination}
                </TableCell>
                
                <TableCell className="font-mono text-sm text-gray-900 dark:text-gray-100">
                  {flight.aircraft}
                </TableCell>
                
                <TableCell>
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <Users className="w-4 h-4 text-gray-400" />
                      <span className="text-sm font-medium text-gray-900 dark:text-gray-100">
                        {flight.booked}/{flight.capacity}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-12 bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                        <div 
                          className={cn(
                            "h-2 rounded-full",
                            flight.occupancy >= 90 ? "bg-red-500" : 
                            flight.occupancy >= 80 ? "bg-yellow-500" : "bg-green-500"
                          )}
                          style={{ width: `${flight.occupancy}%` }}
                        />
                      </div>
                      <span className="text-sm font-medium text-gray-900 dark:text-gray-100">
                        {flight.occupancy}%
                      </span>
                    </div>
                  </div>
                </TableCell>
                
                <TableCell>
                  <div className="flex items-center gap-2">
                    <div className="flex items-center gap-1">
                      <div className={cn("w-2 h-2 rounded-full", getIndicatorColor(flight.payment, 'payment'))} />
                      <span className="text-xs text-gray-600 dark:text-gray-400">Оплата</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <div className={cn("w-2 h-2 rounded-full", getIndicatorColor(flight.documents, 'documents'))} />
                      <span className="text-xs text-gray-600 dark:text-gray-400">Док.</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <div className={cn("w-2 h-2 rounded-full", getIndicatorColor(flight.crew, 'crew'))} />
                      <span className="text-xs text-gray-600 dark:text-gray-400">Экипаж</span>
                    </div>
                  </div>
                </TableCell>
                
                <TableCell>
                  <Badge 
                    className={cn(
                      "flex items-center gap-1 w-fit",
                      statusColors[flight.status as keyof typeof statusColors]
                    )}
                  >
                    {getStatusIcon(flight.status)}
                    {flight.status.charAt(0).toUpperCase() + flight.status.slice(1)}
                  </Badge>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>

      {/* Легенда */}
      <Card className="p-4 bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-800">
        <div className="space-y-4">
          <h3 className="text-sm font-medium text-gray-900 dark:text-gray-100">Легенда</h3>
          
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="space-y-2">
              <div className="text-sm font-medium text-gray-900 dark:text-gray-100">Оплата</div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-green-500" />
                <span className="text-sm text-gray-600 dark:text-gray-400">Оплачено</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-yellow-500" />
                <span className="text-sm text-gray-600 dark:text-gray-400">Ожидает</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-red-500" />
                <span className="text-sm text-gray-600 dark:text-gray-400">Просрочено</span>
              </div>
            </div>
            
            <div className="space-y-2">
              <div className="text-sm font-medium text-gray-900 dark:text-gray-100">Документы</div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-green-500" />
                <span className="text-sm text-gray-600 dark:text-gray-400">Готово</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-yellow-500" />
                <span className="text-sm text-gray-600 dark:text-gray-400">На проверке</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-red-500" />
                <span className="text-sm text-gray-600 dark:text-gray-400">Неполные</span>
              </div>
            </div>
            
            <div className="space-y-2">
              <div className="text-sm font-medium text-gray-900 dark:text-gray-100">Экипаж</div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-green-500" />
                <span className="text-sm text-gray-600 dark:text-gray-400">Назначен</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-yellow-500" />
                <span className="text-sm text-gray-600 dark:text-gray-400">Ожидает</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-red-500" />
                <span className="text-sm text-gray-600 dark:text-gray-400">Не назначен</span>
              </div>
            </div>
          </div>
        </div>
      </Card>
    </div>
  )
}