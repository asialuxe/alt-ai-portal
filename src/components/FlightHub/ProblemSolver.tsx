'use client'

import React from 'react'
import { Card } from '../ui/card'
import { Button } from '../ui/button'
import { Badge } from '../ui/badge'
import { AlertTriangle, Clock, CheckCircle, User } from 'lucide-react'

const problems = [
  {
    id: 1,
    title: 'Задержка рейса FL-9012',
    category: 'операции',
    description: 'Погодные условия в Праге',
    assignee: 'Иванов И.И.',
    timeOpen: '2ч 15м',
    priority: 'high'
  },
  {
    id: 2,
    title: 'Неполные документы AZ-5678',
    category: 'документы',
    description: 'Отсутствует разрешение на полет',
    assignee: 'Петрова А.С.',
    timeOpen: '45м',
    priority: 'medium'
  },
  {
    id: 3,
    title: 'Просроченная оплата SU-1234',
    category: 'оплата',
    description: 'Клиент не ответил на напоминание',
    assignee: 'Сидоров П.В.',
    timeOpen: '1ч 30м',
    priority: 'high'
  },
]

export function ProblemSolver() {
  return (
    <div className="h-full p-6 space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-medium text-gray-900 dark:text-gray-100">
          Problem Solver
        </h2>
        <div className="text-sm text-gray-600 dark:text-gray-400">
          {problems.length} активных проблем
        </div>
      </div>

      <div className="space-y-4">
        {problems.map((problem) => (
          <Card key={problem.id} className="p-6 bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-800">
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1 space-y-3">
                <div className="flex items-center gap-3">
                  <AlertTriangle className={`w-5 h-5 ${
                    problem.priority === 'high' ? 'text-red-500' : 'text-yellow-500'
                  }`} />
                  <h3 className="font-medium text-gray-900 dark:text-gray-100">
                    {problem.title}
                  </h3>
                  <Badge variant={problem.priority === 'high' ? 'destructive' : 'secondary'}>
                    {problem.category}
                  </Badge>
                </div>
                
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  {problem.description}
                </p>
                
                <div className="flex items-center gap-4 text-sm text-gray-600 dark:text-gray-400">
                  <div className="flex items-center gap-1">
                    <User className="w-4 h-4" />
                    <span>{problem.assignee}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock className="w-4 h-4" />
                    <span>{problem.timeOpen}</span>
                  </div>
                </div>
              </div>
              
              <Button 
                size="sm" 
                className="bg-green-600 hover:bg-green-700 text-white"
              >
                <CheckCircle className="w-4 h-4 mr-2" />
                Решено
              </Button>
            </div>
          </Card>
        ))}
      </div>

      {problems.length === 0 && (
        <div className="text-center space-y-4 py-12">
          <CheckCircle className="w-16 h-16 text-green-500 mx-auto" />
          <div>
            <h3 className="text-lg font-medium text-gray-900 dark:text-gray-100 mb-2">
              Все проблемы решены
            </h3>
            <p className="text-gray-600 dark:text-gray-400">
              На данный момент активных проблем нет
            </p>
          </div>
        </div>
      )}
    </div>
  )
}