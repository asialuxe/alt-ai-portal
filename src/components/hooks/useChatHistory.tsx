'use client'

import { useState, useEffect } from 'react'

interface Message {
  id: string
  content: string
  isUser: boolean
  timestamp: Date
  hasVisualization?: boolean
  attachedFiles?: AttachedFile[]
}

interface AttachedFile {
  id: string
  name: string
  size: number
  type: string
  url?: string
}

interface ChatSession {
  id: string
  title: string
  messages: Message[]
  createdAt: Date
  updatedAt: Date
}

interface ChatHistoryHook {
  sessions: ChatSession[]
  currentSession: ChatSession | null
  createNewSession: () => string
  loadSession: (sessionId: string) => void
  saveMessage: (message: Message) => void
  deleteSession: (sessionId: string) => void
  clearAllSessions: () => void
}

const STORAGE_KEY = 'ai-platform-chat-history'
const MAX_SESSIONS = 50

export function useChatHistory(): ChatHistoryHook {
  const [sessions, setSessions] = useState<ChatSession[]>([])
  const [currentSession, setCurrentSession] = useState<ChatSession | null>(null)

  // Загрузка истории из localStorage при инициализации
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY)
      if (saved) {
        const parsed: ChatSession[] = JSON.parse(saved)
        // Преобразуем строки дат обратно в объекты Date
        const sessionsWithDates = parsed.map(session => ({
          ...session,
          createdAt: new Date(session.createdAt),
          updatedAt: new Date(session.updatedAt),
          messages: session.messages.map(msg => ({
            ...msg,
            timestamp: new Date(msg.timestamp)
          }))
        }))
        setSessions(sessionsWithDates.slice(0, MAX_SESSIONS))
      }
    } catch (error) {
      console.error('Error loading chat history:', error)
    }
  }, [])

  // Сохранение в localStorage при изменении сессий
  useEffect(() => {
    if (sessions.length > 0) {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(sessions))
      } catch (error) {
        console.error('Error saving chat history:', error)
      }
    }
  }, [sessions])

  const createNewSession = (): string => {
    const newSession: ChatSession = {
      id: Date.now().toString(),
      title: `Чат ${new Date().toLocaleDateString()}`,
      messages: [{
        id: 'welcome-1',
        content: 'Привет! Я ваш ИИ-помощник. Задайте вопрос о данных для визуализации. Например: "Покажи продажи", "Таблица сотрудников" или "Структура расходов".',
        isUser: false,
        timestamp: new Date(),
      }],
      createdAt: new Date(),
      updatedAt: new Date(),
    }

    // Обновляем currentSession первым
    setCurrentSession(newSession)
    
    // Затем обновляем список сессий
    setSessions(prev => {
      const updated = [newSession, ...prev].slice(0, MAX_SESSIONS)
      return updated
    })
    
    return newSession.id
  }

  const loadSession = (sessionId: string) => {
    const session = sessions.find(s => s.id === sessionId)
    if (session) {
      setCurrentSession(session)
    }
  }

  const saveMessage = (message: Message) => {
    if (!currentSession) return

    const updatedSession = {
      ...currentSession,
      messages: [...currentSession.messages, message],
      updatedAt: new Date(),
      // Обновляем заголовок на основе первого пользовательского сообщения
      title: currentSession.messages.length === 1 && message.isUser 
        ? message.content.slice(0, 50) + (message.content.length > 50 ? '...' : '')
        : currentSession.title
    }

    // Обновляем currentSession первым - это вызовет ререндер компонента
    setCurrentSession(updatedSession)
    
    // Затем обновляем список сессий для сохранения в localStorage
    setSessions(prev => 
      prev.map(session => 
        session.id === currentSession.id ? updatedSession : session
      )
    )
  }

  const deleteSession = (sessionId: string) => {
    setSessions(prev => prev.filter(session => session.id !== sessionId))
    if (currentSession?.id === sessionId) {
      setCurrentSession(null)
    }
  }

  const clearAllSessions = () => {
    setSessions([])
    setCurrentSession(null)
    localStorage.removeItem(STORAGE_KEY)
  }

  return {
    sessions,
    currentSession,
    createNewSession,
    loadSession,
    saveMessage,
    deleteSession,
    clearAllSessions
  }
}