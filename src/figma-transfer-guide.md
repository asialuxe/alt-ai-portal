# 🚀 AI Platform → Figma: Полный гайд по переносу

## 📋 Checklist для дизайнера

### Phase 1: Подготовка (30 мин)
- [ ] Установить плагин "Tokens Studio for Figma"
- [ ] Установить плагин "Figma to Code" (опционально)
- [ ] Создать новый Figma файл "AI Platform Design System"
- [ ] Импортировать `design-tokens.json`
- [ ] Открыть `figma-svg-assets.html` в браузере

### Phase 2: Цветовая система (45 мин)
- [ ] Создать Color Styles из токенов:
  - [ ] AI Primary: #0073FF / #4A9EFF
  - [ ] AI Accent: #BFF205 / #D4FF3D
  - [ ] Text Primary: #252525 / #fbfbfb
  - [ ] Glass backgrounds (все варианты)
  - [ ] Border colors
- [ ] Настроить Variables для Light/Dark режимов
- [ ] Создать градиенты для иконок

### Phase 3: Typography & Effects (30 мин)
- [ ] Text Styles:
  - [ ] Heading Large (20px, medium)
  - [ ] Heading Medium (18px, medium)
  - [ ] Body (16px, normal)
  - [ ] Body Small (14px, normal)
  - [ ] Caption (12px, normal)
- [ ] Effect Styles:
  - [ ] Glass Blur Light (blur 16px)
  - [ ] Glass Blur Dark (blur 16px)
  - [ ] Shadow Small, Medium, Large
  - [ ] Focus ring effect

### Phase 4: Base Components (2 часа)
- [ ] **Icon Container** (40×40px, radius 16px)
  - [ ] Variant: AI/User
  - [ ] Variant: Light/Dark
  - [ ] Auto Layout, center alignment
  
- [ ] **Glass Button** (height 48px, radius 16px)
  - [ ] State: Default/Hover/Active/Disabled
  - [ ] Theme: Light/Dark
  - [ ] Size: Small/Medium/Large
  - [ ] Type: Primary/Secondary/Ghost
  
- [ ] **Glass Input** (height 48px, radius 16px)
  - [ ] State: Default/Focus/Error
  - [ ] Theme: Light/Dark
  - [ ] With/Without icon
  
- [ ] **Message Bubble** (max width 80%, radius 24px)
  - [ ] Type: User/AI
  - [ ] Theme: Light/Dark
  - [ ] With/Without attachments

### Phase 5: Layout Components (1.5 часа)
- [ ] **Sidebar Panel** (288px/80px width)
  - [ ] State: Expanded/Collapsed
  - [ ] Theme: Light/Dark
  - [ ] Auto Layout для navigation items
  
- [ ] **Main Panel** (flex grow)
  - [ ] Glass background
  - [ ] Auto Layout vertical
  - [ ] Proper padding (32px)
  
- [ ] **Chat Container**
  - [ ] Auto Layout vertical
  - [ ] Scrollable area
  - [ ] Input section в footer

### Phase 6: Advanced Components (1 час)
- [ ] **Resizable Handle**
  - [ ] Invisible hit area (16px)
  - [ ] Centered icon
  - [ ] Hover state
  
- [ ] **Mobile Header** (64px height)
  - [ ] Auto Layout horizontal
  - [ ] Menu button
  - [ ] Title
  - [ ] Action buttons
  
- [ ] **Loading Animation**
  - [ ] 3 bouncing dots
  - [ ] Smart Animate delays

### Phase 7: Responsive Variants (45 мин)
- [ ] Desktop Layout (1024px+)
- [ ] Tablet Layout (768-1023px)  
- [ ] Mobile Layout (0-767px)
- [ ] Component размеры для каждого breakpoint

### Phase 8: Prototyping (1 час)
- [ ] **Theme Switching**
  - [ ] Toggle interaction
  - [ ] Color variable changes
  - [ ] Smooth transitions
  
- [ ] **Sidebar Collapse**
  - [ ] Width animation
  - [ ] Icon rotation
  - [ ] Text hide/show
  
