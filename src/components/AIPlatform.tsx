'use client'

import React, { useState, useRef, useEffect } from 'react'
import { Send, Sparkles, ChevronRight, Menu, Mic, MicOff, History, Maximize, X, Minimize, Paperclip, MessageCircle, User } from 'lucide-react'
import { Button } from './ui/button'
import { Input } from './ui/input'
import { ResizablePanelGroup, ResizablePanel, ResizableHandle } from './ui/resizable'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog'
import { useIsMobile } from './ui/use-mobile'
import { cn } from './ui/utils'
import { CanvasVisualization, getVisualizationFromQuery, type ChartData } from './CanvasVisualization'
import { MasterHub } from './MasterHub'
import { FlightsDashboard } from './FlightsDashboard'
import { FinanceHub } from './FinanceHub/FinanceHub'
import { useTheme } from './ThemeProvider'
import { useSpeechRecognition } from './hooks/useSpeechRecognition'
import { useChatHistory } from './hooks/useChatHistory'
import { QuickTemplates } from './QuickTemplates'
import { AppleLikeMobileToolbar } from './AppleLikeMobileToolbar'
import { ThemeSwitcher } from './ui/theme-switcher'

// Extracted imports
import { Message, AttachedFile } from './AIPlatform/types'
import { menuItems, FILE_ACCEPT_TYPES } from './AIPlatform/constants'
import { formatFileSize, generateAIResponse } from './AIPlatform/utils'
import { AttachedFilesPreview } from './AIPlatform/components/AttachedFilesPreview'
import { ChatMessage } from './AIPlatform/components/ChatMessage'
import { LoadingMessage } from './AIPlatform/components/LoadingMessage'
import { ContextualMessageBadge } from './AIPlatform/components/ContextualMessageBadge'
import { MessageAttachments } from './AIPlatform/components/MessageAttachments'
import { ImageWithFallback } from './figma/ImageWithFallback'

