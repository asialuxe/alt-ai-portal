import React from 'react'
import { Eye } from 'lucide-react'
import { Button } from '../../ui/button'
import { Message } from '../types'

interface ViewVisualizationButtonProps {
  message: Message
  isMobile: boolean
  onView: () => void
}

export function ViewVisualizationButton({ message, isMobile, onView }: ViewVisualizationButtonProps) {
  if (!message.hasVisualization || !isMobile) return null

  return (
    <Button onClick={onView} className="mt-3 liquid-nav-pill" size="sm">
      <Eye className="w-4 h-4 mr-2" />
      Посмотреть
    </Button>
  )
}