#!/usr/bin/env python3
"""
Скрипт для исследования таблицы cache_flows
"""

import os
import sys
sys.path.append(os.path.dirname(__file__))

from google.cloud import bigquery
import pandas as pd
import json
from datetime import datetime

def main():
    print("🔍 Исследование таблицы cache_flows")
    print("=" * 60)
    
    # Настройка credentials
    credentials_path = os.path.join(os.path.dirname(__file__), 'credentials.json')
    os.environ['GOOGLE_APPLICATION_CREDENTIALS'] = credentials_path
    
    # Подключение к BigQuery
    project_id = "shining-berm-417220"
    dataset_id = "public"  
    table_name = "cache_flows"
    table_id = f"{project_id}.{dataset_id}.{table_name}"
    
    client = bigquery.Client(project=project_id)
    
    try:
        print(f"📊 Таблица: {table_id}")
        print()
        
        # Получаем информацию о таблице
        table = client.get_table(table_id)
        
        print(f"📋 Схема таблицы ({len(table.schema)} полей):")
        print("-" * 40)
        for field in table.schema:
            print(f"  {field.name}: {field.field_type} ({field.mode})")
            if field.description:
                print(f"    Описание: {field.description}")
        print()
        
        # Основная информация
        print(f"📊 Общая информация:")
        print(f"  Всего записей: {table.num_rows:,}")
        print(f"  Размер: {(table.num_bytes / 1024 / 1024):.1f} MB")
        if table.modified:
            print(f"  Последнее изменение: {table.modified.strftime('%Y-%m-%d %H:%M:%S')}")
        print()
        
        # Получаем примеры данных
        print("📄 Примеры данных (первые 10 записей):")
        print("-" * 40)
        
        sample_query = f"""
        SELECT *
        FROM `{table_id}`
        LIMIT 10
        """
        
        sample_df = client.query(sample_query).to_dataframe()
        
        if len(sample_df) > 0:
            print("Доступные колонки:")
            for i, col in enumerate(sample_df.columns):
                print(f"  {i+1}. {col}")
            print()
            
            # Показываем первые несколько записей
            for idx, row in sample_df.head(5).iterrows():
                print(f"Запись {idx + 1}:")
                for col in sample_df.columns:
                    value = row[col]
                    if pd.notna(value):
                        print(f"  {col}: {value}")
                print()
        
        # Исследуем структуру данных
        print("🔍 Анализ данных:")
        print("-" * 40)
        
        # Проверяем наличие числовых полей (суммы)
        numeric_columns = sample_df.select_dtypes(include=['number']).columns.tolist()
        if numeric_columns:
            print(f"Числовые поля: {numeric_columns}")
        
        # Проверяем наличие дат
        date_columns = sample_df.select_dtypes(include=['datetime64']).columns.tolist()
        if date_columns:
            print(f"Поля с датами: {date_columns}")
        
        # Ищем поля которые могут содержать категории/направления
        text_columns = sample_df.select_dtypes(include=['object']).columns.tolist()
        if text_columns:
            print(f"Текстовые поля: {text_columns}")
        
        print()
        
        # Ищем данные по категориям (направления Asialuxe)
        print("🏢 Поиск данных по направлениям Asialuxe:")
        print("-" * 40)
        
        asialuxe_query = f"""
        SELECT *
        FROM `{table_id}`
        WHERE LOWER(CAST(ANY_VALUE AS STRING)) LIKE '%asialuxe%'
           OR LOWER(CAST(ANY_VALUE AS STRING)) LIKE '%tashkent%'
           OR LOWER(CAST(ANY_VALUE AS STRING)) LIKE '%antalya%'
           OR LOWER(CAST(ANY_VALUE AS STRING)) LIKE '%istanbul%'
           OR LOWER(CAST(ANY_VALUE AS STRING)) LIKE '%prague%'
           OR LOWER(CAST(ANY_VALUE AS STRING)) LIKE '%bulgaria%'
        LIMIT 5
        """
        
        # Более простой поиск по строковым полям
        for col in text_columns:
            search_query = f"""
            SELECT {col}, COUNT(*) as count
            FROM `{table_id}`
            WHERE LOWER({col}) LIKE '%asialuxe%'
               OR LOWER({col}) LIKE '%tashkent%'
               OR LOWER({col}) LIKE '%antalya%'
               OR LOWER({col}) LIKE '%istanbul%'
               OR LOWER({col}) LIKE '%prague%'
               OR LOWER({col}) LIKE '%bulgaria%'
            GROUP BY {col}
            LIMIT 10
            """
            
            try:
                search_df = client.query(search_query).to_dataframe()
                if len(search_df) > 0:
                    print(f"Найдены данные в поле '{col}':")
                    for _, row in search_df.iterrows():
                        print(f"  {row[col]}: {row['count']} записей")
                    print()
            except Exception as e:
                print(f"Ошибка поиска в поле {col}: {e}")
        
        # Анализ сумм
        print("💰 Анализ сумм:")
        print("-" * 40)
        
        for col in numeric_columns:
            stats_query = f"""
            SELECT 
                COUNT(*) as total_records,
                COUNT({col}) as non_null_records,
                MIN({col}) as min_value,
                MAX({col}) as max_value,
                AVG({col}) as avg_value,
                SUM({col}) as total_sum
            FROM `{table_id}`
            WHERE {col} IS NOT NULL
            """
            
            try:
                stats_df = client.query(stats_query).to_dataframe()
                if len(stats_df) > 0:
                    stats = stats_df.iloc[0]
                    print(f"Поле '{col}':")
                    print(f"  Записей с данными: {stats['non_null_records']:,}")
                    print(f"  Мин. значение: {stats['min_value']:,.2f}")
                    print(f"  Макс. значение: {stats['max_value']:,.2f}")
                    print(f"  Среднее: {stats['avg_value']:,.2f}")
                    print(f"  Общая сумма: {stats['total_sum']:,.2f}")
                    print()
            except Exception as e:
                print(f"Ошибка анализа поля {col}: {e}")
        
        # Поиск записей с движением (приходы/расходы)
        print("📈 Поиск записей с движением средств:")
        print("-" * 40)
        
        for col in numeric_columns:
            movement_query = f"""
            SELECT 
                COUNT(CASE WHEN {col} > 0 THEN 1 END) as positive_count,
                COUNT(CASE WHEN {col} < 0 THEN 1 END) as negative_count,
                COUNT(CASE WHEN {col} = 0 THEN 1 END) as zero_count,
                SUM(CASE WHEN {col} > 0 THEN {col} ELSE 0 END) as total_positive,
                SUM(CASE WHEN {col} < 0 THEN ABS({col}) ELSE 0 END) as total_negative
            FROM `{table_id}`
            WHERE {col} IS NOT NULL
            """
            
            try:
                movement_df = client.query(movement_query).to_dataframe()
                if len(movement_df) > 0:
                    movement = movement_df.iloc[0]
                    print(f"Поле '{col}':")
                    print(f"  Положительные значения (приходы): {movement['positive_count']:,}")
                    print(f"  Отрицательные значения (расходы): {movement['negative_count']:,}")
                    print(f"  Нулевые значения: {movement['zero_count']:,}")
                    print(f"  Сумма приходов: {movement['total_positive']:,.2f}")
                    print(f"  Сумма расходов: {movement['total_negative']:,.2f}")
                    print()
            except Exception as e:
                print(f"Ошибка анализа движения в поле {col}: {e}")
                
    except Exception as e:
        print(f"❌ Ошибка: {e}")
        import traceback
        traceback.print_exc()

if __name__ == "__main__":
    main()
