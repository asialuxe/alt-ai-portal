#!/usr/bin/env python3
"""Проверка схемы таблицы cache_flows"""

import os
from google.cloud import bigquery

os.environ['GOOGLE_APPLICATION_CREDENTIALS'] = 'credentials.json'

def check_cache_flows_schema():
    client = bigquery.Client(project='shining-berm-417220')
    
    table_id = 'shining-berm-417220.public.cache_flows'
    
    print("=== СХЕМА ТАБЛИЦЫ CACHE_FLOWS ===\n")
    
    try:
        # Получаем схему таблицы
        table = client.get_table(table_id)
        print("СХЕМА:")
        print("-" * 50)
        for field in table.schema:
            print(f"{field.name:20} | {field.field_type:15} | {field.mode:10}")
        
        # Примеры данных
        print(f"\nПРИМЕРЫ ДАННЫХ:")
        print("-" * 50)
        sample_query = f"""
        SELECT *
        FROM `{table_id}`
        LIMIT 10
        """
        result = client.query(sample_query).result()
        for row in result:
            print(f"ID: {row.id}, Name: {row.name}")
            
    except Exception as e:
        print(f"Ошибка: {e}")

if __name__ == "__main__":
    check_cache_flows_schema()
