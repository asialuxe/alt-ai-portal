from fastapi import APIRouter, HTTPException, Query, Depends
from typing import Optional, List
from datetime import date, datetime
import math
import uuid
import pandas as pd

from models.finance import (
    Transaction,
    TransactionCreate,
    TransactionUpdate,
    TransactionFilters,
    PaginatedTransactions,
    TransactionSummary,
    CategorySummary,
    PlannedTransaction,
    PlannedTransactionCreate,
    FinanceDashboardData,
    CashflowForecast,
    APIResponse
)
from services.real_bigquery_service import real_bigquery_service

router = APIRouter(prefix="/api/finance", tags=["finance"])


@router.get("/transactions", response_model=APIResponse)
async def get_transactions(
    page: int = Query(1, ge=1, description="Номер страницы"),
    page_size: int = Query(50, ge=1, le=1000, description="Размер страницы"),
    date_from: Optional[date] = Query(None, description="Дата начала периода"),
    date_to: Optional[date] = Query(None, description="Дата окончания периода"),
    category: Optional[str] = Query(None, description="Категория транзакции"),
    type: Optional[str] = Query(None, description="Тип транзакции (income/expense)"),
    status: Optional[str] = Query(None, description="Статус транзакции"),
    search: Optional[str] = Query(None, description="Поиск по описанию, контрагенту, номеру"),
    counterparty: Optional[str] = Query(None, description="Контрагент"),
):
    """Получение списка транзакций с фильтрацией и пагинацией"""
    try:
        offset = (page - 1) * page_size
        
        print(f"DEBUG: Получение транзакций - page={page}, page_size={page_size}, offset={offset}")
        
        # Получаем транзакции из реального BigQuery
        result_data = real_bigquery_service.get_transactions(
            limit=page_size,
            offset=offset,
            search=search,
            transaction_type=type,
            status=status,
            date_from=date_from.isoformat() if date_from else None,
            date_to=date_to.isoformat() if date_to else None,
            category_id=category
        )
        
        print(f"DEBUG: Получено транзакций: {len(result_data['transactions'])}")
        
        # Получаем финансовую сводку
        summary_data = real_bigquery_service.get_financial_summary(days=30)
        
        # Преобразуем данные в модели Pydantic
        transactions = []
        for tx_data in result_data['transactions']:
            # Парсим дату и время
            tx_date = datetime.strptime(tx_data['date'], '%Y-%m-%d').date() if tx_data['date'] else date.today()
            tx_time = datetime.strptime(tx_data['time'], '%H:%M').time() if tx_data['time'] else datetime.now().time()
            
            transaction = Transaction(
                id=tx_data['id'],
                transaction_date=tx_date,
                transaction_time=tx_time,
                type=tx_data['type'],
                amount=tx_data['amount'],
                currency=tx_data['currency'],
                category=tx_data['category'],
                subcategory=None,  # Пока нет в схеме
                description=tx_data['description'],
                counterparty=tx_data['counterparty'],
                reference_number=tx_data.get('reference', None) or tx_data.get('category_code', None),
                flight_number=None,  # Пока нет в схеме
                booking_id=None,  # Пока нет в схеме
                status=tx_data['status'],
                created_at=datetime.fromisoformat(tx_data['created_at']) if tx_data['created_at'] else datetime.now(),
                updated_at=datetime.fromisoformat(tx_data['updated_at']) if tx_data['updated_at'] else datetime.now(),
                metadata={"operation_type": tx_data.get('operation_type', ''), "payment_type": tx_data.get('payment_type', '')}
            )
            transactions.append(transaction)
        
        # Создаем сводку
        summary = TransactionSummary(
            total_income=summary_data['total_income'],
            total_expense=summary_data['total_expenses'],
            net_flow=summary_data['net_balance'],
            count=summary_data['total_transactions'],
            average_amount=summary_data['net_balance'] / max(summary_data['total_transactions'], 1),
            top_categories=[]  # Пока пустой список
        )
        
        # Пагинация
        total_count = result_data['total']
        total_pages = result_data['pages']
        
        result = PaginatedTransactions(
            transactions=transactions,
            total=total_count,
            page=page,
            page_size=page_size,
            total_pages=total_pages,
            summary=summary
        )
        
        return APIResponse(
            data=result,
            message="Транзакции получены успешно"
        )
        
    except Exception as e:
        import traceback
        print(f"ERROR: {e}")
        print(f"TRACEBACK: {traceback.format_exc()}")
        raise HTTPException(status_code=500, detail=f"Ошибка получения транзакций: {str(e)}")


