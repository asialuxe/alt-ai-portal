'use client'

import React, { useRef } from 'react'
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'
import { Button } from './ui/button'
import { Download, FileText, BarChart3, PieChart as PieChartIcon, TrendingUp } from 'lucide-react'
import { cn } from './ui/utils'

// Типы данных для визуализации
export interface ChartData {
  type: 'bar' | 'line' | 'pie' | 'table'
  title: string
  data: any[]
  xKey?: string
  yKey?: string
  colors?: string[]
  columns?: { key: string; label: string; width?: string }[]
}

interface CanvasVisualizationProps {
  visualizationData: ChartData | null
}

// Мок данные для демонстрации
const mockData = {
  sales: {
    type: 'line' as const,
    title: 'Продажи по месяцам',
    data: [
      { month: 'Янв', sales: 4000, target: 3500 },
      { month: 'Фев', sales: 3000, target: 3200 },
      { month: 'Мар', sales: 5000, target: 4000 },
      { month: 'Апр', sales: 4500, target: 4200 },
      { month: 'Май', sales: 6000, target: 5000 },
      { month: 'Июн', sales: 5500, target: 5200 },
    ],
    xKey: 'month',
    yKey: 'sales',
    colors: ['#0073FF', '#BFF205']
  },
  expenses: {
    type: 'pie' as const,
    title: 'Структура расходов',
    data: [
      { name: 'Маркетинг', value: 400, color: '#0073FF' },
      { name: 'Разработка', value: 300, color: '#7BB3FF' },
      { name: 'Операционные', value: 200, color: '#BFF205' },
      { name: 'Офис', value: 100, color: '#9FCC04' },
    ],
    colors: ['#0073FF', '#7BB3FF', '#BFF205', '#9FCC04']
  },
  revenue: {
    type: 'bar' as const,
    title: 'Выручка по продуктам',
    data: [
      { product: 'Продукт A', revenue: 8000, profit: 3000 },
      { product: 'Продукт B', revenue: 6000, profit: 2000 },
      { product: 'Продукт C', revenue: 4000, profit: 1500 },
      { product: 'Продукт D', revenue: 7000, profit: 2500 },
    ],
    xKey: 'product',
    yKey: 'revenue',
    colors: ['#0073FF', '#BFF205']
  },
  employees: {
    type: 'table' as const,
    title: 'Список сотрудников',
    data: [
      { id: 1, name: 'Алексей Иванов', position: 'Senior Developer', salary: '150,000₽', department: 'IT' },
      { id: 2, name: 'Мария Петрова', position: 'UI/UX Designer', salary: '120,000₽', department: 'Дизайн' },
      { id: 3, name: 'Дмитрий Сидоров', position: 'Product Manager', salary: '180,000₽', department: 'Продукт' },
      { id: 4, name: 'Елена Козлова', position: 'Marketing Manager', salary: '130,000₽', department: 'Маркетинг' },
      { id: 5, name: 'Андрей Попов', position: 'Data Analyst', salary: '140,000₽', department: 'Аналитика' },
    ],
    columns: [
      { key: 'name', label: 'Имя', width: '25%' },
      { key: 'position', label: 'Должность', width: '30%' },
      { key: 'salary', label: 'Зарплата', width: '20%' },
      { key: 'department', label: 'Отдел', width: '25%' },
    ]
  }
}

// Функция для определения типа визуализации по запросу
export const getVisualizationFromQuery = (query: string): ChartData | null => {
  const lowerQuery = query.toLowerCase()
  
  if (lowerQuery.includes('продаж') || lowerQuery.includes('продажи') || lowerQuery.includes('динамик')) {
    return mockData.sales
  }
  
  if (lowerQuery.includes('расход') || lowerQuery.includes('трат') || lowerQuery.includes('структур')) {
    return mockData.expenses
  }
  
  if (lowerQuery.includes('выручк') || lowerQuery.includes('доход') || lowerQuery.includes('продукт')) {
    return mockData.revenue
  }
  
  if (lowerQuery.includes('сотрудник') || lowerQuery.includes('персонал') || lowerQuery.includes('команд') || lowerQuery.includes('штат')) {
    return mockData.employees
  }
  
  // По умолчанию показываем продажи
  if (lowerQuery.includes('график') || lowerQuery.includes('диаграмм') || lowerQuery.includes('таблиц') || lowerQuery.includes('данные')) {
    return mockData.sales
  }
  
  return null
}

