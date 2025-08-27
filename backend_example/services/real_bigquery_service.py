#!/usr/bin/env python3
"""Реальный сервис для работы с BigQuery на основе анализа данных"""

import os
from typing import List, Optional, Dict, Any
from google.cloud import bigquery
import pandas as pd
from datetime import datetime, timedelta
import logging

logger = logging.getLogger(__name__)

# Настройка переменной окружения для аутентификации
os.environ['GOOGLE_APPLICATION_CREDENTIALS'] = 'credentials.json'

class RealBigQueryService:
    def __init__(self):
        self.client = bigquery.Client(project='shining-berm-417220')
        self.payments_table = 'shining-berm-417220.public.payments_incoming'
        self.categories_table = 'shining-berm-417220.public.cache_flows'
        self.organization_table = 'shining-berm-417220.public.organization'
        # ВАЖНО: таблица departments_organizations - DEPRECATED, используйте organization
        logger.info("BigQuery сервис инициализирован")
    
    def get_transactions(
        self, 
        limit: int = 50, 
        offset: int = 0,
        search: Optional[str] = None,
        transaction_type: Optional[str] = None,
        status: Optional[str] = None,
        date_from: Optional[str] = None,
        date_to: Optional[str] = None,
        category_id: Optional[str] = None
    ) -> Dict[str, Any]:
        """Получение транзакций из BigQuery с категориями"""
        
        # Базовый запрос с JOIN к категориям
        base_query = f"""
        SELECT 
            p.id,
            p.amount,
            p.currency,
            p.date_pay,
            p.payment_type,
            p.comment,
            p.counterparty,
            p.created_at,
            p.updated_at,
            p.type as operation_type,
            p.dds as category_id,
            c.name as category_name,
            c.code as category_code,
            c.parent as parent_category_id
        FROM `{self.payments_table}` p
        LEFT JOIN `{self.categories_table}` c ON p.dds = c.id
        WHERE 1=1
        """
        
        # Параметры для фильтрации
        params = []
        
        # Фильтр по типу (доходы/расходы)
        if transaction_type == 'income':
            base_query += " AND p.amount > 0"
        elif transaction_type == 'expense':
            base_query += " AND p.amount < 0"
        
        # Поиск по описанию или категории
        if search:
            base_query += " AND (LOWER(p.comment) LIKE @search OR LOWER(c.name) LIKE @search)"
            params.append(bigquery.ScalarQueryParameter('search', 'STRING', f'%{search.lower()}%'))
        
        # Фильтр по категории
        if category_id:
            base_query += " AND p.dds = @category_id"
            params.append(bigquery.ScalarQueryParameter('category_id', 'INTEGER', int(category_id)))
        
        # Фильтр по датам (date_pay в timestamp)
        if date_from:
            base_query += " AND p.date_pay >= @date_from"
            date_from_ts = int(datetime.strptime(date_from, '%Y-%m-%d').timestamp())
            params.append(bigquery.ScalarQueryParameter('date_from', 'INTEGER', date_from_ts))
        
        if date_to:
            base_query += " AND p.date_pay <= @date_to"
            date_to_ts = int(datetime.strptime(date_to, '%Y-%m-%d').timestamp()) + 86400
            params.append(bigquery.ScalarQueryParameter('date_to', 'INTEGER', date_to_ts))
        
        # Исключаем NULL даты для корректной сортировки
        base_query += " AND p.date_pay IS NOT NULL"
        
        # Сортировка и пагинация
        base_query += " ORDER BY p.date_pay DESC"
        base_query += f" LIMIT {limit} OFFSET {offset}"
        
        try:
            # Выполнение запроса
            job_config = bigquery.QueryJobConfig(query_parameters=params)
            query_job = self.client.query(base_query, job_config=job_config)
            results = query_job.result()
            
            transactions = []
            for row in results:
                # Преобразуем timestamp в дату
                date_str = datetime.fromtimestamp(row.date_pay).strftime('%Y-%m-%d') if row.date_pay else None
                time_str = datetime.fromtimestamp(row.date_pay).strftime('%H:%M') if row.date_pay else None
                
                # Определяем тип операции
                operation_type = 'income' if row.amount and row.amount > 0 else 'expense'
                
                # Статус всегда completed для исторических данных
                status = 'completed'
                
                transactions.append({
                    'id': str(row.id),
                    'amount': abs(float(row.amount)) if row.amount else 0.0,  # Всегда положительное
                    'currency': row.currency or 'USD',
                    'date': date_str,
                    'time': time_str,
                    'type': operation_type,
                    'description': row.comment or 'Без описания',
                    'status': status,
                    'category': row.category_name or 'Без категории',
                    'category_id': str(row.category_id) if row.category_id else None,
                    'category_code': row.category_code,
                    'counterparty': str(row.counterparty) if row.counterparty else '',
                    'operation_type': str(row.operation_type) if row.operation_type else '',
                    'payment_type': row.payment_type or '',
                    'created_at': datetime.fromtimestamp(row.created_at).isoformat() if row.created_at else None,
                    'updated_at': datetime.fromtimestamp(row.updated_at).isoformat() if row.updated_at else None
                })
            
            # Получаем общее количество для пагинации
            count_query = f"""
            SELECT COUNT(*) as total
            FROM `{self.payments_table}` p
            LEFT JOIN `{self.categories_table}` c ON p.dds = c.id
            WHERE p.date_pay IS NOT NULL
            """
            
            count_params = []
            
            if transaction_type == 'income':
                count_query += " AND p.amount > 0"
            elif transaction_type == 'expense':
                count_query += " AND p.amount < 0"
            
            if search:
                count_query += " AND (LOWER(p.comment) LIKE @search OR LOWER(c.name) LIKE @search)"
                count_params.append(bigquery.ScalarQueryParameter('search', 'STRING', f'%{search.lower()}%'))
            
            if category_id:
                count_query += " AND p.dds = @category_id"
                count_params.append(bigquery.ScalarQueryParameter('category_id', 'INTEGER', int(category_id)))
            
            if date_from:
                count_query += " AND p.date_pay >= @date_from"
                count_params.append(bigquery.ScalarQueryParameter('date_from', 'INTEGER', int(datetime.strptime(date_from, '%Y-%m-%d').timestamp())))
            
            if date_to:
                count_query += " AND p.date_pay <= @date_to"
                count_params.append(bigquery.ScalarQueryParameter('date_to', 'INTEGER', int(datetime.strptime(date_to, '%Y-%m-%d').timestamp()) + 86400))
            
            count_job_config = bigquery.QueryJobConfig(query_parameters=count_params)
            count_job = self.client.query(count_query, job_config=count_job_config)
            total_count = list(count_job.result())[0].total
            
            return {
                'transactions': transactions,
                'total': total_count,
                'page': offset // limit + 1,
                'pages': (total_count + limit - 1) // limit
            }
            
        except Exception as e:
            logger.error(f"Ошибка получения транзакций: {e}")
            return {
                'transactions': [],
                'total': 0,
                'page': 1,
                'pages': 1
            }
    
    def get_financial_summary(self, days: int = 30) -> Dict[str, Any]:
        """Получение финансовой сводки"""
        
        try:
            # Начальная дата (N дней назад)
            start_date = datetime.now() - timedelta(days=days)
            start_timestamp = int(start_date.timestamp())
            
            summary_query = f"""
            SELECT 
                SUM(CASE WHEN amount > 0 THEN amount ELSE 0 END) as total_income,
                SUM(CASE WHEN amount < 0 THEN amount ELSE 0 END) as total_expenses,
                SUM(amount) as net_balance,
                COUNT(CASE WHEN amount > 0 THEN 1 END) as income_count,
                COUNT(CASE WHEN amount < 0 THEN 1 END) as expense_count,
                COUNT(*) as total_transactions,
                COUNT(DISTINCT currency) as currencies_count
            FROM `{self.payments_table}`
            WHERE date_pay >= @start_timestamp AND date_pay IS NOT NULL
            """
            
            job_config = bigquery.QueryJobConfig(
                query_parameters=[
                    bigquery.ScalarQueryParameter('start_timestamp', 'INTEGER', start_timestamp)
                ]
            )
            
            query_job = self.client.query(summary_query, job_config=job_config)
            result = list(query_job.result())[0]
            
            return {
                'total_income': float(result.total_income) if result.total_income else 0.0,
                'total_expenses': abs(float(result.total_expenses)) if result.total_expenses else 0.0,
                'net_balance': float(result.net_balance) if result.net_balance else 0.0,
                'income_count': int(result.income_count) if result.income_count else 0,
                'expense_count': int(result.expense_count) if result.expense_count else 0,
                'total_transactions': int(result.total_transactions) if result.total_transactions else 0,
                'currencies_count': int(result.currencies_count) if result.currencies_count else 0,
                'period_days': days
            }
        
        except Exception as e:
            logger.error(f"Ошибка получения финансовой сводки: {e}")
            return {
                'total_income': 0.0,
                'total_expenses': 0.0,
                'net_balance': 0.0,
                'income_count': 0,
                'expense_count': 0,
                'total_transactions': 0,
                'currencies_count': 0,
                'period_days': days
            }
    
    def get_categories(self) -> List[Dict[str, Any]]:
        """Получение списка категорий из cache_flows"""
        
        try:
            categories_query = f"""
            SELECT 
                c.id,
                c.name,
                c.code,
                c.parent,
                COUNT(p.id) as transactions_count,
                SUM(p.amount) as total_amount
            FROM `{self.categories_table}` c
            LEFT JOIN `{self.payments_table}` p ON c.id = p.dds
            GROUP BY c.id, c.name, c.code, c.parent
            HAVING transactions_count > 0
            ORDER BY transactions_count DESC
            LIMIT 100
            """
            
            query_job = self.client.query(categories_query)
            results = query_job.result()
            
            categories = []
            for row in results:
                # Определяем тип категории по среднему значению транзакций
                category_type = 'both'
                if row.total_amount:
                    if row.total_amount > 0:
                        category_type = 'income'
                    elif row.total_amount < 0:
                        category_type = 'expense'
                
                categories.append({
                    'id': str(row.id),
                    'name': row.name or f'Категория {row.id}',
                    'code': row.code,
                    'parent_id': str(row.parent) if row.parent else None,
                    'type': category_type,
                    'transactions_count': int(row.transactions_count) if row.transactions_count else 0,
                    'total_amount': float(row.total_amount) if row.total_amount else 0.0
                })
            
            return categories
        
        except Exception as e:
            logger.error(f"Ошибка получения категорий: {e}")
            return []
    
    def get_currencies(self) -> List[str]:
        """Получение списка используемых валют"""
        
        try:
            currencies_query = f"""
            SELECT DISTINCT currency
            FROM `{self.payments_table}`
            WHERE currency IS NOT NULL
            ORDER BY currency
            """
            
            query_job = self.client.query(currencies_query)
            results = query_job.result()
            
            return [row.currency for row in results]
        
        except Exception as e:
            logger.error(f"Ошибка получения валют: {e}")
            return ['USD', 'EUR', 'RUB']
    
    def get_transaction_summary(self) -> Dict[str, Any]:
        """Получение общей статистики по транзакциям"""
        
        try:
            summary_query = f"""
            SELECT 
                COUNT(*) as total_transactions,
                COUNT(CASE WHEN amount > 0 THEN 1 END) as income_transactions,
                COUNT(CASE WHEN amount < 0 THEN 1 END) as expense_transactions,
                COUNT(CASE WHEN dds IS NOT NULL THEN 1 END) as categorized_transactions,
                COUNT(CASE WHEN dds IS NULL THEN 1 END) as uncategorized_transactions,
                SUM(amount) as total_balance,
                AVG(amount) as average_amount,
                MIN(date_pay) as earliest_date,
                MAX(date_pay) as latest_date
            FROM `{self.payments_table}`
            WHERE date_pay IS NOT NULL
            """
            
            query_job = self.client.query(summary_query)
            result = list(query_job.result())[0]
            
            return {
                'total_transactions': int(result.total_transactions) if result.total_transactions else 0,
                'income_transactions': int(result.income_transactions) if result.income_transactions else 0,
                'expense_transactions': int(result.expense_transactions) if result.expense_transactions else 0,
                'categorized_transactions': int(result.categorized_transactions) if result.categorized_transactions else 0,
                'uncategorized_transactions': int(result.uncategorized_transactions) if result.uncategorized_transactions else 0,
                'total_balance': float(result.total_balance) if result.total_balance else 0.0,
                'average_amount': float(result.average_amount) if result.average_amount else 0.0,
                'earliest_date': datetime.fromtimestamp(result.earliest_date).isoformat() if result.earliest_date else None,
                'latest_date': datetime.fromtimestamp(result.latest_date).isoformat() if result.latest_date else None,
                'categorization_percentage': round((int(result.categorized_transactions) / int(result.total_transactions)) * 100, 1) if result.total_transactions else 0
            }
        
        except Exception as e:
            logger.error(f"Ошибка получения статистики: {e}")
            return {
                'total_transactions': 0,
                'income_transactions': 0,
                'expense_transactions': 0,
                'categorized_transactions': 0,
                'uncategorized_transactions': 0,
                'total_balance': 0.0,
                'average_amount': 0.0,
                'earliest_date': None,
                'latest_date': None,
                'categorization_percentage': 0
            }
    
    def get_organizations_cashflow(
        self,
        date_from: Optional[str] = None,
        date_to: Optional[str] = None
    ) -> List[Dict[str, Any]]:
        """Получение Cash Flow по организациям из таблицы organization"""
        
        try:
            # Запрос с JOIN к правильной таблице organization
            query = f"""
            WITH org_flows AS (
                SELECT 
                    a.org,
                    o.name as org_name,
                    o.inn as org_inn,
                    a.currency,
                    COUNT(DISTINCT a.id) as account_count,
                    COUNT(p.id) as transaction_count,
                    SUM(CASE WHEN p.amount > 0 THEN p.amount ELSE 0 END) as total_income,
                    SUM(CASE WHEN p.amount < 0 THEN ABS(p.amount) ELSE 0 END) as total_expense,
                    SUM(p.amount) as net_flow
                FROM `shining-berm-417220.public.accounting` a
                LEFT JOIN `{self.payments_table}` p ON a.id = p.account
                LEFT JOIN `shining-berm-417220.public.organization` o ON a.org = o.id
                WHERE p.date_pay IS NOT NULL
                AND a.org IS NOT NULL
            """
            
            # Добавляем фильтры по датам
            if date_from:
                date_from_ts = int(datetime.strptime(date_from, '%Y-%m-%d').timestamp())
                query += f" AND p.date_pay >= {date_from_ts}"
            
            if date_to:
                date_to_ts = int(datetime.strptime(date_to, '%Y-%m-%d').timestamp()) + 86400
                query += f" AND p.date_pay <= {date_to_ts}"
            
            query += """
                GROUP BY a.org, o.name, o.inn, a.currency
            )
            SELECT 
                org,
                org_name,
                org_inn,
                ARRAY_AGG(
                    STRUCT(
                        currency,
                        transaction_count,
                        total_income,
                        total_expense,
                        net_flow
                    ) ORDER BY net_flow DESC
                ) as currency_details,
                SUM(account_count) as total_accounts,
                SUM(transaction_count) as total_transactions,
                SUM(total_income) as total_income,
                SUM(total_expense) as total_expense,
                SUM(net_flow) as total_net_flow
            FROM org_flows
            GROUP BY org, org_name, org_inn
            ORDER BY total_transactions DESC
            """
            
            query_job = self.client.query(query)
            results = query_job.result()
            
            organizations = []
            for row in results:
                org_data = {
                    'id': str(row.org),
                    'name': row.org_name if row.org_name else f"Организация {row.org}",
                    'inn': row.org_inn if row.org_inn else "",
                    'total_income': float(row.total_income) if row.total_income else 0.0,
                    'total_expense': float(row.total_expense) if row.total_expense else 0.0,
                    'net_flow': float(row.total_net_flow) if row.total_net_flow else 0.0,
                    'transaction_count': int(row.total_transactions) if row.total_transactions else 0,
                    'account_count': int(row.total_accounts) if row.total_accounts else 0,
                    'balances_by_currency': []
                }
                
                # Добавляем детали по валютам
                for detail in row.currency_details:
                    org_data['balances_by_currency'].append({
                        'currency': detail.currency,
                        'income': float(detail.total_income) if detail.total_income else 0.0,
                        'expense': float(detail.total_expense) if detail.total_expense else 0.0,
                        'net_flow': float(detail.net_flow) if detail.net_flow else 0.0,
                        'transaction_count': int(detail.transaction_count) if detail.transaction_count else 0
                    })
                
                organizations.append(org_data)
            
            return organizations
        
        except Exception as e:
            logger.error(f"Ошибка получения Cash Flow по организациям: {e}")
            return []

    def create_transaction(self, transaction_data: Dict[str, Any]) -> str:
        """Создание новой транзакции (заглушка)"""
        logger.warning("create_transaction не реализован")
        return str(datetime.now().timestamp())
    
    def get_counterparties(self, search: Optional[str] = None) -> List[str]:
        """Получение списка контрагентов (заглушка)"""
        logger.warning("get_counterparties не реализован")
        return []
    
    def get_planned_transactions(self) -> pd.DataFrame:
        """Получение планируемых транзакций (заглушка)"""
        logger.warning("get_planned_transactions не реализован")
        return pd.DataFrame()

# Создаем глобальный экземпляр сервиса
real_bigquery_service = RealBigQueryService()