# AI Platform - Design Specifications для Figma

## 🎨 Общая структура

### Layout Структура
```
Desktop Layout: 1440px+ ширина
├── Sidebar: 288px (72px collapsed)
├── Main Content: Flexible
└── Padding: 16px around container

Mobile Layout: <768px ширина  
├── Full-width panels
├── Sheet overlay для navigation
└── Safe area padding
```

## 🧩 Компоненты

### 1. Sidebar (Боковая панель)
**Размеры:**
- Развернутая: 288px ширина
- Свернутая: 80px ширина
- Высота: 100vh
- Padding: 24px
- Border radius: 24px

**Glass эффект:**
- Background: rgba(255, 255, 255, 0.6) светлая / rgba(20, 20, 30, 0.75) темная
- Border: 1px solid rgba(0, 115, 255, 0.3) / rgba(74, 158, 255, 0.35)
- Backdrop-filter: blur(20px)
- Box-shadow: 0 12px 40px 0 rgba(0, 115, 255, 0.15) / rgba(74, 158, 255, 0.2)

**Элементы:**
- Logo container: 40px × 40px, border-radius: 16px
- Menu buttons: full width, height: 48px, border-radius: 16px
- Spacing: 12px между кнопками

### 2. Glass Panel (Основная панель)
**Размеры:**
- Min width: 400px
- Height: 100vh - 32px (учитывая padding)
- Border radius: 24px
- Padding: 32px

**Glass эффект:**
- Background: rgba(255, 255, 255, 0.7) светлая / rgba(25, 25, 35, 0.8) темная  
- Border: 1px solid rgba(0, 115, 255, 0.4) / rgba(74, 158, 255, 0.4)
- Backdrop-filter: blur(16px)
- Box-shadow: 0 20px 60px 0 rgba(0, 115, 255, 0.25) / rgba(74, 158, 255, 0.3)

### 3. Glass Button
**Размеры:**
- Height: 40px
- Padding: 12px 16px
- Border radius: 16px
- Min width: 40px (для icon buttons)

**Состояния:**
- **Default:**
  - Background: rgba(255, 255, 255, 0.4) / rgba(40, 40, 50, 0.5)
  - Border: 1px solid rgba(0, 115, 255, 0.3) / rgba(74, 158, 255, 0.35)
  - Backdrop-filter: blur(12px)

- **Active:**
  - Background: rgba(0, 115, 255, 0.25) / rgba(74, 158, 255, 0.3)
  - Border: 1px solid rgba(0, 115, 255, 0.5) / rgba(74, 158, 255, 0.5)
  - Color: #0073FF / #4A9EFF

- **Hover:**
  - Transform: translateY(-1px)
  - Box-shadow: увеличить на 50%

### 4. Glass Input
**Размеры:**
- Height: 48px
- Padding: 12px 16px
- Border radius: 16px
- Font size: 14px

**Glass эффект:**
- Background: rgba(255, 255, 255, 0.5) / rgba(35, 35, 45, 0.6)
- Border: 1px solid rgba(0, 115, 255, 0.3) / rgba(74, 158, 255, 0.35)
- Backdrop-filter: blur(12px)

**Focus состояние:**
- Background: rgba(255, 255, 255, 0.7) / rgba(40, 40, 50, 0.8)
- Border: rgba(0, 115, 255, 0.5) / rgba(74, 158, 255, 0.5)
- Box-shadow: 0 6px 20px 0 rgba(0, 115, 255, 0.2) / rgba(74, 158, 255, 0.25)

### 5. Message Bubbles
**User Message:**
- Max width: 80% от контейнера
- Padding: 16px
- Border radius: 24px
- Background: rgba(255, 255, 255, 0.6) / rgba(40, 45, 55, 0.7)
- Border: 1px solid rgba(123, 179, 255, 0.3) / rgba(90, 154, 230, 0.35)
- Align: right

**AI Message:**
- Max width: 80% от контейнера
- Padding: 16px  
- Border radius: 24px
- Background: rgba(255, 255, 255, 0.65) / rgba(35, 45, 40, 0.7)
- Border: 1px solid rgba(184, 214, 149, 0.3) / rgba(168, 198, 133, 0.35)
- Align: left

