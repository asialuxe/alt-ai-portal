import { MessageCircle, Command, Plane, DollarSign, TrendingUp, Wallet } from 'lucide-react'
import { MenuItem } from './types'

export const menuItems: MenuItem[] = [
  { id: 'chat', label: 'ИИ чат', icon: MessageCircle },
  { 
    id: 'analytics', 
    label: 'Analytics Hub', 
    icon: Command,
    children: [
      { id: 'analytics-master', label: 'Master Board', icon: Command },
      { id: 'analytics-flights', label: 'Flights Hub', icon: Plane }
    ]
  },
  { 
    id: 'finance', 
    label: 'Finance Hub', 
    icon: DollarSign,
    children: [
      { id: 'finance-dashboard', label: 'Финансовая сводка', icon: DollarSign },
      { id: 'finance-cashflow', label: 'Cash Flow', icon: TrendingUp },
      { id: 'finance-transactions', label: 'Транзакции', icon: Wallet }
    ]
  },
]

export const FILE_ACCEPT_TYPES = "image/*,video/*,audio/*,.pdf,.doc,.docx,.xls,.xlsx,.ppt,.pptx,.txt,.csv"