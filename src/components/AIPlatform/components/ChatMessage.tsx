import React from 'react'
import { Sparkles, User } from 'lucide-react'
import { cn } from '../../ui/utils'
import { Message } from '../types'
import { ImageWithFallback } from '../../figma/ImageWithFallback'
import { MessageAttachments } from './MessageAttachments'
import { ContextualMessageBadge } from './ContextualMessageBadge'
import { ViewVisualizationButton } from './ViewVisualizationButton'

interface ChatMessageProps {
  message: Message
  isMobile: boolean
  onViewVisualization: () => void
}

export function ChatMessage({ message, isMobile, onViewVisualization }: ChatMessageProps) {
  return (
    <div
      className={cn(
        "flex gap-4",
        message.isUser ? "justify-end" : "justify-start"
      )}
    >
      {!message.isUser && (
        <div className={cn(
          "rounded-2xl ai-icon-primary flex items-center justify-center flex-shrink-0 shadow-lg",
          isMobile ? "w-10 h-10" : "w-9 h-9"
        )}>
          <Sparkles className={cn(
            "text-accent",
            isMobile ? "w-6 h-6" : "w-5 h-5"
          )} />
        </div>
      )}
      <div
        className={cn(
          "p-4 rounded-3xl ios-glass-material",
          isMobile ? "max-w-[85%]" : "max-w-[80%]",
          message.isUser
            ? "message-bubble-user text-liquid-text-primary"
            : "message-bubble-ai text-liquid-text-primary",
          message.hasVisualization && "border-l-4 border-l-liquid-lime",
          message.isContextual && "border-l-4 border-l-liquid-blue",
          isMobile && "smooth-transition"
        )}
      >
        <div className={cn(
          "text-xs mb-2 font-medium",
          isMobile ? "text-liquid-text-secondary" : "opacity-70"
        )}>
          {message.isUser ? "Вы" : isMobile ? "ИИ Ассистент" : "ИИ"}
        </div>
        
        <ContextualMessageBadge message={message} />
        
        <p className="leading-relaxed">{message.content}</p>
        {message.attachedFiles && <MessageAttachments files={message.attachedFiles} />}
        
        <ViewVisualizationButton 
          message={message} 
          isMobile={isMobile} 
          onView={onViewVisualization} 
        />
        
        <div className={cn(
          "text-xs mt-3",
          isMobile ? "text-liquid-text-secondary" : "opacity-50"
        )}>
          {message.timestamp.toLocaleTimeString()}
        </div>
      </div>
      {message.isUser && (
        <div className={cn(
          "rounded-2xl ai-icon-user flex items-center justify-center flex-shrink-0 shadow-lg",
          isMobile ? "w-10 h-10" : "w-9 h-9"
        )}>
          <User className={cn(
            "text-text-primary",
            isMobile ? "w-5 h-5" : "w-4 h-4"
          )} />
        </div>
      )}
    </div>
  )
}