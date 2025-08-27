# 🚀 Настройка API для транзакций

## ✅ Что создано:

### 🎯 **Frontend (готов)**
- ✅ TypeScript типы для транзакций (`src/types/finance.ts`)
- ✅ API клиент для общения с FastAPI (`src/services/financeApi.ts`)
- ✅ React hooks для загрузки данных (`src/hooks/useFinanceData.ts`)
- ✅ Обновленный компонент TransactionsTable с реальными данными
- ✅ Обработка состояний загрузки, ошибок, пагинации
- ✅ Поиск, фильтрация, экспорт в Excel

### 🐍 **Backend (готов к запуску)**
- ✅ FastAPI endpoints (`backend_example/routers/finance.py`)
- ✅ BigQuery интеграция (`backend_example/services/bigquery_service.py`)
- ✅ Pydantic модели (`backend_example/models/finance.py`)
- ✅ Основное приложение (`backend_example/main.py`)

## 🔧 Настройка Backend API

### 1. Установка зависимостей
```bash
cd backend_example
pip install -r requirements.txt
```

### 2. Настройка Google Cloud
```bash
# Установите Google Cloud SDK
# Создайте Service Account в Google Cloud Console
# Скачайте JSON ключ

export GOOGLE_APPLICATION_CREDENTIALS="path/to/service-account.json"
export BIGQUERY_PROJECT_ID="your-project-id" 
export BIGQUERY_DATASET="finance"
```

### 3. Запуск API сервера
```bash
python run.py
```

**API будет доступно по адресу:** `http://localhost:8000`
**Документация:** `http://localhost:8000/docs`

## 📊 Структура данных BigQuery

API автоматически создаст таблицы:

### `finance.transactions` - основная таблица
```sql
transaction_id STRING       -- ID транзакции
transaction_date DATE       -- Дата операции 
transaction_time TIME       -- Время операции
type STRING                 -- 'income' | 'expense'
amount NUMERIC(15,2)        -- Сумма в копейках/центах
currency STRING             -- Валюта (RUB, USD)
category STRING             -- Категория операции
description STRING          -- Описание
counterparty STRING         -- Контрагент
reference_number STRING     -- Номер документа
status STRING              -- 'pending' | 'completed' | 'failed'
flight_number STRING       -- Номер рейса (опционально)
created_at TIMESTAMP       -- Дата создания записи
```

## 🔄 Конфигурация фронтенда

В файле `/Users/nailgizatullin/Desktop/altai-0-1/src/services/financeApi.ts` уже настроен URL:

```typescript
this.baseURL = process.env.REACT_APP_API_URL || 'http://localhost:8000'
```

Создайте `.env` файл в корне фронтенда:
```bash
REACT_APP_API_URL=http://localhost:8000
```

## 🧪 Тестирование интеграции

### 1. Запустите backend API:
```bash
cd backend_example
python run.py
```

### 2. Запустите фронтенд:
```bash
npm run dev
```

### 3. Откройте Finance Hub → Транзакции

Вы увидите:
- ✅ Загрузку данных из BigQuery
- ✅ Поиск и фильтрацию
- ✅ Пагинацию
- ✅ Экспорт в Excel
- ✅ Обработку ошибок

## 📝 Тестовые данные

Для демонстрации создайте тестовые транзакции через API:

```bash
curl -X POST "http://localhost:8000/api/finance/transactions" \
  -H "Content-Type: application/json" \
  -d '{
    "transaction_date": "2024-08-27",
    "transaction_time": "14:30:00",
    "type": "income", 
    "amount": 2850000,
    "currency": "RUB",
    "category": "charter-flights",
    "description": "Поступление от чартерного рейса SU-1234",
    "counterparty": "TUI Russia",
    "reference_number": "FL-2024-08-001",
    "status": "completed"
  }'
```

## 🎯 API Endpoints

### Основные endpoints:
- `GET /api/finance/transactions` - список транзакций с фильтрацией
- `POST /api/finance/transactions` - создание транзакции
- `GET /api/finance/transactions/summary` - сводка по транзакциям
- `GET /api/finance/categories` - список категорий
- `GET /api/finance/analytics/dashboard` - данные дашборда
- `GET /api/finance/transactions/export` - экспорт в Excel

### Примеры запросов:

**Получить транзакции за период:**
```
GET /api/finance/transactions?date_from=2024-08-01&date_to=2024-08-31&type=income
```

**Поиск по описанию:**
```
GET /api/finance/transactions?search=рейс&category=charter-flights
```

**Сводка за месяц:**
```
GET /api/finance/transactions/summary?date_from=2024-08-01&date_to=2024-08-31
```

## 🔐 Безопасность (для продакшна)

Добавьте аутентификацию:
```python
from fastapi import Depends, HTTPException
from fastapi.security import HTTPBearer

security = HTTPBearer()

@router.get("/transactions")
async def get_transactions(token: str = Depends(security)):
    # Проверка токена
    pass
```

## 📈 Мониторинг

API включает:
- ✅ Логирование всех операций
- ✅ Healthcheck endpoint (`/health`)
- ✅ Обработку ошибок
- ✅ CORS настройки

## 🎉 Готово!

Теперь у вас есть полноценный финансовый модуль с:
- ✅ Реальными данными из BigQuery
- ✅ Поиском и фильтрацией
- ✅ Экспортом отчетов
- ✅ Адаптивным интерфейсом
- ✅ Обработкой ошибок

**Следующие шаги:**
1. Настроить ваш BigQuery проект
2. Добавить реальные данные
3. Настроить автоматическую синхронизацию
4. Добавить больше аналитики
