'use client'

import React from 'react'
import { Button } from './ui/button'
import { BarChart3, PieChart, TrendingUp, Users, Zap, DollarSign } from 'lucide-react'

interface QuickTemplate {
  id: string
  label: string
  query: string
  icon: React.ReactNode
  category: 'analytics' | 'reports' | 'data'
}

const templates: QuickTemplate[] = [
  {
    id: 'sales-trend',
    label: 'Динамика продаж',
    query: 'Покажи продажи по месяцам',
    icon: <TrendingUp className="w-4 h-4" />,
    category: 'analytics'
  },
  {
    id: 'expenses-structure',
    label: 'Структура расходов',
    query: 'Покажи структуру расходов',
    icon: <PieChart className="w-4 h-4" />,
    category: 'analytics'
  },
  {
    id: 'revenue-products',
    label: 'Выручка по продуктам',
    query: 'Покажи выручку по продуктам',
    icon: <BarChart3 className="w-4 h-4" />,
    category: 'analytics'
  },
  {
    id: 'team-table',
    label: 'Таблица команды',
    query: 'Покажи таблицу сотрудников',
    icon: <Users className="w-4 h-4" />,
    category: 'reports'
  },
  {
    id: 'performance',
    label: 'Показатели',
    query: 'Покажи ключевые показатели',
    icon: <Zap className="w-4 h-4" />,
    category: 'data'
  },
  {
    id: 'profit-analysis',
    label: 'Анализ прибыли',
    query: 'Проанализируй прибыль по продуктам',
    icon: <DollarSign className="w-4 h-4" />,
    category: 'analytics'
  }
]

interface QuickTemplatesProps {
  onSelectTemplate: (query: string) => void
  className?: string
}

export function QuickTemplates({ onSelectTemplate, className = '' }: QuickTemplatesProps) {
  const categories = {
    analytics: 'Аналитика',
    reports: 'Отчеты',
    data: 'Данные'
  }

  const groupedTemplates = templates.reduce((acc, template) => {
    if (!acc[template.category]) {
      acc[template.category] = []
    }
    acc[template.category].push(template)
    return acc
  }, {} as Record<string, QuickTemplate[]>)

  return (
    <div className={`space-y-4 ${className}`}>
      <div>
        <h4 className="text-sm font-medium opacity-80 mb-3">Быстрые запросы</h4>
      </div>
      
      <div className="space-y-3">
        {Object.entries(groupedTemplates).map(([category, categoryTemplates]) => (
          <div key={category} className="space-y-2">
            <h5 className="text-xs opacity-60 uppercase tracking-wider">
              {categories[category as keyof typeof categories]}
            </h5>
            <div className="grid grid-cols-2 gap-2">
              {categoryTemplates.map((template) => (
                <Button
                  key={template.id}
                  variant="ghost"
                  size="sm"
                  onClick={() => onSelectTemplate(template.query)}
                  className="glass-button rounded-xl p-3 h-auto flex flex-col items-start gap-1 glass-hover text-left"
                >
                  <div className="flex items-center gap-2">
                    {template.icon}
                    <span className="text-xs font-medium">{template.label}</span>
                  </div>
                </Button>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}