// Функция экспорта в PDF
const exportToPDF = async (elementRef: React.RefObject<HTMLDivElement>, title: string) => {
  if (!elementRef.current) return
  
  try {
    // Динамически импортируем библиотеки
    const html2canvas = (await import('html2canvas')).default
    const jsPDF = (await import('jspdf')).default
    
    const canvas = await html2canvas(elementRef.current, {
      scale: 2,
      backgroundColor: '#ffffff',
      useCORS: true,
    })
    
    const imgData = canvas.toDataURL('image/png')
    const pdf = new jsPDF('l', 'mm', 'a4') // landscape orientation
    
    const imgWidth = 297 // A4 width in mm (landscape)
    const pageHeight = 210 // A4 height in mm (landscape)
    const imgHeight = (canvas.height * imgWidth) / canvas.width
    let heightLeft = imgHeight
    
    let position = 0
    
    pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight)
    heightLeft -= pageHeight
    
    while (heightLeft >= 0) {
      position = heightLeft - imgHeight
      pdf.addPage()
      pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight)
      heightLeft -= pageHeight
    }
    
    pdf.save(`${title}.pdf`)
  } catch (error) {
    console.error('Ошибка при экспорте PDF:', error)
  }
}

export function CanvasVisualization({ visualizationData }: CanvasVisualizationProps) {
  const chartRef = useRef<HTMLDivElement>(null)
  
  if (!visualizationData) {
    return (
      <div className="text-center space-y-6">
        <div className="w-20 h-20 mx-auto rounded-3xl ai-icon-accent flex items-center justify-center shadow-lg">
          <BarChart3 className="w-10 h-10 text-white" />
        </div>
        <div className="space-y-2">
          <h3 className="text-xl">Канвас результатов</h3>
          <p className="max-w-sm leading-relaxed opacity-60">
            Задайте вопрос о данных, чтобы увидеть визуализацию. Попробуйте: "Покажи продажи", "Таблица сотрудников" или "Структура расходов"
          </p>
        </div>
      </div>
    )
  }

  const renderChart = () => {
    switch (visualizationData.type) {
      case 'line':
        return (
          <ResponsiveContainer width="100%" height={400}>
            <LineChart data={visualizationData.data}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(0, 115, 255, 0.1)" />
              <XAxis 
                dataKey={visualizationData.xKey} 
                tick={{ fill: '#666', fontSize: 12 }}
                axisLine={{ stroke: 'rgba(0, 115, 255, 0.2)' }}
              />
              <YAxis 
                tick={{ fill: '#666', fontSize: 12 }}
                axisLine={{ stroke: 'rgba(0, 115, 255, 0.2)' }}
              />
              <Tooltip 
                contentStyle={{
                  backgroundColor: 'rgba(255, 255, 255, 0.95)',
                  border: '1px solid rgba(0, 115, 255, 0.2)',
                  borderRadius: '12px',
                  backdropFilter: 'blur(10px)'
                }}
              />
              <Legend />
              <Line 
                type="monotone" 
                dataKey={visualizationData.yKey} 
                stroke="#0073FF" 
                strokeWidth={3}
                dot={{ fill: '#0073FF', strokeWidth: 2, r: 4 }}
                name="Продажи"
              />
              <Line 
                type="monotone" 
                dataKey="target" 
                stroke="#BFF205" 
                strokeWidth={2}
                strokeDasharray="5 5"
                dot={{ fill: '#BFF205', strokeWidth: 2, r: 3 }}
                name="Цель"
              />
            </LineChart>
          </ResponsiveContainer>
        )
      
      case 'bar':
        return (
          <ResponsiveContainer width="100%" height={400}>
            <BarChart data={visualizationData.data}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(0, 115, 255, 0.1)" />
              <XAxis 
                dataKey={visualizationData.xKey} 
                tick={{ fill: '#666', fontSize: 12 }}
                axisLine={{ stroke: 'rgba(0, 115, 255, 0.2)' }}
              />
              <YAxis 
                tick={{ fill: '#666', fontSize: 12 }}
                axisLine={{ stroke: 'rgba(0, 115, 255, 0.2)' }}
              />
              <Tooltip 
                contentStyle={{
                  backgroundColor: 'rgba(255, 255, 255, 0.95)',
                  border: '1px solid rgba(0, 115, 255, 0.2)',
                  borderRadius: '12px',
                  backdropFilter: 'blur(10px)'
                }}
              />
              <Legend />
              <Bar 
                dataKey={visualizationData.yKey} 
                fill="#0073FF" 
                radius={[4, 4, 0, 0]}
                name="Выручка"
              />
              <Bar 
                dataKey="profit" 
                fill="#BFF205" 
                radius={[4, 4, 0, 0]}
                name="Прибыль"
              />
            </BarChart>
          </ResponsiveContainer>
        )
      
      case 'pie':
        return (
          <ResponsiveContainer width="100%" height={400}>
            <PieChart>
              <Pie
                data={visualizationData.data}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={120}
                paddingAngle={5}
                dataKey="value"
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(1)}%`}
              >
                {visualizationData.data.map((entry, index) => (
                  <Cell 
                    key={`cell-${index}`} 
                    fill={visualizationData.colors?.[index] || '#0073FF'} 
                  />
                ))}
              </Pie>
              <Tooltip 
                contentStyle={{
                  backgroundColor: 'rgba(255, 255, 255, 0.95)',
                  border: '1px solid rgba(0, 115, 255, 0.2)',
                  borderRadius: '12px',
                  backdropFilter: 'blur(10px)'
                }}
              />
            </PieChart>
          </ResponsiveContainer>
        )
      
      case 'table':
        return (
          <div className="w-full overflow-hidden rounded-2xl border border-white/20 glass-panel">
            <table className="w-full">
              <thead>
                <tr className="border-b border-white/10 bg-white/5">
                  {visualizationData.columns?.map((col) => (
                    <th
                      key={col.key}
                      className="px-6 py-4 text-left font-medium text-slate-700"
                      style={{ width: col.width }}
                    >
                      {col.label}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {visualizationData.data.map((row, index) => (
                  <tr
                    key={index}
                    className="border-b border-white/5 hover:bg-white/5 transition-colors duration-150"
                  >
                    {visualizationData.columns?.map((col) => (
                      <td key={col.key} className="px-6 py-4 text-slate-600">
                        {row[col.key]}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )
      
      default:
        return null
    }
  }

  const getIcon = () => {
    switch (visualizationData.type) {
      case 'line':
        return <TrendingUp className="w-5 h-5" />
      case 'bar':
        return <BarChart3 className="w-5 h-5" />
      case 'pie':
        return <PieChartIcon className="w-5 h-5" />
      case 'table':
        return <FileText className="w-5 h-5" />
      default:
        return <BarChart3 className="w-5 h-5" />
    }
  }

  return (
    <div ref={chartRef} className="w-full space-y-6">
      {/* Заголовок с кнопкой экспорта */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className={cn(
            "w-12 h-12 rounded-2xl flex items-center justify-center shadow-lg",
            visualizationData.type === 'table' ? 'ai-icon-secondary' : 'ai-icon-primary'
          )}>
            {getIcon()}
          </div>
          <div>
            <h3 className="text-xl font-medium">{visualizationData.title}</h3>
            <p className="text-sm opacity-60">
              {visualizationData.type === 'table' ? 'Табличные данные' : 'Интерактивная диаграмма'}
            </p>
          </div>
        </div>
        
        <Button
          onClick={() => exportToPDF(chartRef, visualizationData.title)}
          className="glass-button-active rounded-2xl px-4 py-2 glass-hover"
          size="sm"
        >
          <Download className="w-4 h-4 mr-2" />
          PDF
        </Button>
      </div>

      {/* Визуализация */}
      <div className="glass-panel rounded-2xl p-6">
        {renderChart()}
      </div>

      {/* Дополнительная информация */}
      <div className="glass-card rounded-2xl p-4">
        <div className="flex items-center justify-between text-sm">
          <span className="opacity-60">
            {visualizationData.type === 'table' 
              ? `${visualizationData.data.length} записей`
              : `${visualizationData.data.length} точек данных`
            }
          </span>
          <span className="opacity-60">
            Обновлено: {new Date().toLocaleTimeString()}
          </span>
        </div>
      </div>
    </div>
  )
}