# План интеграции Finance Hub с FastAPI/BigQuery

## 🎯 Архитектура интеграции

### 1. Backend API Structure (FastAPI)

```python
# /api/finance/
├── routers/
│   ├── transactions.py      # CRUD операции с транзакциями
│   ├── cashflow.py         # Cash flow прогнозы и планирование  
│   ├── analytics.py        # Финансовая аналитика
│   └── reports.py          # Отчеты и экспорт
├── models/
│   ├── transaction.py      # Модели транзакций
│   ├── cashflow.py        # Модели кеш-флоу
│   └── budget.py          # Модели бюджетирования
├── services/
│   ├── bigquery_service.py # Сервис работы с BigQuery
│   ├── ml_forecast.py     # ML прогнозирование
│   └── export_service.py  # Экспорт в Excel/PDF
└── schemas/
    ├── transaction_schemas.py
    ├── cashflow_schemas.py
    └── analytics_schemas.py
```

### 2. BigQuery Schema Structure

```sql
-- Основная таблица транзакций
CREATE TABLE `finance.transactions` (
  transaction_id STRING NOT NULL,
  transaction_date DATE NOT NULL,
  transaction_time TIME NOT NULL,
  type STRING NOT NULL, -- 'income' | 'expense'
  amount NUMERIC(15,2) NOT NULL,
  currency STRING DEFAULT 'RUB',
  category STRING NOT NULL,
  subcategory STRING,
  description STRING NOT NULL,
  counterparty STRING,
  reference_number STRING,
  flight_number STRING, -- для связи с рейсами
  booking_id STRING,    -- для связи с бронированиями
  status STRING DEFAULT 'pending', -- 'pending' | 'completed' | 'failed'
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP(),
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP(),
  metadata JSON -- дополнительные данные
);

-- Таблица планируемых операций
CREATE TABLE `finance.planned_transactions` (
  id STRING NOT NULL,
  planned_date DATE NOT NULL,
  type STRING NOT NULL,
  amount NUMERIC(15,2) NOT NULL,
  category STRING NOT NULL,
  description STRING NOT NULL,
  probability NUMERIC(3,2), -- вероятность выполнения
  priority STRING, -- 'high' | 'medium' | 'low'
  status STRING DEFAULT 'planned', -- 'planned' | 'executed' | 'cancelled'
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP()
);

-- Таблица бюджетов по категориям
CREATE TABLE `finance.budgets` (
  id STRING NOT NULL,
  category STRING NOT NULL,
  period_start DATE NOT NULL,
  period_end DATE NOT NULL,
  budget_amount NUMERIC(15,2) NOT NULL,
  spent_amount NUMERIC(15,2) DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP()
);
```

### 3. API Endpoints

#### Транзакции
```python
@router.get("/transactions")
async def get_transactions(
    date_from: Optional[date] = None,
    date_to: Optional[date] = None,
    category: Optional[str] = None,
    type: Optional[str] = None,
    search: Optional[str] = None,
    limit: int = 100,
    offset: int = 0
):
    """Получение списка транзакций с фильтрацией"""

@router.post("/transactions")
async def create_transaction(transaction: TransactionCreate):
    """Создание новой транзакции"""

@router.get("/transactions/summary")
async def get_transactions_summary(
    date_from: Optional[date] = None,
    date_to: Optional[date] = None
):
    """Сводка по транзакциям (общие суммы, категории)"""
```

#### Cash Flow
```python
@router.get("/cashflow/forecast")
async def get_cashflow_forecast(
    periods: int = 4,
    scenario: str = "base"
):
    """Прогноз денежных потоков"""

@router.post("/cashflow/scenarios")
async def create_scenario(scenario: CashflowScenario):
    """Создание нового сценария"""

@router.get("/cashflow/metrics")
async def get_cashflow_metrics():
    """Ключевые метрики кеш-флоу"""
```

#### Аналитика
```python
@router.get("/analytics/dashboard")
async def get_finance_dashboard():
    """Данные для финансового дашборда"""

@router.get("/analytics/trends")
async def get_financial_trends(period: str = "month"):
    """Тренды по периодам"""

@router.get("/analytics/categories")
async def get_category_analysis():
    """Анализ по категориям расходов"""
```

### 4. Frontend Integration

#### Создание API клиента
```typescript
// /src/services/financeApi.ts
class FinanceAPI {
  private baseURL = process.env.REACT_APP_API_URL || 'http://localhost:8000'

  async getTransactions(filters: TransactionFilters): Promise<Transaction[]> {
    const params = new URLSearchParams()
    if (filters.dateFrom) params.append('date_from', filters.dateFrom)
    if (filters.dateTo) params.append('date_to', filters.dateTo)
    if (filters.category) params.append('category', filters.category)
    
    const response = await fetch(`${this.baseURL}/api/finance/transactions?${params}`)
    return response.json()
  }

  async getCashflowForecast(scenario: string = 'base'): Promise<CashflowForecast> {
    const response = await fetch(`${this.baseURL}/api/finance/cashflow/forecast?scenario=${scenario}`)
    return response.json()
  }

  async getDashboardData(): Promise<FinanceDashboardData> {
    const response = await fetch(`${this.baseURL}/api/finance/analytics/dashboard`)
    return response.json()
  }
}

export const financeAPI = new FinanceAPI()
```