@router.post("/transactions", response_model=APIResponse)
async def create_transaction(transaction: TransactionCreate):
    """Создание новой транзакции"""
    try:
        # Преобразуем в словарь для BigQuery
        transaction_data = {
            "transaction_date": transaction.transaction_date.isoformat(),
            "transaction_time": transaction.transaction_time.isoformat(),
            "type": transaction.type,
            "amount": float(transaction.amount),
            "currency": transaction.currency,
            "category": transaction.category,
            "subcategory": transaction.subcategory,
            "description": transaction.description,
            "counterparty": transaction.counterparty,
            "reference_number": transaction.reference_number,
            "flight_number": transaction.flight_number,
            "booking_id": transaction.booking_id,
            "status": transaction.status,
            "metadata": transaction.metadata
        }
        
        # Создаем транзакцию в BigQuery
        transaction_id = real_bigquery_service.create_transaction(transaction_data)
        
        # Возвращаем созданную транзакцию
        created_transaction = Transaction(
            id=transaction_id,
            created_at=datetime.now(),
            updated_at=datetime.now(),
            **transaction.dict()
        )
        
        return APIResponse(
            data=created_transaction,
            message="Транзакция создана успешно"
        )
        
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Ошибка создания транзакции: {str(e)}")


@router.get("/transactions/summary", response_model=APIResponse)
async def get_transactions_summary(
    date_from: Optional[date] = Query(None, description="Дата начала периода"),
    date_to: Optional[date] = Query(None, description="Дата окончания периода"),
    category: Optional[str] = Query(None, description="Категория"),
    type: Optional[str] = Query(None, description="Тип транзакции"),
):
    """Получение сводки по транзакциям"""
    try:
        summary_data = real_bigquery_service.get_transaction_summary(
            date_from=date_from,
            date_to=date_to,
            category=category,
            transaction_type=type,
        )
        
        summary = TransactionSummary(
            total_income=summary_data['total_income'],
            total_expense=summary_data['total_expense'],
            net_flow=summary_data['net_flow'],
            count=summary_data['count'],
            average_amount=summary_data['average_amount'],
            top_categories=[
                CategorySummary(**cat) for cat in summary_data['top_categories']
            ]
        )
        
        return APIResponse(
            data=summary,
            message="Сводка получена успешно"
        )
        
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Ошибка получения сводки: {str(e)}")


@router.get("/categories", response_model=APIResponse)
async def get_categories():
    """Получение списка всех категорий транзакций"""
    try:
        categories = real_bigquery_service.get_categories()
        
        return APIResponse(
            data=categories,
            message="Категории получены успешно"
        )
        
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Ошибка получения категорий: {str(e)}")


@router.get("/counterparties", response_model=APIResponse)
async def get_counterparties(
    search: Optional[str] = Query(None, description="Поиск по контрагентам")
):
    """Получение списка контрагентов"""
    try:
        counterparties = real_bigquery_service.get_counterparties(search=search)
        
        return APIResponse(
            data=counterparties,
            message="Контрагенты получены успешно"
        )
        
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Ошибка получения контрагентов: {str(e)}")


@router.get("/planned-transactions", response_model=APIResponse)
async def get_planned_transactions():
    """Получение планируемых транзакций"""
    try:
        df = real_bigquery_service.get_planned_transactions()
        
        planned_transactions = []
        for _, row in df.iterrows():
            planned_transaction = PlannedTransaction(
                id=row['id'],
                planned_date=row['planned_date'],
                type=row['type'],
                amount=row['amount'],
                category=row['category'],
                description=row['description'],
                counterparty=row['counterparty'],
                probability=row['probability'],
                priority=row['priority'],
                status=row['status'],
                created_at=row['created_at']
            )
            planned_transactions.append(planned_transaction)
        
        return APIResponse(
            data=planned_transactions,
            message="Планируемые транзакции получены успешно"
        )
        
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Ошибка получения планируемых транзакций: {str(e)}")


