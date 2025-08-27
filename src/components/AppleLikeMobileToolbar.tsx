'use client'

import React, { useState } from 'react'
import { MessageCircle, Send, Mic, MicOff, BarChart3, Plane, DollarSign } from 'lucide-react'
import { Button } from './ui/button'
import { Input } from './ui/input'
import { cn } from './ui/utils'

interface AppleLikeMobileToolbarProps {
  activeSection: string
  onSectionChange: (section: string) => void
  onSendMessage: (message?: string) => void
  onVoiceInput: () => void
  onFileAttachment: () => void
  isListening: boolean
  inputValue: string
  onInputChange: (value: string) => void
}

export function AppleLikeMobileToolbar({
  activeSection,
  onSectionChange,
  onSendMessage,
  onVoiceInput,
  onFileAttachment,
  isListening,
  inputValue,
  onInputChange
}: AppleLikeMobileToolbarProps) {
  const isChatActive = activeSection === 'chat'
  const isMasterActive = activeSection === 'analytics-master'
  const isFlightsActive = activeSection === 'analytics-flights'
  const isFinanceActive = activeSection.startsWith('finance-')

  const handleSend = () => {
    if (inputValue.trim()) {
      onSendMessage()
    }
  }

  const getSectionTitle = () => {
    switch (activeSection) {
      case 'chat': return 'ИИ Чат'
      case 'analytics-master': return 'Master Board'
      case 'analytics-flights': return 'Flights Hub'
      case 'finance-dashboard': return 'Финансовая сводка'
      case 'finance-cashflow': return 'Cash Flow'
      case 'finance-transactions': return 'Транзакции'
      default: return 'Finance Hub'
    }
  }

  return (
    <>
      {/* Dynamic Island Navigation Footer */}
      <div className="fixed bottom-0 left-0 right-0 z-50">
        <div className="px-4 pb-6">
          <div className={cn(
            "dynamic-island mx-auto animate-scale-in",
            isChatActive ? "px-4 py-3 max-w-none" : "px-3 py-2 max-w-fit"
          )}>
            <div className="flex items-center space-x-2">
              
              {/* Chat Input when active */}
              {isChatActive ? (
                <>
                  <div className="flex-1 flex items-center min-w-0">
                    {/* Enhanced Input Container with integrated buttons */}
                    <div className="relative flex-1">
                      <Input
                        value={inputValue}
                        onChange={(e) => onInputChange(e.target.value)}
                        placeholder="Сообщение ИИ..."
                        className="input-glass pl-4 pr-24 py-3 text-sm w-full min-h-[48px] rounded-3xl"
                        onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                      />
                      
                      {/* Integrated buttons inside input */}
                      <div className="absolute right-2 top-1/2 transform -translate-y-1/2 flex items-center space-x-1">
                        {/* Voice Input Button */}
                        <Button
                          onClick={onVoiceInput}
                          className={cn(
                            "btn-icon w-8 h-8 transition-all duration-200 hover:scale-110 active:scale-95",
                            isListening 
                              ? "!bg-destructive/20 !border-destructive/50 !text-destructive animate-pulse" 
                              : "btn-ghost"
                          )}
                        >
                          {isListening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
                        </Button>
                        
                        {/* Send Button */}
                        <Button
                          onClick={handleSend}
                          disabled={!inputValue.trim()}
                          className={cn(
                            "btn-icon w-9 h-9 transition-all duration-300 rounded-full",
                            inputValue.trim() 
                              ? "btn-accent hover:scale-110 active:scale-95 !shadow-[0_4px_12px_rgba(191,242,5,0.4)]" 
                              : "btn-ghost opacity-50 cursor-not-allowed"
                          )}
                        >
                          <Send className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                  
                  {/* Switch to Analytics Button */}
                  <div className="w-px h-8 bg-separator ml-2" />
                  <Button
                    onClick={() => onSectionChange('analytics-master')}
                    className="dynamic-button btn-icon w-12 h-12 ml-2 hover:scale-110 active:scale-95 border border-border-light backdrop-filter backdrop-blur-20"
                  >
                    <BarChart3 className="w-5 h-5" />
                  </Button>
                </>
              ) : (
                <>
                  {/* Chat Button */}
                  <div className="relative">
                    <Button
                      onClick={() => onSectionChange('chat')}
                      className={cn(
                        "dynamic-button btn-icon w-[52px] h-[52px] transition-all duration-300 relative overflow-hidden hover:scale-105 active:scale-95",
                        "border border-border-light backdrop-filter backdrop-blur-20",
                        isChatActive ? "dynamic-button-active" : ""
                      )}
                    >
                      <MessageCircle className="w-6 h-6 relative z-10" />
                      {isChatActive && (
                        <div className="absolute inset-0 bg-primary/20 rounded-full animate-pulse" />
                      )}
                    </Button>
                  </div>

                  {/* Dynamic Island Divider */}
                  <div className="w-px h-10 bg-separator" />

                  {/* Master Board Button */}
                  <div className="relative">
                    <Button
                      onClick={() => onSectionChange('analytics-master')}
                      className={cn(
                        "dynamic-button btn-icon w-12 h-12 transition-all duration-300 relative overflow-hidden hover:scale-110 active:scale-95",
                        "border border-border-light backdrop-filter backdrop-blur-20",
                        isMasterActive ? "dynamic-button-active scale-110" : ""
                      )}
                    >
                      <BarChart3 className="w-5 h-5 relative z-10" />
                      
                      {/* Active glow effect */}
                      {isMasterActive && (
                        <div className="absolute inset-0 bg-primary/20 rounded-full animate-pulse" />
                      )}
                      
                      {/* Section indicator dot */}
                      {isMasterActive && (
                        <div className="absolute -top-1 -right-1 w-4 h-4 glass-surface rounded-full border border-border-light">
                          <div className="w-full h-full rounded-full bg-primary shadow-[0_0_8px_rgba(0,115,255,0.6)] shadow-lg" />
                        </div>
                      )}
                    </Button>
                  </div>

                  {/* Dynamic Island Divider */}
                  <div className="w-px h-10 bg-separator" />

                  {/* Flights Hub Button */}
                  <div className="relative">
                    <Button
                      onClick={() => onSectionChange('analytics-flights')}
                      className={cn(
                        "dynamic-button btn-icon w-12 h-12 transition-all duration-300 relative overflow-hidden hover:scale-110 active:scale-95",
                        "border border-border-light backdrop-filter backdrop-blur-20",
                        isFlightsActive ? "dynamic-button-active scale-110" : ""
                      )}
                    >
                      <Plane className="w-5 h-5 relative z-10" />
                      
                      {/* Active glow effect */}
                      {isFlightsActive && (
                        <div className="absolute inset-0 bg-accent/20 rounded-full animate-pulse" />
                      )}
                      
                      {/* Section indicator dot */}
                      {isFlightsActive && (
                        <div className="absolute -top-1 -right-1 w-4 h-4 glass-surface rounded-full border border-border-light">
                          <div className="w-full h-full rounded-full bg-accent shadow-[0_0_8px_rgba(191,242,5,0.6)] shadow-lg" />
                        </div>
                      )}
                    </Button>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  )
}