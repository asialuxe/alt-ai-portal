import os
from typing import List, Optional, Dict, Any
from google.cloud import bigquery
from google.cloud.exceptions import NotFound
import pandas as pd
from datetime import date, datetime, time
import logging

logger = logging.getLogger(__name__)


class BigQueryService:
    def __init__(self):
        """Инициализация BigQuery клиента"""
        # Получаем настройки из переменных окружения
        self.project_id = os.getenv("BIGQUERY_PROJECT_ID")
        self.dataset_id = os.getenv("BIGQUERY_DATASET", "finance")
        
        # Инициализация клиента
        self.client = bigquery.Client(project=self.project_id)
        self.dataset_ref = self.client.dataset(self.dataset_id)
        
        # Создаем датасет если не существует
        self._ensure_dataset_exists()
        
        # Создаем таблицы если не существуют
        self._ensure_tables_exist()

    def _ensure_dataset_exists(self):
        """Создает датасет если он не существует"""
        try:
            self.client.get_dataset(self.dataset_ref)
            logger.info(f"Dataset {self.dataset_id} already exists")
        except NotFound:
            dataset = bigquery.Dataset(self.dataset_ref)
            dataset.location = "US"
            dataset = self.client.create_dataset(dataset, timeout=30)
            logger.info(f"Created dataset {self.dataset_id}")

    def _ensure_tables_exist(self):
        """Создает таблицы если они не существуют"""
        self._create_transactions_table()
        self._create_planned_transactions_table()
        self._create_budgets_table()

    def _create_transactions_table(self):
        """Создает таблицу транзакций"""
        table_id = f"{self.project_id}.{self.dataset_id}.transactions"
        
        schema = [
            bigquery.SchemaField("transaction_id", "STRING", mode="REQUIRED"),
            bigquery.SchemaField("transaction_date", "DATE", mode="REQUIRED"),
            bigquery.SchemaField("transaction_time", "TIME", mode="REQUIRED"),
            bigquery.SchemaField("type", "STRING", mode="REQUIRED"),
            bigquery.SchemaField("amount", "NUMERIC", mode="REQUIRED"),
            bigquery.SchemaField("currency", "STRING", mode="NULLABLE"),
            bigquery.SchemaField("category", "STRING", mode="REQUIRED"),
            bigquery.SchemaField("subcategory", "STRING", mode="NULLABLE"),
            bigquery.SchemaField("description", "STRING", mode="REQUIRED"),
            bigquery.SchemaField("counterparty", "STRING", mode="REQUIRED"),
            bigquery.SchemaField("reference_number", "STRING", mode="REQUIRED"),
            bigquery.SchemaField("flight_number", "STRING", mode="NULLABLE"),
            bigquery.SchemaField("booking_id", "STRING", mode="NULLABLE"),
            bigquery.SchemaField("status", "STRING", mode="NULLABLE"),
            bigquery.SchemaField("created_at", "TIMESTAMP", mode="NULLABLE"),
            bigquery.SchemaField("updated_at", "TIMESTAMP", mode="NULLABLE"),
            bigquery.SchemaField("metadata", "JSON", mode="NULLABLE"),
        ]
        
        self._create_table_if_not_exists(table_id, schema)

    def _create_planned_transactions_table(self):
        """Создает таблицу планируемых транзакций"""
        table_id = f"{self.project_id}.{self.dataset_id}.planned_transactions"
        
        schema = [
            bigquery.SchemaField("id", "STRING", mode="REQUIRED"),
            bigquery.SchemaField("planned_date", "DATE", mode="REQUIRED"),
            bigquery.SchemaField("type", "STRING", mode="REQUIRED"),
            bigquery.SchemaField("amount", "NUMERIC", mode="REQUIRED"),
            bigquery.SchemaField("category", "STRING", mode="REQUIRED"),
            bigquery.SchemaField("description", "STRING", mode="REQUIRED"),
            bigquery.SchemaField("counterparty", "STRING", mode="NULLABLE"),
            bigquery.SchemaField("probability", "NUMERIC", mode="NULLABLE"),
            bigquery.SchemaField("priority", "STRING", mode="NULLABLE"),
            bigquery.SchemaField("status", "STRING", mode="NULLABLE"),
            bigquery.SchemaField("created_at", "TIMESTAMP", mode="NULLABLE"),
        ]
        
        self._create_table_if_not_exists(table_id, schema)

    def _create_budgets_table(self):
        """Создает таблицу бюджетов"""
        table_id = f"{self.project_id}.{self.dataset_id}.budgets"
        
        schema = [
            bigquery.SchemaField("id", "STRING", mode="REQUIRED"),
            bigquery.SchemaField("category", "STRING", mode="REQUIRED"),
            bigquery.SchemaField("period_start", "DATE", mode="REQUIRED"),
            bigquery.SchemaField("period_end", "DATE", mode="REQUIRED"),
            bigquery.SchemaField("budget_amount", "NUMERIC", mode="REQUIRED"),
            bigquery.SchemaField("spent_amount", "NUMERIC", mode="NULLABLE"),
            bigquery.SchemaField("created_at", "TIMESTAMP", mode="NULLABLE"),
        ]
        
        self._create_table_if_not_exists(table_id, schema)

    def _create_table_if_not_exists(self, table_id: str, schema: List[bigquery.SchemaField]):
        """Создает таблицу если она не существует"""
        try:
            self.client.get_table(table_id)
            logger.info(f"Table {table_id} already exists")
        except NotFound:
            table = bigquery.Table(table_id, schema=schema)
            table = self.client.create_table(table)
            logger.info(f"Created table {table_id}")

    def get_transactions(
        self,
        date_from: Optional[date] = None,
        date_to: Optional[date] = None,
        category: Optional[str] = None,
        transaction_type: Optional[str] = None,
        status: Optional[str] = None,
        search: Optional[str] = None,
        counterparty: Optional[str] = None,
        limit: int = 50,
        offset: int = 0
    ) -> pd.DataFrame:
        """Получение транзакций с фильтрацией"""
        
        base_query = f"""
        SELECT *
        FROM `{self.project_id}.{self.dataset_id}.transactions`
        WHERE 1=1
        """
        
        params = {}
        
        if date_from:
            base_query += " AND transaction_date >= @date_from"
            params["date_from"] = date_from
            
        if date_to:
            base_query += " AND transaction_date <= @date_to"
            params["date_to"] = date_to
            
        if category:
            base_query += " AND category = @category"
            params["category"] = category
            
        if transaction_type:
            base_query += " AND type = @type"
            params["type"] = transaction_type
            
        if status:
            base_query += " AND status = @status"
            params["status"] = status
            
        if search:
            base_query += """ 
            AND (
                LOWER(description) LIKE @search 
                OR LOWER(counterparty) LIKE @search 
                OR LOWER(reference_number) LIKE @search
            )
            """
            params["search"] = f"%{search.lower()}%"
            
        if counterparty:
            base_query += " AND LOWER(counterparty) LIKE @counterparty"
            params["counterparty"] = f"%{counterparty.lower()}%"
        
        base_query += " ORDER BY transaction_date DESC, transaction_time DESC"
        base_query += f" LIMIT {limit} OFFSET {offset}"
        
        job_config = bigquery.QueryJobConfig(
            query_parameters=[
                bigquery.ScalarQueryParameter(name, "DATE" if "date" in name else "STRING", value)
                for name, value in params.items()
            ]
        )
        
        return self.client.query(base_query, job_config=job_config).to_dataframe()

    def get_transactions_count(
        self,
        date_from: Optional[date] = None,
        date_to: Optional[date] = None,
        category: Optional[str] = None,
        transaction_type: Optional[str] = None,
        status: Optional[str] = None,
        search: Optional[str] = None,
        counterparty: Optional[str] = None,
    ) -> int:
        """Получение количества транзакций с учетом фильтров"""
        
        query = f"""
        SELECT COUNT(*) as total
        FROM `{self.project_id}.{self.dataset_id}.transactions`
        WHERE 1=1
        """
        
        params = {}
        
        if date_from:
            query += " AND transaction_date >= @date_from"
            params["date_from"] = date_from
            
        if date_to:
            query += " AND transaction_date <= @date_to"
            params["date_to"] = date_to
            
        if category:
            query += " AND category = @category"
            params["category"] = category
            
        if transaction_type:
            query += " AND type = @type"
            params["type"] = transaction_type
            
        if status:
            query += " AND status = @status"
            params["status"] = status
            
        if search:
            query += """ 
            AND (
                LOWER(description) LIKE @search 
                OR LOWER(counterparty) LIKE @search 
                OR LOWER(reference_number) LIKE @search
            )
            """
            params["search"] = f"%{search.lower()}%"
            
        if counterparty:
            query += " AND LOWER(counterparty) LIKE @counterparty"
            params["counterparty"] = f"%{counterparty.lower()}%"
        
        job_config = bigquery.QueryJobConfig(
            query_parameters=[
                bigquery.ScalarQueryParameter(name, "DATE" if "date" in name else "STRING", value)
                for name, value in params.items()
            ]
        )
        
        result = self.client.query(query, job_config=job_config).to_dataframe()
        return int(result.iloc[0]['total'])

    def create_transaction(self, transaction_data: Dict[str, Any]) -> str:
        """Создание новой транзакции"""
        table_id = f"{self.project_id}.{self.dataset_id}.transactions"
        
        # Добавляем ID и timestamps
        transaction_data["transaction_id"] = f"TXN-{datetime.now().strftime('%Y%m%d%H%M%S')}-{hash(str(transaction_data)) % 1000:03d}"
        transaction_data["created_at"] = datetime.now()
        transaction_data["updated_at"] = datetime.now()
        
        # Вставляем данные
        errors = self.client.insert_rows_json(
            self.client.get_table(table_id),
            [transaction_data]
        )
        
        if errors:
            raise Exception(f"Error inserting transaction: {errors}")
            
        return transaction_data["transaction_id"]

    def get_transaction_summary(
        self,
        date_from: Optional[date] = None,
        date_to: Optional[date] = None,
        category: Optional[str] = None,
        transaction_type: Optional[str] = None,
    ) -> Dict[str, Any]:
        """Получение сводки по транзакциям"""
        
        query = f"""
        SELECT 
            type,
            category,
            SUM(amount) as total_amount,
            COUNT(*) as count,
            AVG(amount) as avg_amount
        FROM `{self.project_id}.{self.dataset_id}.transactions`
        WHERE status = 'completed'
        """
        
        params = {}
        
        if date_from:
            query += " AND transaction_date >= @date_from"
            params["date_from"] = date_from
            
        if date_to:
            query += " AND transaction_date <= @date_to"
            params["date_to"] = date_to
            
        if category:
            query += " AND category = @category"
            params["category"] = category
            
        if transaction_type:
            query += " AND type = @type"
            params["type"] = transaction_type
        
        query += " GROUP BY type, category ORDER BY total_amount DESC"
        
        job_config = bigquery.QueryJobConfig(
            query_parameters=[
                bigquery.ScalarQueryParameter(name, "DATE" if "date" in name else "STRING", value)
                for name, value in params.items()
            ]
        )
        
        df = self.client.query(query, job_config=job_config).to_dataframe()
        
        # Агрегируем данные
        summary = {
            "total_income": float(df[df["type"] == "income"]["total_amount"].sum()),
            "total_expense": float(df[df["type"] == "expense"]["total_amount"].sum()),
            "count": int(df["count"].sum()),
            "average_amount": float(df["avg_amount"].mean()) if len(df) > 0 else 0,
            "top_categories": []
        }
        
        summary["net_flow"] = summary["total_income"] - summary["total_expense"]
        
        # Топ категории
        category_totals = df.groupby("category")["total_amount"].sum().sort_values(ascending=False)
        total_amount = category_totals.sum()
        
        for category, amount in category_totals.head(5).items():
            summary["top_categories"].append({
                "category": category,
                "amount": float(amount),
                "count": int(df[df["category"] == category]["count"].sum()),
                "percentage": float(amount / total_amount * 100) if total_amount > 0 else 0
            })
        
        return summary

    def get_categories(self) -> List[str]:
        """Получение списка всех категорий"""
        query = f"""
        SELECT DISTINCT category
        FROM `{self.project_id}.{self.dataset_id}.transactions`
        ORDER BY category
        """
        
        df = self.client.query(query).to_dataframe()
        return df["category"].tolist()

    def get_counterparties(self, search: Optional[str] = None) -> List[str]:
        """Получение списка контрагентов"""
        query = f"""
        SELECT DISTINCT counterparty
        FROM `{self.project_id}.{self.dataset_id}.transactions`
        """
        
        if search:
            query += " WHERE LOWER(counterparty) LIKE @search"
            job_config = bigquery.QueryJobConfig(
                query_parameters=[
                    bigquery.ScalarQueryParameter("search", "STRING", f"%{search.lower()}%")
                ]
            )
        else:
            job_config = None
        
        query += " ORDER BY counterparty LIMIT 100"
        
        df = self.client.query(query, job_config=job_config).to_dataframe()
        return df["counterparty"].tolist()

    def get_planned_transactions(self) -> pd.DataFrame:
        """Получение планируемых транзакций"""
        query = f"""
        SELECT *
        FROM `{self.project_id}.{self.dataset_id}.planned_transactions`
        WHERE status = 'planned'
        ORDER BY planned_date ASC
        """
        
        return self.client.query(query).to_dataframe()


# Создаем глобальный экземпляр сервиса
bigquery_service = BigQueryService()