@router.get("/analytics/dashboard", response_model=APIResponse)
async def get_dashboard_data():
    """Получение данных для финансового дашборда"""
    try:
        # Для демонстрации возвращаем мок-данные
        # В реальности здесь будет сложная аналитика из BigQuery
        
        from decimal import Decimal
        
        # Получаем сводку за текущий месяц
        today = date.today()
        month_start = today.replace(day=1)
        
        summary_data = real_bigquery_service.get_transaction_summary(
            date_from=month_start,
            date_to=today
        )
        
        # Получаем последние транзакции
        recent_df = real_bigquery_service.get_transactions(limit=5)
        recent_transactions = []
        for _, row in recent_df.iterrows():
            transaction = Transaction(
                id=row['transaction_id'],
                transaction_date=row['transaction_date'],
                transaction_time=row['transaction_time'],
                type=row['type'],
                amount=row['amount'],
                currency=row['currency'] or 'RUB',
                category=row['category'],
                subcategory=row['subcategory'],
                description=row['description'],
                counterparty=row['counterparty'],
                reference_number=row['reference_number'],
                flight_number=row['flight_number'],
                booking_id=row['booking_id'],
                status=row['status'] or 'pending',
                created_at=row['created_at'],
                updated_at=row['updated_at'],
                metadata=row['metadata']
            )
            recent_transactions.append(transaction)
        
        # Мок KPI (в реальности рассчитываются из данных)
        kpis = [
            {
                "title": "Общая выручка",
                "value": f"₽{summary_data['total_income']:,.0f}",
                "change": "+12.5%",
                "trend": "up",
                "icon": "DollarSign",
                "color": "text-green-600 dark:text-green-400",
                "bg_color": "bg-green-100 dark:bg-green-900/20"
            },
            {
                "title": "Операционные расходы",
                "value": f"₽{summary_data['total_expense']:,.0f}",
                "change": "+5.3%",
                "trend": "up",
                "icon": "CreditCard",
                "color": "text-red-600 dark:text-red-400",
                "bg_color": "bg-red-100 dark:bg-red-900/20"
            },
            {
                "title": "Чистый поток",
                "value": f"₽{summary_data['net_flow']:,.0f}",
                "change": "+18.7%",
                "trend": "up",
                "icon": "TrendingUp",
                "color": "text-blue-600 dark:text-blue-400",
                "bg_color": "bg-blue-100 dark:bg-blue-900/20"
            }
        ]
        
        # Мок данных по категориям расходов
        expense_categories = [
            {
                "name": "Зарплаты и налоги",
                "amount": Decimal("8500000"),
                "budget": Decimal("9000000"),
                "change": 5.2,
                "icon": "Users",
                "color": "bg-blue-500",
                "transactions": 28
            },
            {
                "name": "Топливо",
                "amount": Decimal("4200000"),
                "budget": Decimal("4500000"),
                "change": -3.1,
                "icon": "Fuel",
                "color": "bg-orange-500",
                "transactions": 45
            }
        ]
        
        # Мок прогноза кеш-флоу
        cashflow_forecast = {
            "periods": [
                {
                    "period": "Текущая неделя",
                    "start_date": today,
                    "end_date": today,
                    "start_balance": Decimal("6800000"),
                    "planned_inflow": Decimal("8500000"),
                    "planned_outflow": Decimal("7200000"),
                    "end_balance": Decimal("8100000"),
                    "status": "positive",
                    "confidence": 0.95
                }
            ],
            "scenarios": [],
            "current_balance": Decimal("6800000"),
            "critical_threshold": Decimal("5000000")
        }
        
        summary = TransactionSummary(
            total_income=summary_data['total_income'],
            total_expense=summary_data['total_expense'],
            net_flow=summary_data['net_flow'],
            count=summary_data['count'],
            average_amount=summary_data['average_amount'],
            top_categories=[CategorySummary(**cat) for cat in summary_data['top_categories']]
        )
        
        dashboard_data = FinanceDashboardData(
            kpis=kpis,
            expense_categories=expense_categories,
            recent_transactions=recent_transactions,
            summary=summary,
            cashflow_forecast=cashflow_forecast
        )
        
        return APIResponse(
            data=dashboard_data,
            message="Данные дашборда получены успешно"
        )
        
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Ошибка получения данных дашборда: {str(e)}")


