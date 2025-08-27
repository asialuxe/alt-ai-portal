import React from 'react'
import { Sparkles } from 'lucide-react'
import { cn } from '../../ui/utils'
import { ImageWithFallback } from '../../figma/ImageWithFallback'

interface LoadingMessageProps {
  isMobile: boolean
}

export function LoadingMessage({ isMobile }: LoadingMessageProps) {
  return (
    <div className="flex gap-4 justify-start">
      <div className={cn(
        "rounded-2xl ai-icon-primary flex items-center justify-center shadow-lg",
        isMobile ? "w-10 h-10" : "w-9 h-9"
      )}>
        <Sparkles
          className={cn(
            "text-accent animate-pulse",
            isMobile ? "w-6 h-6" : "w-5 h-5"
          )}
        />
      </div>
      <div className="message-bubble-ai p-4 rounded-3xl">
        <div className="flex space-x-2">
          <div className="w-2 h-2 rounded-full animate-bounce ai-bounce"></div>
          <div className="w-2 h-2 rounded-full animate-bounce ai-bounce" style={{ animationDelay: '0.1s' }}></div>
          <div className="w-2 h-2 rounded-full animate-bounce ai-bounce" style={{ animationDelay: '0.2s' }}></div>
        </div>
      </div>
    </div>
  )
}