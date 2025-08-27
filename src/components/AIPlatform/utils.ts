export const formatFileSize = (bytes: number): string => {
  if (bytes === 0) return '0 Б'
  const k = 1024
  const sizes = ['Б', 'КБ', 'МБ', 'ГБ']
  const i = Math.floor(Math.log(bytes) / Math.log(k))
  return parseFloat((bytes / Math.pow(k, i)).toFixed(1)) + ' ' + sizes[i]
}

export const getContextualResponse = (query: string, context: string): string => {
  const lowerQuery = query.toLowerCase()
  
  if (context.includes('Master Board')) {
    if (lowerQuery.includes('доход') || lowerQuery.includes('выручка')) {
      return 'Рост выручки на 15% по всем направлениям.'
    }
    return 'Общие показатели платформы стабильны.'
  }
  
  if (context.includes('Flights Hub')) {
    if (lowerQuery.includes('загрузка')) {
      return 'Средняя загрузка рейсов 78%.'
    }
    return 'Операционные показатели в норме.'
  }
  
  return 'Данные обработаны.'
}

export const generateAIResponse = (content: string, visualizationData: any, attachedFiles: any[], isContextual: boolean, contextSource: string): string => {
  let aiResponseContent = ''
  
  if (visualizationData) {
    switch (visualizationData.type) {
      case 'line':
        aiResponseContent = `Создал линейный график "${visualizationData.title}".`
        break
      case 'pie':
        aiResponseContent = `Создал круговую диаграмму "${visualizationData.title}".`
        break
      case 'bar':
        aiResponseContent = `Создал столбчатый график "${visualizationData.title}".`
        break
      case 'table':
        aiResponseContent = `Создал таблицу "${visualizationData.title}".`
        break
    }
  } else if (attachedFiles && attachedFiles.length > 0) {
    aiResponseContent = `Получил ${attachedFiles.length} файл(ов). Файлы обработаны.`
  } else if (isContextual) {
    aiResponseContent = `Анализирую данные из ${contextSource}. ${getContextualResponse(content, contextSource)}`
  } else {
    aiResponseContent = 'Понял ваш запрос! Попробуйте спросить о продажах, расходах или сотрудниках.'
  }
  
  return aiResponseContent
}