export function AIPlatform() {
  const isMobile = useIsMobile()
  const { theme, setTheme } = useTheme()
  const [isCollapsed, setIsCollapsed] = useState(false)
  const [activeSection, setActiveSection] = useState('finance-transactions')
  const [expandedMenus, setExpandedMenus] = useState<string[]>(['finance'])
  const [showCanvas, setShowCanvas] = useState(false)
  const [isCanvasFullscreen, setIsCanvasFullscreen] = useState(false)
  const [currentVisualization, setCurrentVisualization] = useState<ChartData | null>(null)
  const [messages, setMessages] = useState<Message[]>([])
  const [inputValue, setInputValue] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [showQuickTemplates, setShowQuickTemplates] = useState(true)
  const [attachedFiles, setAttachedFiles] = useState<AttachedFile[]>([])
  const fileInputRef = useRef<HTMLInputElement>(null)
  
  const speechRecognition = useSpeechRecognition()
  const chatHistory = useChatHistory()

  useEffect(() => {
    if (!chatHistory.currentSession) {
      chatHistory.createNewSession()
    }
  }, [])

  useEffect(() => {
    if (chatHistory.currentSession) {
      setMessages(chatHistory.currentSession.messages)
    }
  }, [chatHistory.currentSession])

  useEffect(() => {
    if (speechRecognition.transcript) {
      setInputValue(speechRecognition.transcript)
      speechRecognition.resetTranscript()
    }
  }, [speechRecognition.transcript])

  useEffect(() => {
    if (activeSection.startsWith('analytics-')) {
      setExpandedMenus(prev => [...prev.filter(id => id !== 'analytics'), 'analytics'])
    }
  }, [activeSection])

  const handleFileAttachment = () => {
    fileInputRef.current?.click()
  }

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files
    if (!files) return

    const newAttachedFiles: AttachedFile[] = Array.from(files).map(file => ({
      id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
      name: file.name,
      size: file.size,
      type: file.type,
      url: URL.createObjectURL(file)
    }))

    setAttachedFiles(prev => [...prev, ...newAttachedFiles])

    if (event.target) {
      event.target.value = ''
    }
  }

  const removeAttachedFile = (fileId: string) => {
    setAttachedFiles(prev => {
      const fileToRemove = prev.find(f => f.id === fileId)
      if (fileToRemove?.url) {
        URL.revokeObjectURL(fileToRemove.url)
      }
      return prev.filter(f => f.id !== fileId)
    })
  }

  const handleSendMessage = (messageText?: string) => {
    const content = messageText || inputValue
    if (!content.trim() && attachedFiles.length === 0) return

    const isContextual = content.startsWith('[Контекст:')
    let actualContent = content
    let contextSource = ''

    if (isContextual) {
      const contextMatch = content.match(/\[Контекст: ([^\]]+)\] (.+)/)
      if (contextMatch) {
        contextSource = contextMatch[1]
        actualContent = contextMatch[2]
      }
    }

    const userMessage: Message = {
      id: Date.now().toString(),
      content: actualContent,
      isUser: true,
      timestamp: new Date(),
      attachedFiles: attachedFiles.length > 0 ? [...attachedFiles] : undefined,
      isContextual,
      contextSource
    }

    chatHistory.saveMessage(userMessage)
    setInputValue('')
    setAttachedFiles([])
    setIsLoading(true)
    setShowQuickTemplates(false)

    const visualizationData = getVisualizationFromQuery(actualContent)

    setTimeout(() => {
      let hasVisualization = false

      if (visualizationData) {
        hasVisualization = true
        setCurrentVisualization(visualizationData)
        
        if (!isMobile) {
          setShowCanvas(true)
        }
      }

      const aiResponseContent = generateAIResponse(
        actualContent,
        visualizationData,
        userMessage.attachedFiles || [],
        isContextual,
        contextSource
      )

      const aiResponse: Message = {
        id: (Date.now() + 1).toString(),
        content: aiResponseContent,
        isUser: false,
        timestamp: new Date(),
        hasVisualization,
        isContextual,
        contextSource: isContextual ? contextSource : undefined
      }
      
      chatHistory.saveMessage(aiResponse)
      setIsLoading(false)
    }, 1500)
  }

  const handleVoiceInput = () => {
    if (!speechRecognition.isSupported) return

    if (speechRecognition.isListening) {
      speechRecognition.stopListening()
    } else {
      speechRecognition.startListening()
    }
  }

  const handleNewChat = () => {
    chatHistory.createNewSession()
    setCurrentVisualization(null)
    setShowQuickTemplates(true)
    setAttachedFiles([])
    setInputValue('')
    setIsLoading(false)
    setShowCanvas(false)
  }

  const toggleCanvasFullscreen = () => {
    setIsCanvasFullscreen(!isCanvasFullscreen)
  }

  const toggleMenuExpansion = (menuId: string) => {
    setExpandedMenus(prev => 
      prev.includes(menuId) 
        ? prev.filter(id => id !== menuId)
        : [...prev, menuId]
    )
  }

  const handleMenuItemClick = (itemId: string) => {
    setActiveSection(itemId)
    if (itemId.includes('-')) {
      const parentId = itemId.split('-')[0]
      setExpandedMenus(prev => [...prev.filter(id => id !== parentId), parentId])
    }
  }

  const renderMobileSection = () => {
    const fileInput = (
      <input
        ref={fileInputRef}
        type="file"
        multiple
        className="hidden"
        onChange={handleFileSelect}
        accept={FILE_ACCEPT_TYPES}
      />
    )

    const contentClassName = "flex-1 overflow-y-auto glass-scroll pt-24 pb-40"

    switch (activeSection) {
      case 'chat':
        return (
          <div className="h-full flex flex-col bg-background">
            {fileInput}
            
            <div className={contentClassName}>
              <div className="p-6 space-y-6">
                {showQuickTemplates && messages.length <= 1 && (
                  <div className="mb-8">
                    <QuickTemplates onSelectTemplate={handleSendMessage} />
                  </div>
                )}

                {messages.map((message) => (
                  <ChatMessage
                    key={message.id}
                    message={message}
                    isMobile={isMobile}
                    onViewVisualization={() => setShowCanvas(true)}
                  />
                ))}
                
                {isLoading && <LoadingMessage isMobile={false} />}
              </div>
            </div>

            {currentVisualization && showCanvas && (
              <div className="fixed inset-0 z-40 glass-surface backdrop-blur-2xl">
                <div className="h-full flex flex-col">
                  <div className="flex items-center justify-between p-6 glass-panel border-b border-border pt-safe">
                    <h2 className="text-xl font-medium text-text-primary">Визуализация данных</h2>
                    <Button onClick={() => setShowCanvas(false)} className="btn-ghost btn-icon" size="sm">
                      <X className="w-5 h-5" />
                    </Button>
                  </div>
                  <div className="flex-1 p-6 overflow-y-auto glass-scroll">
                    <CanvasVisualization visualizationData={currentVisualization} />
                  </div>
                </div>
              </div>
            )}
          </div>
        )

      case 'analytics-master':
        return (
          <div className={cn("h-full bg-background", contentClassName)}>
            {fileInput}
            <MasterHub />
          </div>
        )

      case 'analytics-flights':
        return (
          <div className={cn("h-full bg-background", contentClassName)}>
            {fileInput}
            <FlightsDashboard />
          </div>
        )

      case 'finance-dashboard':
        return (
          <div className={cn("h-full bg-background", contentClassName)}>
            {fileInput}
            <div className="h-full flex items-center justify-center">
              <div className="text-center">
                <DollarSign className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100">Финансовая сводка</h2>
                <p className="text-gray-600 dark:text-gray-400 mt-2">Страница в разработке</p>
              </div>
            </div>
          </div>
        )
        
      case 'finance-cashflow':
      case 'finance-transactions':
        return (
          <div className={cn("h-full bg-background", contentClassName)}>
            {fileInput}
            <FinanceHub initialTab={
              activeSection === 'finance-cashflow' ? 'cashflow' : 'transactions'
            } />
          </div>
        )

      default:
        return renderMobileSection()
    }
  }

  const renderDesktopChatSection = () => (
    <ResizablePanelGroup direction="horizontal" className="h-full">
      <input
        ref={fileInputRef}
        type="file"
        multiple
        className="hidden"
        onChange={handleFileSelect}
        accept={FILE_ACCEPT_TYPES}
      />

      <ResizablePanel defaultSize={50} minSize={30}>
        <div className="h-full flex flex-col glass-panel rounded-3xl">
          <div className="p-6 border-b border-liquid-border">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-medium text-text-primary">ИИ Ассистент</h3>
                <p className="text-sm text-text-secondary">Готов создать визуализации данных</p>
              </div>
              <div className="flex gap-2">
                <Button variant="ghost" size="sm" onClick={handleNewChat} className="btn-ghost btn-icon">
                  <MessageCircle className="w-4 h-4" />
                </Button>
                <Dialog>
                  <DialogTrigger asChild>
                    <Button variant="ghost" size="sm" className="btn-ghost btn-icon">
                      <History className="w-4 h-4" />
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="glass-panel">
                    <DialogHeader>
                      <DialogTitle>История чатов</DialogTitle>
                    </DialogHeader>
                    <div className="space-y-2 max-h-60 overflow-y-auto glass-scroll">
                      {chatHistory.sessions.length > 0 ? (
                        chatHistory.sessions.map((session) => (
                          <Button
                            key={session.id}
                            variant="ghost"
                            className="w-full justify-start text-left btn-ghost"
                            onClick={() => chatHistory.loadSession(session.id)}
                          >
                            <div>
                              <div className="font-medium text-sm">{session.title}</div>
                              <div className="text-xs opacity-60">{session.updatedAt.toLocaleDateString()}</div>
                            </div>
                          </Button>
                        ))
                      ) : (
                        <div className="text-center text-sm opacity-60 py-4">
                          История пуста
                        </div>
                      )}
                    </div>
                  </DialogContent>
                </Dialog>
              </div>
            </div>
          </div>

          <div className="flex-1 p-6 overflow-y-auto space-y-6 glass-scroll">
            {showQuickTemplates && messages.length <= 1 && (
              <QuickTemplates onSelectTemplate={handleSendMessage} />
            )}

            {messages.map((message) => (
              <div
                key={message.id}
                className={cn("flex gap-4", message.isUser ? "justify-end" : "justify-start")}
              >
                {!message.isUser && (
                  <div className="w-9 h-9 rounded-2xl glass-surface border border-primary/30 flex items-center justify-center shadow-lg">
                    <Sparkles className="w-5 h-5 text-accent" />
                  </div>
                )}
                <div
                  className={cn(
                    "max-w-[80%] p-4 rounded-3xl",
                    message.isUser ? "message-glass-user" : "message-glass-ai"
                  )}
                >
                  <div className="text-xs opacity-70 mb-2 font-medium">
                    {message.isUser ? "Вы" : "ИИ"}
                  </div>
                  <ContextualMessageBadge message={message} />
                  <p className="leading-relaxed">{message.content}</p>
                  {message.attachedFiles && <MessageAttachments files={message.attachedFiles} />}
                  <div className="text-xs opacity-50 mt-3">
                    {message.timestamp.toLocaleTimeString()}
                  </div>
                </div>
                {message.isUser && (
                  <div className="w-9 h-9 rounded-2xl glass-surface border border-accent/30 flex items-center justify-center shadow-lg">
                    <User className="w-5 h-5 text-text-primary" />
                  </div>
                )}
              </div>
            ))}
            
            {isLoading && (
              <div className="flex gap-4 justify-start">
                <div className="w-9 h-9 rounded-2xl ai-icon-primary flex items-center justify-center shadow-lg">
                  <Sparkles className="w-5 h-5 text-accent animate-pulse" />
                </div>
                <div className="message-bubble-ai p-4 rounded-3xl">
                  <div className="flex space-x-2">
                    <div className="w-2 h-2 rounded-full animate-bounce ai-bounce"></div>
                    <div className="w-2 h-2 rounded-full animate-bounce ai-bounce" style={{ animationDelay: '0.1s' }}></div>
                    <div className="w-2 h-2 rounded-full animate-bounce ai-bounce" style={{ animationDelay: '0.2s' }}></div>
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="border-t border-border">
            <AttachedFilesPreview attachedFiles={attachedFiles} onRemove={removeAttachedFile} />
            <div className="p-6">
              <div className="flex gap-3">
                <Input
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  placeholder="Спросите о данных для визуализации..."
                  className="flex-1 input-glass rounded-2xl px-4 py-3"
                  onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                />
                <Button onClick={handleFileAttachment} className="btn-secondary btn-icon" size="icon">
                  <Paperclip className="w-4 h-4" />
                </Button>
                <Button
                  onClick={handleVoiceInput}
                  className={cn(
                    "btn-ghost btn-icon",
                    speechRecognition.isListening && "!bg-destructive/20 !border-destructive/50 !text-destructive animate-pulse"
                  )}
                  size="icon"
                >
                  {speechRecognition.isListening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
                </Button>
                <Button onClick={() => handleSendMessage()} className="btn-accent btn-icon" size="icon">
                  <Send className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </ResizablePanel>

      {currentVisualization && showCanvas && (
        <>
          <ResizableHandle />
          <ResizablePanel defaultSize={50} minSize={30}>
            <div className="h-full flex flex-col glass-panel rounded-3xl">
              <div className="p-6 border-b border-liquid-border">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-medium">Канвас визуализации</h3>
                  <div className="flex gap-2">
                    <Button onClick={toggleCanvasFullscreen} className="btn-ghost btn-icon" size="sm">
                      {isCanvasFullscreen ? <Minimize className="w-4 h-4" /> : <Maximize className="w-4 h-4" />}
                    </Button>
                    <Button onClick={() => setShowCanvas(false)} className="btn-ghost btn-icon" size="sm">
                      <X className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </div>
              <div className="flex-1 p-6 overflow-y-auto glass-scroll">
                <CanvasVisualization visualizationData={currentVisualization} />
              </div>
            </div>
          </ResizablePanel>
        </>
      )}
    </ResizablePanelGroup>
  )

  const renderDesktopSection = () => {
    switch (activeSection) {
      case 'chat':
        return renderDesktopChatSection()
      case 'analytics-master':
        return <MasterHub />
      case 'analytics-flights':
        return <FlightsDashboard />
      case 'finance-dashboard':
        return (
          <div className="h-full flex items-center justify-center">
            <div className="text-center">
              <DollarSign className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100">Финансовая сводка</h2>
              <p className="text-gray-600 dark:text-gray-400 mt-2">Страница в разработке</p>
            </div>
          </div>
        )
      case 'finance-cashflow':
      case 'finance-transactions':
        return <FinanceHub initialTab={
          activeSection === 'finance-cashflow' ? 'cashflow' : 'transactions'
        } />
      default:
        return renderDesktopChatSection()
    }
  }

  if (isMobile) {
    return (
      <div className="h-screen bg-background flex flex-col">
        <div className="flex-1">
          {renderMobileSection()}
        </div>
        <AppleLikeMobileToolbar
          activeSection={activeSection}
          onSectionChange={setActiveSection}
          onSendMessage={handleSendMessage}
          onVoiceInput={handleVoiceInput}
          onFileAttachment={handleFileAttachment}
          isListening={speechRecognition.isListening}
          inputValue={inputValue}
          onInputChange={setInputValue}
        />
      </div>
    )
  }

  return (
    <div className="h-screen bg-background">
      <div className="flex h-full">
        <div className={cn(
          "glass-surface transition-all duration-300 flex flex-col border-r border-border",
          isCollapsed ? "w-16" : "w-64"
        )}>
          <div className="p-4 border-b border-border">
            <div className="flex items-center gap-3">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setIsCollapsed(!isCollapsed)}
                className="btn-ghost btn-icon-sm"
              >
                <Menu className="w-4 h-4" />
              </Button>
              {!isCollapsed && (
                <div>
                  <h1 className="font-semibold text-text-primary">Analytics AI</h1>
                  <p className="text-xs text-text-secondary">Unified Platform</p>
                </div>
              )}
            </div>
          </div>

          <nav className="flex-1 p-2 space-y-1">
            {menuItems.map((item) => (
              <div key={item.id}>
                <Button
                  variant="ghost"
                  className={cn(
                    "w-full justify-start btn-ghost",
                    (activeSection === item.id || 
                     (item.children && item.children.some(child => child.id === activeSection))) 
                      && "btn-secondary"
                  )}
                  onClick={() => {
                    if (item.children) {
                      toggleMenuExpansion(item.id)
                    } else {
                      handleMenuItemClick(item.id)
                    }
                  }}
                >
                  <item.icon className="w-4 h-4" />
                  {!isCollapsed && (
                    <>
                      <span className="ml-2">{item.label}</span>
                      {item.children && (
                        <ChevronRight className={cn(
                          "w-4 h-4 ml-auto transition-transform duration-300",
                          expandedMenus.includes(item.id) && "rotate-90"
                        )} />
                      )}
                    </>
                  )}
                </Button>

                {!isCollapsed && item.children && expandedMenus.includes(item.id) && (
                  <div className="ml-4 mt-1 space-y-1">
                    {item.children.map((child) => (
                      <Button
                        key={child.id}
                        variant="ghost"
                        className={cn(
                          "w-full justify-start text-sm btn-ghost",
                          activeSection === child.id && "btn-secondary"
                        )}
                        onClick={() => handleMenuItemClick(child.id)}
                      >
                        <child.icon className="w-4 h-4" />
                        <span className="ml-2">{child.label}</span>
                      </Button>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </nav>

          <div className="p-4 border-t border-border">
            <div className="flex justify-start">
              <ThemeSwitcher 
                value={theme} 
                onChange={setTheme}
                className="h-11"
              />
            </div>
          </div>
        </div>

        <div className="flex-1 p-6">
          {renderDesktopSection()}
        </div>
      </div>

      {isCanvasFullscreen && currentVisualization && (
        <div className="fixed inset-0 z-50 glass-surface backdrop-blur-2xl">
          <div className="h-full flex flex-col">
            <div className="flex items-center justify-between p-6 glass-panel border-b border-border">
              <h2 className="text-xl text-text-primary">Полноэкранная визуализация</h2>
              <div className="flex gap-2">
                <Button onClick={toggleCanvasFullscreen} className="btn-ghost btn-icon" size="sm">
                  <Minimize className="w-4 h-4" />
                </Button>
                <Button
                  onClick={() => {
                    setIsCanvasFullscreen(false)
                    setShowCanvas(false)
                  }}
                  className="btn-ghost btn-icon"
                  size="sm"
                >
                  <X className="w-4 h-4" />
                </Button>
              </div>
            </div>
            <div className="flex-1 p-6 overflow-y-auto glass-scroll">
              <CanvasVisualization visualizationData={currentVisualization} />
            </div>
          </div>
        </div>
      )}
    </div>
  )
}