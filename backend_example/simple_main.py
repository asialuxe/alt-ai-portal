#!/usr/bin/env python3
"""Упрощённый FastAPI сервер для работы с реальными данными BigQuery"""

from fastapi import FastAPI, HTTPException, Query
from fastapi.middleware.cors import CORSMiddleware
from typing import Optional, List, Dict, Any
from datetime import datetime, date
import os
from google.cloud import bigquery
import logging

# Настройка логирования
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

# Настройка BigQuery
os.environ['GOOGLE_APPLICATION_CREDENTIALS'] = 'credentials.json'

app = FastAPI(
    title="Altai Finance API",
    description="API для работы с финансовыми данными из BigQuery",
    version="1.0.0"
)

# Настройка CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://localhost:3000", "*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Инициализация BigQuery клиента
try:
    client = bigquery.Client(project='shining-berm-417220')
    logger.info("✅ BigQuery клиент инициализирован")
except Exception as e:
    logger.error(f"❌ Ошибка инициализации BigQuery: {e}")
    client = None

@app.get("/")
async def root():
    return {"message": "Altai Finance API", "status": "running", "bigquery": "connected" if client else "error"}

@app.get("/api/finance/transactions")
async def get_transactions(
    page: int = Query(1, ge=1),
    page_size: int = Query(50, ge=1, le=1000),
    search: Optional[str] = Query(None),
    type: Optional[str] = Query(None),  # income/expense
    category: Optional[str] = Query(None),
    date_from: Optional[str] = Query(None),
    date_to: Optional[str] = Query(None)
):
    """Получение транзакций с фильтрацией и пагинацией"""
    
    if not client:
        raise HTTPException(status_code=500, detail="BigQuery не подключен")
    
    try:
        offset = (page - 1) * page_size
        
        # Базовый запрос
        query = """
        SELECT 
            p.id,
            p.amount,
            p.currency,
            p.date_pay,
            p.comment,
            p.payment_type,
            p.counterparty,
            p.created_at,
            c.name as category_name,
            c.code as category_code
        FROM `shining-berm-417220.public.payments_incoming` p
        LEFT JOIN `shining-berm-417220.public.cache_flows` c ON p.dds = c.id
        WHERE p.date_pay IS NOT NULL
        """
        
        params = []
        
        # Фильтр по типу
        if type == 'income':
            query += " AND p.amount > 0"
        elif type == 'expense':
            query += " AND p.amount < 0"
        
        # Поиск
        if search:
            query += " AND (LOWER(p.comment) LIKE @search OR LOWER(c.name) LIKE @search)"
            params.append(bigquery.ScalarQueryParameter('search', 'STRING', f'%{search.lower()}%'))
        
        # Фильтр по категории
        if category:
            query += " AND p.dds = @category_id"
            params.append(bigquery.ScalarQueryParameter('category_id', 'INTEGER', int(category)))
        
        # Фильтр по датам
        if date_from:
            date_from_ts = int(datetime.strptime(date_from, '%Y-%m-%d').timestamp())
            query += " AND p.date_pay >= @date_from"
            params.append(bigquery.ScalarQueryParameter('date_from', 'INTEGER', date_from_ts))
        
        if date_to:
            date_to_ts = int(datetime.strptime(date_to, '%Y-%m-%d').timestamp()) + 86400
            query += " AND p.date_pay <= @date_to"
            params.append(bigquery.ScalarQueryParameter('date_to', 'INTEGER', date_to_ts))
        
        # Сортировка и пагинация
        query += f" ORDER BY p.date_pay DESC LIMIT {page_size} OFFSET {offset}"
        
        # Выполнение запроса
        job_config = bigquery.QueryJobConfig(query_parameters=params)
        query_job = client.query(query, job_config=job_config)
        results = query_job.result()
        
        transactions = []
        for row in results:
            date_str = datetime.fromtimestamp(row.date_pay).strftime('%Y-%m-%d') if row.date_pay else None
            time_str = datetime.fromtimestamp(row.date_pay).strftime('%H:%M') if row.date_pay else None
            
            operation_type = 'income' if row.amount and row.amount > 0 else 'expense'
            
            transactions.append({
                'id': str(row.id),
                'amount': abs(float(row.amount)) if row.amount else 0.0,
                'currency': row.currency or 'USD',
                'date': date_str,
                'time': time_str,
                'type': operation_type,
                'description': row.comment or 'Без описания',
                'status': 'completed',
                'category': row.category_name or 'Без категории',
                'category_id': row.category_code,
                'counterparty': str(row.counterparty) if row.counterparty else '',
                'payment_type': row.payment_type or '',
                'created_at': datetime.fromtimestamp(row.created_at).isoformat() if row.created_at else None
            })
        
        # Подсчёт общего количества - делаем отдельный простой запрос
        count_query = """
        SELECT COUNT(*) as total
        FROM `shining-berm-417220.public.payments_incoming` p
        LEFT JOIN `shining-berm-417220.public.cache_flows` c ON p.dds = c.id
        WHERE p.date_pay IS NOT NULL
        """
        
        # Добавляем те же фильтры что и в основном запросе
        if type == 'income':
            count_query += " AND p.amount > 0"
        elif type == 'expense':
            count_query += " AND p.amount < 0"
        
        if search:
            count_query += " AND (LOWER(p.comment) LIKE @search OR LOWER(c.name) LIKE @search)"
        
        if category:
            count_query += " AND p.dds = @category_id"
        
        if date_from:
            count_query += " AND p.date_pay >= @date_from"
        
        if date_to:
            count_query += " AND p.date_pay <= @date_to"
        
        count_job = client.query(count_query, job_config=job_config)
        total_count = list(count_job.result())[0].total
        
        return {
            "data": {
                "transactions": transactions,
                "total": total_count,
                "page": page,
                "page_size": page_size,
                "total_pages": (total_count + page_size - 1) // page_size,
                "summary": {
                    "total_income": 0,
                    "total_expense": 0,
                    "net_flow": 0,
                    "count": len(transactions)
                }
            },
            "message": "Транзакции получены успешно"
        }
        
    except Exception as e:
        logger.error(f"Ошибка получения транзакций: {e}")
        raise HTTPException(status_code=500, detail=f"Ошибка: {str(e)}")

