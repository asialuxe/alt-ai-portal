# Finance Hub - Рекомендации по улучшению

## 1. Добавить фильтр по организациям в TransactionsTable

### Backend изменения:
```python
# В routers/finance.py добавить параметр
organization_id: Optional[int] = Query(None, description="ID организации")

# В real_bigquery_service.py обновить запрос
if organization_id:
    base_query += """
    AND p.account IN (
        SELECT id FROM `shining-berm-417220.public.accounting` 
        WHERE org = @organization_id
    )
    """
```

### Frontend изменения:
```typescript
// В TransactionsTable добавить:
const [selectedOrganization, setSelectedOrganization] = useState('all')

// Добавить в фильтры
<Select value={selectedOrganization} onValueChange={setSelectedOrganization}>
  <SelectTrigger className="w-48">
    <SelectValue placeholder="Все организации" />
  </SelectTrigger>
  <SelectContent>
    <SelectItem value="all">Все организации</SelectItem>
    {organizations.map(org => (
      <SelectItem key={org.id} value={org.id}>
        {org.name}
      </SelectItem>
    ))}
  </SelectContent>
</Select>
```

## 2. Добавить периоды в Cash Flow

```typescript
// Добавить фильтры дат
<div className="flex gap-4 mb-6">
  <Input
    type="date"
    value={dateFrom}
    onChange={(e) => setDateFrom(e.target.value)}
    placeholder="Дата от"
  />
  <Input
    type="date"
    value={dateTo}
    onChange={(e) => setDateTo(e.target.value)}
    placeholder="Дата до"
  />
</div>
```

## 3. Экспорт данных по организациям

```python
@router.get("/organizations/cashflow/export")
async def export_organizations_cashflow(
    date_from: Optional[date] = Query(None),
    date_to: Optional[date] = Query(None),
):
    """Экспорт Cash Flow по организациям в Excel"""
    # Получить данные
    # Сформировать Excel с листами по организациям
    # Вернуть файл
```

## 4. Визуализация данных

- Добавить графики трендов по организациям
- Показывать динамику изменения балансов
- Сравнение организаций между собой

## 5. Оптимизация производительности

```sql
-- Создать материализованные представления для ускорения
CREATE MATERIALIZED VIEW organization_daily_balances AS
SELECT 
    DATE(TIMESTAMP_SECONDS(p.date_pay)) as date,
    do.id as org_id,
    do.name as org_name,
    a.currency,
    SUM(p.amount) as daily_flow
FROM payments_incoming p
JOIN accounting a ON p.account = a.id
JOIN departments_organizations do ON a.org = do.id
GROUP BY 1, 2, 3, 4
```

## 6. Безопасность

⚠️ **КРИТИЧНО**: Удалить приватный ключ из репозитория!
- shining-berm-417220-8649b37d72cb.json
- altaidata-418c5a95affc.json

Использовать переменные окружения:
```bash
export GOOGLE_APPLICATION_CREDENTIALS=/secure/path/to/key.json
```

## 7. Валидация данных

- Добавить проверку корректности связей account → org
- Логировать транзакции без привязки к организации
- Алерты при аномальных суммах

## 8. Мониторинг

- Дашборд с метриками API
- Алерты при ошибках BigQuery
- Логирование всех финансовых операций
