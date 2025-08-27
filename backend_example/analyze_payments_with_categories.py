#!/usr/bin/env python3
"""Анализ payments_incoming с категориями из cache_flows"""

import os
from google.cloud import bigquery
import pandas as pd

os.environ['GOOGLE_APPLICATION_CREDENTIALS'] = 'credentials.json'

def analyze_payments_with_categories():
    """Анализируем payments_incoming с категориями из cache_flows"""
    
    client = bigquery.Client(project='shining-berm-417220')
    
    print("=== АНАЛИЗ PAYMENTS_INCOMING + CACHE_FLOWS ===\n")
    
    try:
        # Анализ связи между таблицами
        print("СВЯЗЬ С КАТЕГОРИЯМИ (DDS):")
        print("-" * 60)
        link_query = """
        SELECT 
            COUNT(DISTINCT p.dds) as unique_dds_in_payments,
            COUNT(DISTINCT c.id) as unique_categories,
            COUNT(DISTINCT p.id) as payments_with_dds,
            COUNT(DISTINCT CASE WHEN p.dds IS NOT NULL THEN p.id END) as payments_linked
        FROM `shining-berm-417220.public.payments_incoming` p
        LEFT JOIN `shining-berm-417220.public.cache_flows` c ON p.dds = c.id
        """
        result = client.query(link_query).result()
        for row in result:
            print(f"Уникальных DDS в payments: {row.unique_dds_in_payments}")
            print(f"Уникальных категорий: {row.unique_categories}")
            print(f"Платежей с DDS: {row.payments_with_dds}")
            print(f"Связанных платежей: {row.payments_linked}")
        
        # Анализ по категориям
        print(f"\nПЛАТЕЖИ ПО КАТЕГОРИЯМ:")
        print("-" * 80)
        category_query = """
        SELECT 
            c.name as category_name,
            c.code as category_code,
            c.parent as parent_id,
            COUNT(p.id) as payment_count,
            SUM(p.amount) as total_amount,
            SUM(CASE WHEN p.amount > 0 THEN p.amount ELSE 0 END) as income,
            SUM(CASE WHEN p.amount < 0 THEN p.amount ELSE 0 END) as expense,
            AVG(p.amount) as avg_amount
        FROM `shining-berm-417220.public.payments_incoming` p
        JOIN `shining-berm-417220.public.cache_flows` c ON p.dds = c.id
        GROUP BY c.name, c.code, c.parent
        ORDER BY payment_count DESC
        LIMIT 20
        """
        result = client.query(category_query).result()
        for row in result:
            category = str(row.category_name)[:25] if row.category_name else "Без названия"
            code = str(row.category_code)[:10] if row.category_code else "N/A"
            parent = str(row.parent_id) if row.parent_id else "0"
            print(f"{category:25} | {code:10} | P:{parent:4} | {row.payment_count:6,} | {row.total_amount:15,.2f} | {row.income:12,.2f} | {row.expense:12,.2f}")
        
        # Анализ типов операций
        print(f"\nТИПЫ ОПЕРАЦИЙ:")
        print("-" * 60)
        type_query = """
        SELECT 
            p.type,
            p.payment_type,
            COUNT(*) as count,
            SUM(p.amount) as total_amount,
            AVG(p.amount) as avg_amount
        FROM `shining-berm-417220.public.payments_incoming` p
        GROUP BY p.type, p.payment_type
        ORDER BY count DESC
        LIMIT 15
        """
        result = client.query(type_query).result()
        for row in result:
            payment_type = str(row.payment_type)[:20] if row.payment_type else "NULL"
            print(f"Тип: {str(row.type):5} | {payment_type:20} | {row.count:6,} | {row.total_amount:15,.2f} | {row.avg_amount:10,.2f}")
        
        # Последние операции с категориями
        print(f"\nПОСЛЕДНИЕ ОПЕРАЦИИ (с категориями):")
        print("-" * 100)
        recent_query = """
        SELECT 
            p.amount,
            p.currency,
            p.date_pay,
            p.payment_type,
            p.comment,
            c.name as category,
            c.code as category_code
        FROM `shining-berm-417220.public.payments_incoming` p
        LEFT JOIN `shining-berm-417220.public.cache_flows` c ON p.dds = c.id
        WHERE p.date_pay IS NOT NULL
        ORDER BY p.date_pay DESC
        LIMIT 10
        """
        result = client.query(recent_query).result()
        for row in result:
            amount = f"{row.amount:,.2f}" if row.amount else "0.00"
            currency = row.currency or "N/A"
            date_pay = str(row.date_pay) if row.date_pay else "N/A"
            payment_type = str(row.payment_type)[:15] if row.payment_type else "N/A"
            comment = str(row.comment)[:25] if row.comment else "N/A"
            category = str(row.category)[:20] if row.category else "Без категории"
            print(f"{amount:>12} {currency:3} | {date_pay:10} | {payment_type:15} | {comment:25} | {category:20}")
        
        # Анализ без категорий
        print(f"\nПЛАТЕЖИ БЕЗ КАТЕГОРИЙ:")
        print("-" * 60)
        no_category_query = """
        SELECT 
            COUNT(*) as count_no_category,
            SUM(amount) as amount_no_category,
            COUNT(*) * 100.0 / (SELECT COUNT(*) FROM `shining-berm-417220.public.payments_incoming`) as percentage
        FROM `shining-berm-417220.public.payments_incoming`
        WHERE dds IS NULL
        """
        result = client.query(no_category_query).result()
        for row in result:
            print(f"Платежей без категории: {row.count_no_category:,} ({row.percentage:.1f}%)")
            print(f"Сумма без категории: {row.amount_no_category:,.2f}")
            
    except Exception as e:
        print(f"Ошибка при анализе: {e}")

if __name__ == "__main__":
    analyze_payments_with_categories()