- [ ] **Message Flow**
  - [ ] Input → Send animation
  - [ ] Message appear
  - [ ] Typing indicator
  
- [ ] **Hover States**
  - [ ] Button elevations
  - [ ] Color transitions
  - [ ] Micro-interactions

---

## 🛠️ Технические настройки

### Auto Layout Settings
```
Sidebar:
├── Direction: Vertical
├── Gap: 12px
├── Padding: 24px
├── Alignment: Fill container

Message Container:
├── Direction: Vertical  
├── Gap: 24px
├── Padding: 24px 32px
├── Alignment: Fill container

Button:
├── Direction: Horizontal
├── Gap: 8px
├── Padding: 12px 16px
├── Alignment: Center
```

### Glass Effect Recipe
```
1. Base shape с нужными размерами
2. Fill: Semi-transparent color
3. Stroke: 1px, colored border
4. Effects: 
   - Background Blur: 12-20px
   - Drop Shadow: настроить по спецификации
5. Opacity: 0.4-0.8 в зависимости от элемента
```

### Variable Setup
```
Light Theme Collection:
├── ai-primary: #0073FF
├── ai-accent: #BFF205
├── glass-bg: rgba(255,255,255,0.6)
├── text-primary: #252525
└── ...

Dark Theme Collection:
├── ai-primary: #4A9EFF
├── ai-accent: #D4FF3D
├── glass-bg: rgba(30,30,40,0.8)
├── text-primary: #fbfbfb
└── ...
```

### Component Properties
```
Glass Button:
├── Type: Primary | Secondary | Ghost
├── Size: Small | Medium | Large
├── State: Default | Hover | Active | Disabled
├── Theme: Light | Dark
├── Icon: Boolean
└── Text: String

Message Bubble:
├── Sender: User | AI
├── Theme: Light | Dark
├── HasAttachments: Boolean
├── HasVisualization: Boolean
└── Content: String
```

---

## 🎯 Quality Checklist

### Visual Quality
- [ ] Все glass эффекты применены корректно
- [ ] Градиенты соответствуют спецификации
- [ ] Radius values точно соответствуют коду
- [ ] Spacing соблюден (4px grid)
- [ ] Typography использует correct weights
- [ ] Colors соответствуют design tokens

### Component Quality  
- [ ] Все компоненты responsive
- [ ] Auto Layout настроен правильно
- [ ] Variants покрывают все состояния
- [ ] Properties named consistently
- [ ] Documentation добавлена
- [ ] Component descriptions заполнены

### Interaction Quality
- [ ] Hover states работают smooth
- [ ] Transitions have правильную duration
- [ ] Theme switching functional
- [ ] Mobile interactions touch-friendly
- [ ] Loading states animated
- [ ] Focus states accessible

### Code Accuracy
- [ ] CSS values match Figma values
- [ ] Border radius точно соответствует
- [ ] Padding/margin значения идентичны
- [ ] Color values точно переданы
- [ ] Font sizes и weights корректны
- [ ] Shadow values соответствуют CSS

---

## 🚀 Final Result

После выполнения всех шагов у вас будет:

✅ **Полноценная Design System** с компонентами, стилями и токенами  
✅ **Responsive layouts** для всех устройств  
✅ **Interactive prototypes** с реалистичными анимациями  
✅ **Developer handoff ready** файлы с точными спецификациями  
✅ **Consistent theming** с light/dark режимами  
✅ **Production-ready assets** для всей команды  

**Время выполнения:** ~8 часов для полного воссоздания  
**Результат:** Pixel-perfect соответствие с реальным кодом! 🎯

---

## 💡 Pro Tips

1. **Начните с токенов** - это сэкономит массу времени
2. **Используйте Variables** для цветов вместо прямых значений
3. **Создавайте компоненты по принципу atomic design**
4. **Документируйте каждый компонент** для команды
5. **Тестируйте responsive** на разных размерах экранов
6. **Настройте Dev Mode** для точной передачи CSS
7. **Используйте Figma plugins** для автоматизации рутины

Удачи в создании вашего AI Platform Design System! 🎨✨