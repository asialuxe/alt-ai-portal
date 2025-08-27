'use client'

import React, { useState } from 'react'
import { Input } from '../ui/input'
import { Button } from '../ui/button'
import { Card } from '../ui/card'
import { Search, Copy, Terminal } from 'lucide-react'

const examples = [
  'Покажи выручку по Анталии за декабрь',
  'Сколько рейсов задержано сегодня?',
  'Топ-3 направления по загрузке',
  'Средняя загрузка по Стамбулу'
]

export function CommandCenter() {
  const [query, setQuery] = useState('')
  const [result, setResult] = useState<string | null>(null)

  const handleSearch = () => {
    if (!query.trim()) return

    // Мок обработка запроса
    setTimeout(() => {
      if (query.toLowerCase().includes('выручка')) {
        setResult('Выручка по Анталии за декабрь: 4,850,000 ₽ (+15.3% к ноябрю)')
      } else if (query.toLowerCase().includes('задержан')) {
        setResult('Задержанных рейсов сегодня: 2 из 14 (14.3%)')
      } else if (query.toLowerCase().includes('топ') && query.toLowerCase().includes('направлен')) {
        setResult('Топ-3: Анталия (92%), Стамбул (88%), Сочи (85%)')
      } else if (query.toLowerCase().includes('загрузка')) {
        setResult('Средняя загрузка по Стамбулу: 88.5% (выше среднего на 3.2%)')
      } else {
        setResult('Результат: ' + Math.floor(Math.random() * 1000) + ' записей найдено')
      }
    }, 1000)
  }

  const copyResult = () => {
    if (result) {
      navigator.clipboard.writeText(result)
    }
  }

  return (
    <div className="h-full p-6 space-y-6">
      <div className="space-y-4">
        <div className="text-center space-y-2">
          <div className="w-20 h-20 mx-auto rounded-3xl bg-gray-100 dark:bg-gray-800 flex items-center justify-center">
            <Terminal className="w-8 h-8 text-gray-600 dark:text-gray-400" />
          </div>
          <h2 className="text-xl font-medium text-gray-900 dark:text-gray-100">
            Natural Language Command Center
          </h2>
          <p className="text-gray-600 dark:text-gray-400 max-w-md mx-auto">
            Задавайте вопросы на естественном языке и получайте мгновенные ответы
          </p>
        </div>

        <div className="max-w-2xl mx-auto space-y-4">
          <div className="flex gap-2">
            <Input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Введите ваш запрос..."
              className="flex-1"
              onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
            />
            <Button onClick={handleSearch} disabled={!query.trim()}>
              <Search className="w-4 h-4" />
            </Button>
          </div>

          {result && (
            <Card className="p-4 bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-800">
              <div className="flex justify-between items-start gap-4">
                <div className="flex-1">
                  <div className="text-sm text-blue-600 dark:text-blue-400 mb-1">Результат:</div>
                  <div className="text-blue-900 dark:text-blue-100 font-medium">
                    {result}
                  </div>
                </div>
                <Button size="sm" variant="outline" onClick={copyResult}>
                  <Copy className="w-3 h-3" />
                </Button>
              </div>
            </Card>
          )}
        </div>
      </div>

      <div className="max-w-2xl mx-auto">
        <div className="text-sm text-gray-600 dark:text-gray-400 mb-3">
          Примеры запросов:
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
          {examples.map((example, index) => (
            <Button
              key={index}
              variant="ghost"
              className="text-left justify-start text-sm h-auto p-3 bg-gray-50 dark:bg-gray-900 hover:bg-gray-100 dark:hover:bg-gray-800"
              onClick={() => {
                setQuery(example)
                setResult(null)
              }}
            >
              {example}
            </Button>
          ))}
        </div>
      </div>
    </div>
  )
}