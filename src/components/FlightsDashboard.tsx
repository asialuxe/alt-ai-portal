'use client'

import React from 'react'
import { Plane, Calendar, MapPin, Sparkles } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card'
import { Badge } from './ui/badge'

export function FlightsDashboard() {
  return (
    <div className="h-full overflow-y-auto glass-scroll p-6 space-y-8">
      {/* Header */}
      <div className="text-center space-y-4">
        <div className="w-16 h-16 rounded-3xl ai-icon-primary flex items-center justify-center mx-auto shadow-lg">
          <Plane className="w-8 h-8 text-liquid-blue" />
        </div>
        <div>
          <h1 className="text-3xl font-semibold text-liquid-text-primary">Flights Hub</h1>
          <p className="text-liquid-text-secondary mt-2">
            Аналитика и мониторинг авиарейсов
          </p>
        </div>
      </div>

      {/* Empty State Content */}
      <div className="max-w-2xl mx-auto space-y-6">
        <Card className="liquid-kpi text-center">
          <CardHeader className="pb-4">
            <div className="w-12 h-12 rounded-2xl ai-icon-primary flex items-center justify-center mx-auto mb-4">
              <MapPin className="w-6 h-6 text-liquid-blue" />
            </div>
            <CardTitle className="text-lg">Центр управления рейсами</CardTitle>
            <CardDescription>
              Мониторинг чартерных и регулярных рейсов в реальном времени
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="ios-glass-material rounded-2xl p-4">
                <div className="text-2xl font-semibold text-liquid-text-primary">—</div>
                <div className="text-sm text-liquid-text-secondary">Активных рейсов</div>
              </div>
              <div className="ios-glass-material rounded-2xl p-4">
                <div className="text-2xl font-semibold text-liquid-text-primary">—</div>
                <div className="text-sm text-liquid-text-secondary">Заполняемость</div>
              </div>
              <div className="ios-glass-material rounded-2xl p-4">
                <div className="text-2xl font-semibold text-liquid-text-primary">—</div>
                <div className="text-sm text-liquid-text-secondary">Выручка</div>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Card className="liquid-kpi">
            <CardHeader>
              <div className="w-10 h-10 rounded-2xl ai-icon-primary flex items-center justify-center mb-3">
                <Calendar className="w-5 h-5 text-liquid-blue" />
              </div>
              <CardTitle className="text-base">Планирование рейсов</CardTitle>
              <CardDescription>
                Автоматическое планирование и оптимизация расписания
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Badge variant="secondary" className="ios-glass-material">
                В разработке
              </Badge>
            </CardContent>
          </Card>

          <Card className="liquid-kpi">
            <CardHeader>
              <div className="w-10 h-10 rounded-2xl ai-icon-primary flex items-center justify-center mb-3">
                <Plane className="w-5 h-5 text-liquid-blue" />
              </div>
              <CardTitle className="text-base">Мониторинг флота</CardTitle>
              <CardDescription>
                Отслеживание состояния воздушных судов
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Badge variant="secondary" className="ios-glass-material">
                В разработке
              </Badge>
            </CardContent>
          </Card>
        </div>

        <Card className="liquid-kpi-accent text-center">
          <CardHeader>
            <div className="w-12 h-12 rounded-2xl ai-icon-user flex items-center justify-center mx-auto mb-4">
              <Sparkles className="w-6 h-6 text-liquid-lime" />
            </div>
            <CardTitle className="text-lg">Готов к интеграции</CardTitle>
            <CardDescription>
              Система готова к подключению API авиакомпаний и систем бронирования. 
              Поддерживается интеграция с основными GDS системами.
            </CardDescription>
          </CardHeader>
        </Card>

        <div className="text-center space-y-3">
          <p className="text-sm text-liquid-text-secondary">
            Поддерживаемые системы бронирования
          </p>
          <div className="flex justify-center gap-3 text-xs text-liquid-text-secondary">
            <span>Amadeus</span>
            <span>•</span>
            <span>Sabre</span>
            <span>•</span>
            <span>Galileo</span>
            <span>•</span>
            <span>Worldspan</span>
          </div>
        </div>
      </div>
    </div>
  )
}