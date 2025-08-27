import React from 'react'
import { Message } from '../types'

interface ContextualMessageBadgeProps {
  message: Message
}

export function ContextualMessageBadge({ message }: ContextualMessageBadgeProps) {
  if (!message.isContextual || !message.contextSource) return null

  return (
    <div className="text-xs mb-2 opacity-70 liquid-nav-pill px-2 py-1 rounded-lg inline-block">
      из {message.contextSource}
    </div>
  )
}