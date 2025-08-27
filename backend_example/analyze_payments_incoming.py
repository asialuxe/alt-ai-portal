#!/usr/bin/env python3
"""Подробный анализ таблицы payments_incoming"""

import os
from google.cloud import bigquery
import pandas as pd

# Настройка переменной окружения для аутентификации
os.environ['GOOGLE_APPLICATION_CREDENTIALS'] = 'credentials.json'

def analyze_payments_incoming():
    """Анализируем таблицу payments_incoming"""
    
    # Инициализация клиента BigQuery
    client = bigquery.Client(project='shining-berm-417220')
    
    table_id = 'shining-berm-417220.public.payments_incoming'
    
    print("=== АНАЛИЗ ТАБЛИЦЫ PAYMENTS_INCOMING ===\n")
    
    try:
        # Получаем схему таблицы
        table = client.get_table(table_id)
        print("СХЕМА ТАБЛИЦЫ:")
        print("-" * 50)
        for field in table.schema:
            print(f"{field.name:25} | {field.field_type:15} | {field.mode:10} | {field.description or ''}")
        
        # Общая статистика
        print(f"\n\nОБЩАЯ ИНФОРМАЦИЯ:")
        print("-" * 50)
        count_query = f"SELECT COUNT(*) as total_records FROM `{table_id}`"
        result = client.query(count_query).result()
        for row in result:
            print(f"Всего записей: {row.total_records:,}")
        
        # Статистика по суммам
        print(f"\nСТАТИСТИКА ПО СУММАМ:")
        print("-" * 50)
        stats_query = f"""
        SELECT 
            COUNT(*) as count,
            SUM(amount) as total_amount,
            AVG(amount) as avg_amount,
            MIN(amount) as min_amount,
            MAX(amount) as max_amount,
            COUNTIF(amount > 0) as positive_count,
            COUNTIF(amount < 0) as negative_count,
            COUNTIF(amount = 0) as zero_count
        FROM `{table_id}`
        """
        result = client.query(stats_query).result()
        for row in result:
            print(f"Общее количество: {row.count:,}")
            print(f"Общая сумма: {row.total_amount:,.2f}")
            print(f"Средняя сумма: {row.avg_amount:,.2f}")
            print(f"Минимальная сумма: {row.min_amount:,.2f}")
            print(f"Максимальная сумма: {row.max_amount:,.2f}")
            print(f"Положительные (доходы): {row.positive_count:,}")
            print(f"Отрицательные (расходы): {row.negative_count:,}")
            print(f"Нулевые: {row.zero_count:,}")
        
        # Анализ валют
        print(f"\nАНАЛИЗ ВАЛЮТ:")
        print("-" * 50)
        currency_query = f"""
        SELECT 
            currency,
            COUNT(*) as count,
            SUM(amount) as total_amount,
            SUM(CASE WHEN amount > 0 THEN amount ELSE 0 END) as income_amount,
            SUM(CASE WHEN amount < 0 THEN amount ELSE 0 END) as expense_amount
        FROM `{table_id}`
        WHERE currency IS NOT NULL
        GROUP BY currency
        ORDER BY count DESC
        LIMIT 10
        """
        result = client.query(currency_query).result()
        for row in result:
            print(f"{row.currency:5} | Записей: {row.count:6,} | Сумма: {row.total_amount:12,.2f} | Доходы: {row.income_amount:12,.2f} | Расходы: {row.expense_amount:12,.2f}")
        
        # Анализ типов операций
        print(f"\nАНАЛИЗ ТИПОВ ОПЕРАЦИЙ:")
        print("-" * 50)
        type_query = f"""
        SELECT 
            type,
            COUNT(*) as count,
            SUM(amount) as total_amount,
            AVG(amount) as avg_amount
        FROM `{table_id}`
        WHERE type IS NOT NULL
        GROUP BY type
        ORDER BY count DESC
        LIMIT 15
        """
        result = client.query(type_query).result()
        for row in result:
            print(f"{str(row.type)[:30]:30} | {row.count:6,} | {row.total_amount:12,.2f} | {row.avg_amount:10,.2f}")
        
        # Анализ категорий
        print(f"\nАНАЛИЗ КАТЕГОРИЙ:")
        print("-" * 50)
        category_query = f"""
        SELECT 
            category,
            COUNT(*) as count,
            SUM(amount) as total_amount,
            SUM(CASE WHEN amount > 0 THEN amount ELSE 0 END) as income_amount,
            SUM(CASE WHEN amount < 0 THEN amount ELSE 0 END) as expense_amount
        FROM `{table_id}`
        WHERE category IS NOT NULL
        GROUP BY category
        ORDER BY count DESC
        LIMIT 15
        """
        result = client.query(category_query).result()
        for row in result:
            print(f"{str(row.category)[:25]:25} | {row.count:5,} | Общ: {row.total_amount:10,.2f} | Дох: {row.income_amount:10,.2f} | Рас: {row.expense_amount:10,.2f}")
        
        # Анализ по датам
        print(f"\nАНАЛИЗ ПО ДАТАМ:")
        print("-" * 50)
        date_query = f"""
        SELECT 
            EXTRACT(YEAR FROM date) as year,
            EXTRACT(MONTH FROM date) as month,
            COUNT(*) as count,
            SUM(amount) as total_amount,
            SUM(CASE WHEN amount > 0 THEN amount ELSE 0 END) as income,
            SUM(CASE WHEN amount < 0 THEN amount ELSE 0 END) as expense
        FROM `{table_id}`
        WHERE date IS NOT NULL
        GROUP BY year, month
        ORDER BY year DESC, month DESC
        LIMIT 12
        """
        result = client.query(date_query).result()
        for row in result:
            print(f"{int(row.year)}-{int(row.month):02d} | {row.count:5,} | Общ: {row.total_amount:12,.2f} | Дох: {row.income:12,.2f} | Рас: {row.expense:12,.2f}")
        
        # Примеры записей
        print(f"\nПРИМЕРЫ ЗАПИСЕЙ:")
        print("-" * 50)
        sample_query = f"""
        SELECT *
        FROM `{table_id}`
        ORDER BY date DESC
        LIMIT 5
        """
        result = client.query(sample_query).result()
        df = result.to_dataframe()
        print(df.to_string())
        
    except Exception as e:
        print(f"Ошибка при анализе таблицы: {e}")

if __name__ == "__main__":
    analyze_payments_incoming()