### 6. Avatar Icons
**AI Icon:**
- Size: 36px × 36px (desktop), 32px × 32px (mobile)
- Border radius: 16px
- Gradient: linear-gradient(135deg, #E6F2FF 0%, #F0F8FF 50%, #E6F7FF 100%) светлая
- Gradient: linear-gradient(135deg, #1A2B4A 0%, #2A3B5A 50%, #1A2F4A 100%) темная
- Border: 1px solid rgba(0, 115, 255, 0.4) / rgba(74, 158, 255, 0.5)
- Icon padding: 8px

**User Icon:**
- Size: 36px × 36px (desktop), 32px × 32px (mobile)
- Border radius: 16px  
- Gradient: linear-gradient(135deg, #B8D695 0%, #A8C685 25%, #98B675 50%, #88A665 75%, #789655 100%) светлая
- Gradient: linear-gradient(135deg, #A8C685 0%, #98B675 25%, #88A665 50%, #789655 75%, #688545 100%) темная
- Border: 1px solid rgba(184, 214, 149, 0.5) / rgba(168, 198, 133, 0.4)
- Icon: Star, 16px, white

## 🎯 Resizable Handle
**Размеры:**
- Invisible background: 16px width
- Icon: 16px × 16px
- Position: center of invisible area
- Color: rgba(0, 115, 255, 0.4) / rgba(74, 158, 255, 0.5)

## 📱 Mobile Adaptations

### Header Bar
- Height: 64px
- Padding: 16px
- Glass panel background
- Hamburger menu: 24px × 24px icon
- Title: 18px font size

### Input Area  
- Padding: 16px
- Button sizes: 44px × 44px (touch friendly)
- Input height: 44px

### Message Spacing
- Vertical gap: 16px между сообщениями
- Side padding: 16px
- Max width: 85% для bubble

## 🌟 Анимации и Переходы

### Standard Transitions
- Duration: 150ms
- Timing: cubic-bezier(0.4, 0, 0.2, 1)
- Properties: all

### Hover Effects
- Transform: translateY(-1px)
- Shadow: увеличение на 25-50%
- Duration: 100ms

### Theme Switching
- Duration: 300ms
- Properties: background-color, color, border-color
- Timing: ease

### Loading Animation
- 3 dots bouncing
- Size: 8px × 8px каждая
- Gap: 8px между точками
- Animation: bounce 1.5s infinite
- Delay: 0s, 0.1s, 0.2s

## 📐 Responsive Breakpoints

```css
Mobile: 0px - 767px
  - Single column layout
  - Full-width panels
  - Sheet navigation

Tablet: 768px - 1023px  
  - Sidebar overlay option
  - Adjusted spacing

Desktop: 1024px+
  - Full sidebar + main content
  - Resizable panels
  - Larger spacing
```

## 🎨 Color Usage Guidelines

### Primary Blue (#0073FF / #4A9EFF)
- Active states
- Focus outlines  
- Primary actions
- Links

### Accent Lime (#BFF205 / #D4FF3D)
- Success states
- Highlights
- Special indicators

### Glass Backgrounds
- Always use backdrop-filter: blur()
- Layer transparent colors
- Maintain hierarchy with opacity

### Text Colors
- Primary: var(--foreground) 
- Secondary: var(--muted-foreground)
- Always ensure sufficient contrast

---

## 🚀 Figma Setup Instructions

### 1. Import Design Tokens
1. Install "Tokens Studio" plugin в Figma
2. Import design-tokens.json файл
3. Apply tokens to создаваемым компонентам

### 2. Create Component Library
1. Start with Base styles (colors, typography, spacing)
2. Build Glass effects as styles
3. Create button variants  
4. Build layout components
5. Create icon set

### 3. Prototype Interactions
- Hover states for buttons
- Theme switching animation
- Sidebar collapse/expand
- Modal overlays

Этот design system обеспечит точное соответствие вашего Figma дизайна с реальным кодом! 🎯