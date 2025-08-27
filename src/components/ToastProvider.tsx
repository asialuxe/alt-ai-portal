'use client'

import { Toaster } from './ui/sonner'
import { useTheme } from './ThemeProvider'

export function ToastProvider() {
  const { theme } = useTheme()

  return (
    <Toaster
      theme={theme}
      position="top-right"
      richColors
      closeButton
      toastOptions={{
        style: {
          background: theme === 'dark' 
            ? 'rgba(30, 30, 30, 0.95)' 
            : 'rgba(255, 255, 255, 0.95)',
          backdropFilter: 'blur(12px)',
          border: theme === 'dark'
            ? '1px solid rgba(255, 255, 255, 0.1)'
            : '1px solid rgba(0, 115, 255, 0.1)',
          borderRadius: '12px',
          color: theme === 'dark' ? '#fff' : '#333',
        },
      }}
    />
  )
}