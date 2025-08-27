#!/usr/bin/env python3
"""Простой тест подключения к BigQuery и получения данных"""

import os
import json
from google.cloud import bigquery
from datetime import datetime

# Настройка аутентификации
os.environ['GOOGLE_APPLICATION_CREDENTIALS'] = 'credentials.json'

def test_bigquery_connection():
    """Тестирование подключения к BigQuery"""
    try:
        # Инициализация клиента
        client = bigquery.Client(project='shining-berm-417220')
        
        print("✅ BigQuery клиент инициализирован успешно")
        
        # Тест запроса - получаем 5 последних транзакций
        query = """
        SELECT 
            p.id,
            p.amount,
            p.currency,
            p.date_pay,
            p.comment,
            c.name as category_name
        FROM `shining-berm-417220.public.payments_incoming` p
        LEFT JOIN `shining-berm-417220.public.cache_flows` c ON p.dds = c.id
        WHERE p.date_pay IS NOT NULL
        ORDER BY p.date_pay DESC
        LIMIT 5
        """
        
        print("🔍 Выполняем тестовый запрос...")
        
        query_job = client.query(query)
        results = query_job.result()
        
        print("📊 Результаты:")
        print("-" * 80)
        
        count = 0
        for row in results:
            count += 1
            date_str = datetime.fromtimestamp(row.date_pay).strftime('%Y-%m-%d %H:%M') if row.date_pay else 'N/A'
            amount_str = f"{row.amount:,.2f}" if row.amount else "0.00"
            currency = row.currency or "N/A"
            comment = (row.comment or "Без описания")[:50]
            category = (row.category_name or "Без категории")[:30]
            
            print(f"{count}. {date_str} | {amount_str:>15} {currency:<3} | {comment:<50} | {category}")
        
        print("-" * 80)
        print(f"✅ Успешно получено {count} записей")
        
        # Тест статистики
        stats_query = """
        SELECT 
            COUNT(*) as total_transactions,
            SUM(CASE WHEN amount > 0 THEN amount ELSE 0 END) as total_income,
            SUM(CASE WHEN amount < 0 THEN amount ELSE 0 END) as total_expenses,
            COUNT(DISTINCT currency) as currencies_count,
            MIN(date_pay) as earliest_date,
            MAX(date_pay) as latest_date
        FROM `shining-berm-417220.public.payments_incoming`
        WHERE date_pay IS NOT NULL
        """
        
        print("\n📈 Получаем общую статистику...")
        
        stats_job = client.query(stats_query)
        stats_result = list(stats_job.result())[0]
        
        print("\n📊 ОБЩАЯ СТАТИСТИКА:")
        print("-" * 50)
        print(f"Всего транзакций: {stats_result.total_transactions:,}")
        print(f"Общие доходы: {stats_result.total_income:,.2f}")
        print(f"Общие расходы: {stats_result.total_expenses:,.2f}")
        print(f"Чистый баланс: {(stats_result.total_income + stats_result.total_expenses):,.2f}")
        print(f"Количество валют: {stats_result.currencies_count}")
        
        if stats_result.earliest_date:
            earliest = datetime.fromtimestamp(stats_result.earliest_date).strftime('%Y-%m-%d')
            print(f"Самая ранняя дата: {earliest}")
        
        if stats_result.latest_date:
            latest = datetime.fromtimestamp(stats_result.latest_date).strftime('%Y-%m-%d')
            print(f"Самая поздняя дата: {latest}")
        
        print("\n🎉 Все тесты пройдены успешно!")
        
        return True
        
    except Exception as e:
        print(f"❌ Ошибка: {e}")
        return False

def test_categories():
    """Тест получения категорий"""
    try:
        client = bigquery.Client(project='shining-berm-417220')
        
        print("\n🔍 Тестируем получение категорий...")
        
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
        LIMIT 10
        """
        
        query_job = client.query(query)
        results = query_job.result()
        
        print("\n📁 ТОП-10 КАТЕГОРИЙ:")
        print("-" * 70)
        
        for i, row in enumerate(results, 1):
            name = (row.name or f"Категория {row.id}")[:30]
            code = row.code or "N/A"
            parent = f"P:{row.parent}" if row.parent else "ROOT"
            count = row.transactions_count
            
            print(f"{i:2}. {name:<30} | {code:<10} | {parent:<6} | {count:,} транз.")
        
        print("✅ Категории получены успешно!")
        
        return True
        
    except Exception as e:
        print(f"❌ Ошибка получения категорий: {e}")
        return False

if __name__ == "__main__":
    print("🚀 Запуск тестирования BigQuery подключения")
    print("=" * 60)
    
    # Проверяем файл credentials
    if not os.path.exists('credentials.json'):
        print("❌ Файл credentials.json не найден!")
        exit(1)
    
    # Выполняем тесты
    test1 = test_bigquery_connection()
    test2 = test_categories()
    
    print("\n" + "=" * 60)
    if test1 and test2:
        print("🎉 ВСЕ ТЕСТЫ ПРОШЛИ УСПЕШНО!")
        print("✅ BigQuery подключение работает корректно")
        print("✅ Данные можно получать и обрабатывать")
    else:
        print("❌ НЕКОТОРЫЕ ТЕСТЫ НЕ ПРОШЛИ")
        exit(1)
