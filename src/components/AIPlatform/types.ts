export interface Message {
  id: string
  content: string
  isUser: boolean
  timestamp: Date
  hasVisualization?: boolean
  attachedFiles?: AttachedFile[]
  isContextual?: boolean
  contextSource?: string
}

export interface AttachedFile {
  id: string
  name: string
  size: number
  type: string
  url?: string
}

export interface MenuSubItem {
  id: string
  label: string
  icon: React.ComponentType<any>
}

export interface MenuItem {
  id: string
  label: string
  icon: React.ComponentType<any>
  children?: MenuSubItem[]
}