@router.get("/transactions/export")
async def export_transactions(
    date_from: Optional[date] = Query(None),
    date_to: Optional[date] = Query(None),
    category: Optional[str] = Query(None),
    type: Optional[str] = Query(None),
):
    """Экспорт транзакций в Excel"""
    try:
        from fastapi.responses import StreamingResponse
        import io
        
        # Получаем все транзакции (без пагинации для экспорта)
        df = real_bigquery_service.get_transactions(
            date_from=date_from,
            date_to=date_to,
            category=category,
            transaction_type=type,
            limit=10000  # Максимум для экспорта
        )
        
        # Создаем Excel файл в памяти
        output = io.BytesIO()
        with pd.ExcelWriter(output, engine='openpyxl') as writer:
            df.to_excel(writer, sheet_name='Транзакции', index=False)
        
        output.seek(0)
        
        # Возвращаем файл
        return StreamingResponse(
            io.BytesIO(output.read()),
            media_type='application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
            headers={"Content-Disposition": f"attachment; filename=transactions_{datetime.now().strftime('%Y%m%d')}.xlsx"}
        )
        
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Ошибка экспорта: {str(e)}")


# Добавим еще несколько эндпоинтов для демонстрации

@router.get("/cashflow/forecast", response_model=APIResponse)
async def get_cashflow_forecast(
    periods: int = Query(4, description="Количество периодов для прогноза"),
    scenario: str = Query("base", description="Сценарий прогноза")
):
    """Получение прогноза кеш-флоу"""
    try:
        # Здесь будет ML модель для прогнозирования
        # Пока возвращаем мок-данные
        
        from decimal import Decimal
        
        forecast_data = {
            "periods": [
                {
                    "period": f"Период {i+1}",
                    "start_date": date.today(),
                    "end_date": date.today(),
                    "start_balance": Decimal("6800000"),
                    "planned_inflow": Decimal("8500000"),
                    "planned_outflow": Decimal("7200000"),
                    "end_balance": Decimal("8100000"),
                    "status": "positive",
                    "confidence": 0.95 - (i * 0.1)
                }
                for i in range(periods)
            ],
            "scenarios": [
                {
                    "name": "Оптимистичный",
                    "inflow_multiplier": 1.15,
                    "outflow_multiplier": 0.95,
                    "description": "Высокий спрос, экономия расходов",
                    "end_balance": Decimal("9500000")
                },
                {
                    "name": "Базовый",
                    "inflow_multiplier": 1.0,
                    "outflow_multiplier": 1.0,
                    "description": "Текущие тренды",
                    "end_balance": Decimal("8100000")
                },
                {
                    "name": "Пессимистичный",
                    "inflow_multiplier": 0.85,
                    "outflow_multiplier": 1.1,
                    "description": "Снижение спроса, рост расходов",
                    "end_balance": Decimal("6700000")
                }
            ],
            "current_balance": Decimal("6800000"),
            "critical_threshold": Decimal("5000000")
        }
        
        return APIResponse(
            data=forecast_data,
            message="Прогноз кеш-флоу получен успешно"
        )
        
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Ошибка получения прогноза: {str(e)}")


@router.get("/analytics/periodic-stats", response_model=APIResponse)
async def get_periodic_stats(
    period: str = Query("month", description="Период (day/week/month/year)"),
    count: int = Query(12, description="Количество периодов")
):
    """Получение статистики по периодам"""
    try:
        # Здесь будет запрос к BigQuery для получения статистики
        # Пока возвращаем мок-данные
        
        stats = [
            {
                "period": f"2024-{i+1:02d}",
                "income": 5000000 + (i * 200000),
                "expense": 3500000 + (i * 150000),
                "net_flow": 1500000 + (i * 50000),
                "transactions_count": 150 + (i * 10)
            }
            for i in range(count)
        ]
        
        return APIResponse(
            data=stats,
            message="Статистика по периодам получена успешно"
        )
        
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Ошибка получения статистики: {str(e)}")


@router.get("/organizations/cashflow", response_model=APIResponse)
async def get_organizations_cashflow(
    date_from: Optional[date] = Query(None, description="Дата начала периода"),
    date_to: Optional[date] = Query(None, description="Дата окончания периода"),
):
    """Получение Cash Flow по организациям"""
    try:
        # Получаем данные о движении средств по организациям
        cashflow_data = real_bigquery_service.get_organizations_cashflow(
            date_from=date_from.isoformat() if date_from else None,
            date_to=date_to.isoformat() if date_to else None
        )
        
        return APIResponse(
            data=cashflow_data,
            message="Cash Flow по организациям получен успешно"
        )
        
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Ошибка получения Cash Flow: {str(e)}")