#### Обновление React Hook'ов
```typescript
// /src/hooks/useFinanceData.ts
export function useFinanceData() {
  const [loading, setLoading] = useState(false)
  const [data, setData] = useState<FinanceDashboardData | null>(null)

  const fetchDashboardData = async () => {
    setLoading(true)
    try {
      const dashboardData = await financeAPI.getDashboardData()
      setData(dashboardData)
    } catch (error) {
      console.error('Error fetching finance data:', error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchDashboardData()
  }, [])

  return { data, loading, refetch: fetchDashboardData }
}
```

### 5. ML Прогнозирование (Python)

```python
# /services/ml_forecast.py
import pandas as pd
from sklearn.ensemble import RandomForestRegressor
from sklearn.preprocessing import StandardScaler

class CashflowPredictor:
    def __init__(self):
        self.model = RandomForestRegressor(n_estimators=100)
        self.scaler = StandardScaler()
        
    def prepare_features(self, transactions_df: pd.DataFrame) -> pd.DataFrame:
        """Подготовка признаков для ML модели"""
        features = transactions_df.copy()
        
        # Временные признаки
        features['day_of_week'] = pd.to_datetime(features['transaction_date']).dt.dayofweek
        features['month'] = pd.to_datetime(features['transaction_date']).dt.month
        features['is_weekend'] = features['day_of_week'].isin([5, 6])
        
        # Агрегированные признаки
        features['rolling_7d_avg'] = features['amount'].rolling(7).mean()
        features['rolling_30d_avg'] = features['amount'].rolling(30).mean()
        
        return features
    
    def forecast_cashflow(self, days_ahead: int = 30) -> dict:
        """Прогноз кеш-флоу на указанное количество дней"""
        # Получение исторических данных из BigQuery
        historical_data = self.get_historical_data()
        
        # Подготовка признаков
        features = self.prepare_features(historical_data)
        
        # Обучение модели
        X = features[['day_of_week', 'month', 'is_weekend', 'rolling_7d_avg']]
        y = features['amount']
        
        self.model.fit(X, y)
        
        # Генерация прогноза
        forecast_dates = pd.date_range(
            start=pd.Timestamp.now().date() + pd.Timedelta(days=1),
            periods=days_ahead
        )
        
        predictions = []
        for date in forecast_dates:
            prediction = self.model.predict([[
                date.dayofweek,
                date.month,
                date.dayofweek in [5, 6],
                historical_data['amount'].tail(7).mean()
            ]])[0]
            predictions.append({
                'date': date.strftime('%Y-%m-%d'),
                'predicted_amount': float(prediction)
            })
        
        return {'forecast': predictions}
```

### 6. Шаги реализации

#### Фаза 1: Backend API (1-2 недели)
1. ✅ Создать структуру FastAPI проекта
2. ✅ Настроить подключение к BigQuery
3. ✅ Реализовать основные CRUD операции
4. ✅ Создать endpoints для транзакций
5. ✅ Добавить фильтрацию и пагинацию

#### Фаза 2: Аналитика и Cash Flow (1 неделя)
1. ✅ Реализовать endpoints для дашборда
2. ✅ Создать логику кеш-флоу прогнозирования
3. ✅ Добавить сценарное планирование
4. ✅ Реализовать экспорт данных

#### Фаза 3: Frontend Integration (3-5 дней)
1. ✅ Создать API клиент
2. ✅ Обновить React компоненты
3. ✅ Заменить мок-данные на реальные API вызовы
4. ✅ Добавить обработку ошибок и загрузки

#### Фаза 4: ML и Advanced Features (1 неделя)
1. ✅ Реализовать ML прогнозирование
2. ✅ Добавить умные уведомления
3. ✅ Создать систему алертов
4. ✅ Оптимизировать производительность

### 7. Пример интеграции в существующий компонент

```typescript
// Обновление FinanceDashboard.tsx
import { useFinanceData } from '../hooks/useFinanceData'

export function FinanceDashboard() {
  const { data, loading, refetch } = useFinanceData()

  if (loading) {
    return <LoadingSpinner />
  }

  if (!data) {
    return <ErrorMessage onRetry={refetch} />
  }

  // Использование реальных данных вместо мок-данных
  const financialKPIs = data.kpis
  const expenseCategories = data.expenseCategories
  const recentTransactions = data.recentTransactions

  // Остальной код компонента...
}
```

### 8. Конфигурация

```env
# .env
REACT_APP_API_URL=http://localhost:8000
BIGQUERY_PROJECT_ID=your-project-id
BIGQUERY_DATASET=finance
GOOGLE_APPLICATION_CREDENTIALS=path/to/service-account.json
```

### 9. Тестирование

```python
# tests/test_finance_api.py
import pytest
from fastapi.testclient import TestClient

def test_get_transactions():
    response = client.get("/api/finance/transactions")
    assert response.status_code == 200
    assert "transactions" in response.json()

def test_cashflow_forecast():
    response = client.get("/api/finance/cashflow/forecast")
    assert response.status_code == 200
    assert "forecast" in response.json()
```

## 🚀 Готово к запуску!

Теперь у вас есть полная интеграция с возможностью:
- ✅ Реального отображения данных из BigQuery
- ✅ Прогнозирования кеш-флоу с ML
- ✅ Сценарного планирования
- ✅ Детального анализа транзакций
- ✅ Экспорта отчетов

**Следующий шаг:** Реализовать FastAPI endpoints согласно этому плану!
