'use client'

import { useState, useEffect, useRef } from 'react'
import { toast } from 'sonner@2.0.3'

interface SpeechRecognitionHook {
  isSupported: boolean
  isListening: boolean
  transcript: string
  error: string | null
  startListening: () => void
  stopListening: () => void
  resetTranscript: () => void
}

export function useSpeechRecognition(): SpeechRecognitionHook {
  const [isSupported, setIsSupported] = useState(false)
  const [isListening, setIsListening] = useState(false)
  const [transcript, setTranscript] = useState('')
  const [error, setError] = useState<string | null>(null)
  const recognitionRef = useRef<SpeechRecognition | null>(null)

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const SpeechRecognition = window.SpeechRecognition || (window as any).webkitSpeechRecognition
      if (SpeechRecognition) {
        setIsSupported(true)
        recognitionRef.current = new SpeechRecognition()
        
        const recognition = recognitionRef.current
        recognition.continuous = false
        recognition.interimResults = true
        recognition.lang = 'ru-RU'

        recognition.onstart = () => {
          setIsListening(true)
          setError(null)
        }

        recognition.onend = () => {
          setIsListening(false)
        }

        recognition.onresult = (event: SpeechRecognitionEvent) => {
          let finalTranscript = ''
          
          for (let i = event.resultIndex; i < event.results.length; i++) {
            const result = event.results[i]
            if (result.isFinal) {
              finalTranscript += result[0].transcript
            }
          }
          
          if (finalTranscript) {
            setTranscript(finalTranscript)
            setError(null)
          }
        }

        recognition.onerror = (event: SpeechRecognitionErrorEvent) => {
          console.error('Speech recognition error:', event.error)
          setIsListening(false)
          setError(event.error)
          
          // Обрабатываем различные типы ошибок
          switch (event.error) {
            case 'not-allowed':
              toast.error('Доступ к микрофону запрещен', {
                description: 'Разрешите доступ к микрофону в настройках браузера и перезагрузите страницу'
              })
              break
            case 'no-speech':
              toast.warning('Речь не обнаружена', {
                description: 'Попробуйте говорить громче или проверьте микрофон'
              })
              break
            case 'audio-capture':
              toast.error('Ошибка захвата аудио', {
                description: 'Проверьте подключение микрофона'
              })
              break
            case 'network':
              toast.error('Ошибка сети', {
                description: 'Проверьте подключение к интернету'
              })
              break
            case 'service-not-allowed':
              toast.error('Сервис недоступен', {
                description: 'Сервис распознавания речи временно недоступен'
              })
              break
            case 'bad-grammar':
              toast.error('Ошибка конфигурации', {
                description: 'Проблема с настройками распознавания речи'
              })
              break
            case 'language-not-supported':
              toast.error('Язык не поддерживается', {
                description: 'Русский язык не поддерживается этим браузером'
              })
              break
            default:
              toast.error('Ошибка распознавания речи', {
                description: `Код ошибки: ${event.error}`
              })
          }
        }
      } else {
        setIsSupported(false)
      }
    }

    return () => {
      if (recognitionRef.current) {
        recognitionRef.current.abort()
      }
    }
  }, [])

  const startListening = async () => {
    if (!recognitionRef.current || isListening) return

    // Проверяем разрешения на микрофон перед началом
    try {
      if (navigator.permissions) {
        const permission = await navigator.permissions.query({ name: 'microphone' as PermissionName })
        
        if (permission.state === 'denied') {
          toast.error('Доступ к микрофону запрещен', {
            description: 'Разрешите доступ к микрофону в настройках браузера'
          })
          setError('not-allowed')
          return
        }
      }

      // Пытаемся получить доступ к микрофону
      if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
        try {
          const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
          // Останавливаем поток, он нам нужен был только для проверки разрешений
          stream.getTracks().forEach(track => track.stop())
        } catch (mediaError) {
          if (mediaError instanceof Error) {
            toast.error('Не удается получить доступ к микрофону', {
              description: 'Проверьте настройки разрешений браузера'
            })
            setError('not-allowed')
            return
          }
        }
      }

      setTranscript('')
      setError(null)
      recognitionRef.current.start()
    } catch (error) {
      console.error('Error requesting microphone permission:', error)
      toast.error('Ошибка доступа к микрофону', {
        description: 'Не удается получить разрешение на использование микрофона'
      })
      setError('permission-error')
    }
  }

  const stopListening = () => {
    if (recognitionRef.current && isListening) {
      recognitionRef.current.stop()
    }
  }

  const resetTranscript = () => {
    setTranscript('')
    setError(null)
  }

  return {
    isSupported,
    isListening,
    transcript,
    error,
    startListening,
    stopListening,
    resetTranscript
  }
}