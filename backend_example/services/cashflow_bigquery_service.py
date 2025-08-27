import os
from typing import List, Optional, Dict, Any
from google.cloud import bigquery
from google.cloud.exceptions import NotFound
import pandas as pd
from datetime import date, datetime, time
import logging

logger = logging.getLogger(__name__)


class CashflowBigQueryService:
    def __init__(self):
        """Инициализация BigQuery клиента для таблицы cache_flows"""
        # Настройки для вашего проекта
        self.project_id = "shining-berm-417220"
        self.dataset_id = "public"
        self.table_name = "cache_flows"
        
        # Путь к credentials файлу
        credentials_path = os.path.join(os.path.dirname(__file__), '..', 'credentials.json')
        os.environ['GOOGLE_APPLICATION_CREDENTIALS'] = credentials_path
        
        # Инициализация клиента
        self.client = bigquery.Client(project=self.project_id)
        
        logger.info(f"Подключен к BigQuery проекту: {self.project_id}")
        logger.info(f"Таблица: {self.dataset_id}.{self.table_name}")

    def explore_table_structure(self) -> Dict[str, Any]:
        """Исследование структуры таблицы cache_flows"""
        try:
            table_id = f"{self.project_id}.{self.dataset_id}.{self.table_name}"
            table = self.client.get_table(table_id)
            
            # Получаем схему таблицы
            schema_info = []
            for field in table.schema:
                schema_info.append({
                    'name': field.name,
                    'type': field.field_type,
                    'mode': field.mode,
                    'description': field.description
                })
            
            # Получаем примеры данных
            query = f"""
            SELECT *
            FROM `{table_id}`
            LIMIT 5
            """
            
            sample_data = self.client.query(query).to_dataframe()
            
            # Подсчитываем общее количество записей
            count_query = f"SELECT COUNT(*) as total FROM `{table_id}`"
            total_count = self.client.query(count_query).to_dataframe().iloc[0]['total']
            
            return {
                'table_id': table_id,
                'schema': schema_info,
                'sample_data': sample_data.to_dict('records'),
                'total_records': int(total_count),
                'last_modified': table.modified.isoformat() if table.modified else None
            }
            
        except Exception as e:
            logger.error(f"Ошибка исследования таблицы: {e}")
            raise e

    def get_cashflow_transactions(
        self,
        date_from: Optional[date] = None,
        date_to: Optional[date] = None,
        transaction_type: Optional[str] = None,  # 'income' | 'expense' | None
        search: Optional[str] = None,
        limit: int = 50,
        offset: int = 0
    ) -> pd.DataFrame:
        """Получение транзакций из таблицы cache_flows"""
        
        table_id = f"{self.project_id}.{self.dataset_id}.{self.table_name}"
        
        # Базовый запрос
        query = f"""
        SELECT *
        FROM `{table_id}`
        WHERE 1=1
        """
        
        params = {}
        
        # Фильтр по дате (нужно определить правильное поле даты)
        if date_from:
            query += " AND DATE(date_field) >= @date_from"  # Поле нужно уточнить
            params["date_from"] = date_from
            
        if date_to:
            query += " AND DATE(date_field) <= @date_to"  # Поле нужно уточнить
            params["date_to"] = date_to
        
        # Фильтр по типу транзакции (приход/расход)
        if transaction_type == 'income':
            query += " AND amount > 0"
        elif transaction_type == 'expense':
            query += " AND amount < 0"
            
        # Поиск по тексту
        if search:
            query += """ 
            AND (
                LOWER(CAST(description AS STRING)) LIKE @search 
                OR LOWER(CAST(counterparty AS STRING)) LIKE @search 
                OR LOWER(CAST(reference AS STRING)) LIKE @search
            )
            """
            params["search"] = f"%{search.lower()}%"
        
        # Сортировка и лимиты
        query += " ORDER BY date_field DESC"  # Поле нужно уточнить
        query += f" LIMIT {limit} OFFSET {offset}"
        
        # Выполняем запрос
        job_config = bigquery.QueryJobConfig(
            query_parameters=[
                bigquery.ScalarQueryParameter(name, "DATE" if "date" in name else "STRING", value)
                for name, value in params.items()
            ]
        )
        
        try:
            return self.client.query(query, job_config=job_config).to_dataframe()
        except Exception as e:
            logger.error(f"Ошибка запроса данных: {e}")
            # Если запрос не работает, делаем простой запрос без фильтров
            simple_query = f"SELECT * FROM `{table_id}` LIMIT {limit} OFFSET {offset}"
            return self.client.query(simple_query).to_dataframe()

    def get_transactions_count(
        self,
        date_from: Optional[date] = None,
        date_to: Optional[date] = None,
        transaction_type: Optional[str] = None,
        search: Optional[str] = None,
    ) -> int:
        """Получение количества транзакций с учетом фильтров"""
        
        table_id = f"{self.project_id}.{self.dataset_id}.{self.table_name}"
        
        query = f"""
        SELECT COUNT(*) as total
        FROM `{table_id}`
        WHERE 1=1
        """
        
        params = {}
        
        if date_from:
            query += " AND DATE(date_field) >= @date_from"
            params["date_from"] = date_from
            
        if date_to:
            query += " AND DATE(date_field) <= @date_to"
            params["date_to"] = date_to
            
        if transaction_type == 'income':
            query += " AND amount > 0"
        elif transaction_type == 'expense':
            query += " AND amount < 0"
            
        if search:
            query += """ 
            AND (
                LOWER(CAST(description AS STRING)) LIKE @search 
                OR LOWER(CAST(counterparty AS STRING)) LIKE @search 
                OR LOWER(CAST(reference AS STRING)) LIKE @search
            )
            """
            params["search"] = f"%{search.lower()}%"
        
        job_config = bigquery.QueryJobConfig(
            query_parameters=[
                bigquery.ScalarQueryParameter(name, "DATE" if "date" in name else "STRING", value)
                for name, value in params.items()
            ]
        )
        
        try:
            result = self.client.query(query, job_config=job_config).to_dataframe()
            return int(result.iloc[0]['total'])
        except Exception as e:
            logger.error(f"Ошибка подсчета записей: {e}")
            # Fallback - простой подсчет
            simple_query = f"SELECT COUNT(*) as total FROM `{table_id}`"
            result = self.client.query(simple_query).to_dataframe()
            return int(result.iloc[0]['total'])

    def get_cashflow_summary(
        self,
        date_from: Optional[date] = None,
        date_to: Optional[date] = None,
    ) -> Dict[str, Any]:
        """Получение сводки по движению денежных средств"""
        
        table_id = f"{self.project_id}.{self.dataset_id}.{self.table_name}"
        
        # Запрос для получения сводки приходов и расходов
        query = f"""
        SELECT 
            SUM(CASE WHEN amount > 0 THEN amount ELSE 0 END) as total_income,
            SUM(CASE WHEN amount < 0 THEN ABS(amount) ELSE 0 END) as total_expense,
            SUM(amount) as net_flow,
            COUNT(*) as total_count,
            COUNT(CASE WHEN amount > 0 THEN 1 END) as income_count,
            COUNT(CASE WHEN amount < 0 THEN 1 END) as expense_count,
            AVG(ABS(amount)) as avg_amount
        FROM `{table_id}`
        WHERE 1=1
        """
        
        params = {}
        
        if date_from:
            query += " AND DATE(date_field) >= @date_from"
            params["date_from"] = date_from
            
        if date_to:
            query += " AND DATE(date_field) <= @date_to"
            params["date_to"] = date_to
        
        job_config = bigquery.QueryJobConfig(
            query_parameters=[
                bigquery.ScalarQueryParameter(name, "DATE", value)
                for name, value in params.items()
            ]
        )
        
        try:
            df = self.client.query(query, job_config=job_config).to_dataframe()
            
            if len(df) > 0:
                row = df.iloc[0]
                return {
                    "total_income": float(row['total_income']) if row['total_income'] else 0,
                    "total_expense": float(row['total_expense']) if row['total_expense'] else 0,
                    "net_flow": float(row['net_flow']) if row['net_flow'] else 0,
                    "count": int(row['total_count']) if row['total_count'] else 0,
                    "income_count": int(row['income_count']) if row['income_count'] else 0,
                    "expense_count": int(row['expense_count']) if row['expense_count'] else 0,
                    "average_amount": float(row['avg_amount']) if row['avg_amount'] else 0,
                    "top_categories": []
                }
            else:
                return {
                    "total_income": 0,
                    "total_expense": 0,
                    "net_flow": 0,
                    "count": 0,
                    "income_count": 0,
                    "expense_count": 0,
                    "average_amount": 0,
                    "top_categories": []
                }
                
        except Exception as e:
            logger.error(f"Ошибка получения сводки: {e}")
            return {
                "total_income": 0,
                "total_expense": 0,
                "net_flow": 0,
                "count": 0,
                "income_count": 0,
                "expense_count": 0,
                "average_amount": 0,
                "top_categories": []
            }

    def map_to_standard_format(self, df: pd.DataFrame) -> pd.DataFrame:
        """Приведение данных к стандартному формату транзакций"""
        if len(df) == 0:
            return pd.DataFrame()
        
        try:
            # Показываем доступные колонки для отладки
            logger.info(f"Доступные колонки: {list(df.columns)}")
            
            # Создаем стандартные поля на основе реальных данных
            standardized = pd.DataFrame()
            
            # Маппинг полей - адаптируем под реальную схему cache_flows
            standardized['transaction_id'] = df.get('id', df.index.astype(str).map(lambda x: f"CF-{x}"))
            standardized['transaction_date'] = pd.to_datetime(df.get('date', df.get('created_at', datetime.now()))).dt.date
            standardized['transaction_time'] = pd.to_datetime(df.get('date', df.get('created_at', datetime.now()))).dt.time
            
            # Определяем тип транзакции по сумме
            amounts = pd.to_numeric(df.get('amount', 0), errors='coerce')
            standardized['type'] = amounts.apply(lambda x: 'income' if x > 0 else 'expense')
            standardized['amount'] = amounts.abs()  # Берем абсолютное значение
            
            standardized['currency'] = df.get('currency', 'RUB')
            standardized['category'] = df.get('category', 'cashflow')
            standardized['subcategory'] = df.get('subcategory', None)
            standardized['description'] = df.get('description', df.get('purpose', 'Движение средств'))
            standardized['counterparty'] = df.get('counterparty', df.get('organization', 'Неизвестно'))
            standardized['reference_number'] = df.get('reference', df.get('document_number', ''))
            standardized['flight_number'] = df.get('flight_number', None)
            standardized['booking_id'] = df.get('booking_id', None)
            standardized['status'] = df.get('status', 'completed')
            standardized['created_at'] = pd.to_datetime(df.get('created_at', datetime.now()))
            standardized['updated_at'] = pd.to_datetime(df.get('updated_at', df.get('created_at', datetime.now())))
            standardized['metadata'] = None
            
            return standardized
            
        except Exception as e:
            logger.error(f"Ошибка маппинга данных: {e}")
            # Возвращаем пустой DataFrame с нужными колонками
            return pd.DataFrame(columns=[
                'transaction_id', 'transaction_date', 'transaction_time', 'type', 'amount',
                'currency', 'category', 'subcategory', 'description', 'counterparty',
                'reference_number', 'flight_number', 'booking_id', 'status',
                'created_at', 'updated_at', 'metadata'
            ])

    def test_connection(self) -> Dict[str, Any]:
        """Тестирование подключения к таблице cache_flows"""
        try:
            # Проверяем доступ к таблице
            table_info = self.explore_table_structure()
            
            # Пробуем получить несколько записей
            sample_data = self.get_cashflow_transactions(limit=3)
            
            return {
                "status": "success",
                "message": "Подключение к таблице cache_flows успешно",
                "table_info": {
                    "total_records": table_info['total_records'],
                    "columns": len(table_info['schema']),
                    "sample_records": len(sample_data)
                },
                "schema": table_info['schema']
            }
            
        except Exception as e:
            return {
                "status": "error",
                "message": f"Ошибка подключения: {str(e)}",
                "table_info": None,
                "schema": None
            }


# Создаем глобальный экземпляр сервиса
cashflow_bigquery_service = CashflowBigQueryService()
