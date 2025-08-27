import { ThemeProvider } from './components/ThemeProvider'
import { ToastProvider } from './components/ToastProvider'
import { AIPlatform } from './components/AIPlatform'
import { useEffect } from 'react'

export default function App() {
  useEffect(() => {
    // Set up PWA meta tags dynamically
    const updatePWAMetas = () => {
      // Update theme color based on current theme
      const themeColorMeta = document.querySelector('meta[name="theme-color"]')
      const isDark = document.documentElement.classList.contains('dark')
      if (themeColorMeta) {
        themeColorMeta.setAttribute('content', isDark ? '#000000' : '#0073FF')
      }
      
      // Update status bar style for iOS
      const statusBarMeta = document.querySelector('meta[name="apple-mobile-web-app-status-bar-style"]')
      if (statusBarMeta) {
        statusBarMeta.setAttribute('content', isDark ? 'black-translucent' : 'default')
      }
    }

    // Initial setup
    updatePWAMetas()
    
    // Listen for theme changes
    const observer = new MutationObserver(updatePWAMetas)
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class']
    })

    // Handle PWA installation
    let deferredPrompt: any = null
    
    const handleBeforeInstallPrompt = (e: Event) => {
      e.preventDefault()
      deferredPrompt = e
      
      // Show custom install UI if needed
      document.dispatchEvent(new CustomEvent('pwa-install-available', {
        detail: { prompt: deferredPrompt }
      }))
    }

    const handleAppInstalled = () => {
      console.log('Analytics AI PWA installed successfully')
      deferredPrompt = null
      
      // Track installation
      document.dispatchEvent(new CustomEvent('pwa-installed'))
    }

    // Add event listeners
    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt)
    window.addEventListener('appinstalled', handleAppInstalled)

    // Handle network status
    const handleOnline = () => {
      document.dispatchEvent(new CustomEvent('network-status-changed', {
        detail: { online: true }
      }))
    }

    const handleOffline = () => {
      document.dispatchEvent(new CustomEvent('network-status-changed', {
        detail: { online: false }
      }))
    }

    window.addEventListener('online', handleOnline)
    window.addEventListener('offline', handleOffline)

    // Cleanup
    return () => {
      observer.disconnect()
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt)
      window.removeEventListener('appinstalled', handleAppInstalled)
      window.removeEventListener('online', handleOnline)
      window.removeEventListener('offline', handleOffline)
    }
  }, [])

  return (
    <ThemeProvider>
      <AIPlatform />
      <ToastProvider />
    </ThemeProvider>
  )
}