@app.get("/api/finance/categories")
async def get_categories():
    """Получение списка категорий"""
    
    if not client:
        raise HTTPException(status_code=500, detail="BigQuery не подключен")
    
    try:
        query = """
        SELECT 
            c.id,
            c.name,
            c.code,
            c.parent,
            COUNT(p.id) as transactions_count
        FROM `shining-berm-417220.public.cache_flows` c
        LEFT JOIN `shining-berm-417220.public.payments_incoming` p ON c.id = p.dds
        GROUP BY c.id, c.name, c.code, c.parent
        HAVING transactions_count > 0
        ORDER BY transactions_count DESC
        LIMIT 100
        """
        
        query_job = client.query(query)
        results = query_job.result()
        
        categories = []
        for row in results:
            categories.append({
                'id': str(row.id),
                'name': row.name or f'Категория {row.id}',
                'code': row.code,
                'parent_id': str(row.parent) if row.parent else None,
                'transactions_count': int(row.transactions_count)
            })
        
        return {
            "data": categories,
            "message": "Категории получены успешно"
        }
        
    except Exception as e:
        logger.error(f"Ошибка получения категорий: {e}")
        raise HTTPException(status_code=500, detail=f"Ошибка: {str(e)}")

@app.get("/api/finance/summary")
async def get_summary(days: int = Query(30)):
    """Получение финансовой сводки"""
    
    if not client:
        raise HTTPException(status_code=500, detail="BigQuery не подключен")
    
    try:
        # Дата начала периода
        from datetime import timedelta
        start_date = datetime.now() - timedelta(days=days)
        start_timestamp = int(start_date.timestamp())
        
        query = """
        SELECT 
            SUM(CASE WHEN amount > 0 THEN amount ELSE 0 END) as total_income,
            SUM(CASE WHEN amount < 0 THEN amount ELSE 0 END) as total_expenses,
            SUM(amount) as net_balance,
            COUNT(CASE WHEN amount > 0 THEN 1 END) as income_count,
            COUNT(CASE WHEN amount < 0 THEN 1 END) as expense_count,
            COUNT(*) as total_transactions
        FROM `shining-berm-417220.public.payments_incoming`
        WHERE date_pay >= @start_timestamp AND date_pay IS NOT NULL
        """
        
        job_config = bigquery.QueryJobConfig(
            query_parameters=[
                bigquery.ScalarQueryParameter('start_timestamp', 'INTEGER', start_timestamp)
            ]
        )
        
        query_job = client.query(query, job_config=job_config)
        result = list(query_job.result())[0]
        
        return {
            "data": {
                "total_income": float(result.total_income) if result.total_income else 0.0,
                "total_expenses": abs(float(result.total_expenses)) if result.total_expenses else 0.0,
                "net_balance": float(result.net_balance) if result.net_balance else 0.0,
                "income_count": int(result.income_count) if result.income_count else 0,
                "expense_count": int(result.expense_count) if result.expense_count else 0,
                "total_transactions": int(result.total_transactions) if result.total_transactions else 0,
                "period_days": days
            },
            "message": "Сводка получена успешно"
        }
        
    except Exception as e:
        logger.error(f"Ошибка получения сводки: {e}")
        raise HTTPException(status_code=500, detail=f"Ошибка: {str(e)}")

@app.get("/api/finance/counterparties")
async def get_counterparties():
    """Получение списка контрагентов"""
    
    if not client:
        raise HTTPException(status_code=500, detail="BigQuery не подключен")
    
    try:
        query = """
        SELECT DISTINCT 
            counterparty
        FROM `shining-berm-417220.public.payments_incoming`
        WHERE counterparty IS NOT NULL 
        AND counterparty != 0
        ORDER BY counterparty
        LIMIT 100
        """
        
        query_job = client.query(query)
        results = query_job.result()
        
        counterparties = [str(row.counterparty) for row in results]
        
        return {
            "data": counterparties,
            "message": "Контрагенты получены успешно"
        }
        
    except Exception as e:
        logger.error(f"Ошибка получения контрагентов: {e}")
        raise HTTPException(status_code=500, detail=f"Ошибка: {str(e)}")

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
