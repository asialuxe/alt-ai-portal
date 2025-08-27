'use client'

import React from 'react'
import { BarChart3, Building2, Sparkles } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card'
import { useIsMobile } from './ui/use-mobile'

export function MasterHub() {
  const isMobile = useIsMobile()

  return (
    <div className="h-full overflow-y-auto glass-scroll p-6 space-y-8">
      {/* Header */}
      <div className="text-center space-y-4">
        <div className="w-16 h-16 rounded-3xl ai-icon-primary flex items-center justify-center mx-auto shadow-lg">
          <BarChart3 className="w-8 h-8 text-liquid-blue" />
        </div>
        <div>
          <h1 className="text-3xl font-semibold text-liquid-text-primary">Master Board</h1>
          <p className="text-liquid-text-secondary mt-2">
            Объединенная аналитическая панель туристического бизнеса
          </p>
        </div>
      </div>

      {/* Empty State Content */}
      <div className="max-w-2xl mx-auto space-y-6">
        <Card className="liquid-kpi text-center">
          <CardHeader className="pb-4">
            <div className="w-12 h-12 rounded-2xl ai-icon-primary flex items-center justify-center mx-auto mb-4">
              <Building2 className="w-6 h-6 text-liquid-blue" />
            </div>
            <CardTitle className="text-lg">Центр управления данными</CardTitle>
            <CardDescription>
              Здесь будет отображаться сводная информация по всем направлениям бизнеса
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="ios-glass-material rounded-2xl p-4">
                <div className="text-2xl font-semibold text-liquid-text-primary">—</div>
                <div className="text-sm text-liquid-text-secondary">Общая выручка</div>
              </div>
              <div className="ios-glass-material rounded-2xl p-4">
                <div className="text-2xl font-semibold text-liquid-text-primary">—</div>
                <div className="text-sm text-liquid-text-secondary">Активные проекты</div>
              </div>
              <div className="ios-glass-material rounded-2xl p-4">
                <div className="text-2xl font-semibold text-liquid-text-primary">—</div>
                <div className="text-sm text-liquid-text-secondary">Клиенты</div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="liquid-kpi-accent text-center">
          <CardHeader>
            <div className="w-12 h-12 rounded-2xl ai-icon-user flex items-center justify-center mx-auto mb-4">
              <Sparkles className="w-6 h-6 text-liquid-lime" />
            </div>
            <CardTitle className="text-lg">Готов к настройке</CardTitle>
            <CardDescription>
              Аналитическая панель готова к интеграции с вашими данными. 
              Подключите источники данных для получения актуальной аналитики.
            </CardDescription>
          </CardHeader>
        </Card>

        <div className="text-center space-y-3">
          <p className="text-sm text-liquid-text-secondary">
            Платформа поддерживает интеграцию с различными источниками данных
          </p>
          <div className="flex justify-center gap-3 text-xs text-liquid-text-secondary">
            <span>BigQuery</span>
            <span>•</span>
            <span>PostgreSQL</span>
            <span>•</span>
            <span>REST API</span>
            <span>•</span>
            <span>GraphQL</span>
          </div>
        </div>
      </div>
    </div>
  )
}