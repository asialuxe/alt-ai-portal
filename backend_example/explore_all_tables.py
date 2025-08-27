#!/usr/bin/env python3
"""
Полное исследование всех таблиц в проекте shining-berm-417220
"""

import os
import sys
sys.path.append(os.path.dirname(__file__))

from google.cloud import bigquery
import pandas as pd
import json
from datetime import datetime

def explore_table(client, project_id, dataset_id, table_name, max_records=5):
    """Детальное исследование одной таблицы"""
    table_id = f"{project_id}.{dataset_id}.{table_name}"
    
    try:
        print(f"\n📋 ТАБЛИЦА: {table_name}")
        print("=" * 60)
        
        # Получаем информацию о таблице
        table = client.get_table(table_id)
        
        print(f"📊 Основная информация:")
        print(f"  Записей: {table.num_rows:,}")
        print(f"  Размер: {(table.num_bytes / 1024 / 1024):.1f} MB")
        if table.modified:
            print(f"  Изменено: {table.modified.strftime('%Y-%m-%d %H:%M:%S')}")
        print()
        
        # Схема таблицы
        print(f"🗂️ Схема ({len(table.schema)} полей):")
        for field in table.schema:
            print(f"  {field.name}: {field.field_type}")
        print()
        
        # Примеры данных
        if table.num_rows > 0:
            print(f"📄 Примеры данных (до {max_records} записей):")
            
            sample_query = f"""
            SELECT *
            FROM `{table_id}`
            LIMIT {max_records}
            """
            
            try:
                sample_df = client.query(sample_query).to_dataframe()
                
                if len(sample_df) > 0:
                    for idx, row in sample_df.iterrows():
                        print(f"\n  Запись {idx + 1}:")
                        for col in sample_df.columns:
                            value = row[col]
                            if pd.notna(value):
                                # Обрезаем очень длинные значения
                                if isinstance(value, str) and len(value) > 100:
                                    value = value[:100] + "..."
                                print(f"    {col}: {value}")
                
                return sample_df
            except Exception as e:
                print(f"    ❌ Ошибка получения данных: {e}")
                return None
        else:
            print("📄 Таблица пуста")
            return None
            
    except Exception as e:
        print(f"❌ Ошибка исследования таблицы {table_name}: {e}")
        return None

def main():
    print("🔍 ПОЛНОЕ ИССЛЕДОВАНИЕ ПРОЕКТА shining-berm-417220")
    print("=" * 80)
    
    # Настройка credentials
    credentials_path = os.path.join(os.path.dirname(__file__), 'credentials.json')
    os.environ['GOOGLE_APPLICATION_CREDENTIALS'] = credentials_path
    
    # Подключение к BigQuery
    project_id = "shining-berm-417220"
    client = bigquery.Client(project=project_id)
    
    try:
        print(f"📊 Проект: {project_id}")
        
        # Получаем все датасеты
        datasets = list(client.list_datasets())
        
        if not datasets:
            print("❌ Датасеты не найдены")
            return
            
        print(f"\n📁 Найдено датасетов: {len(datasets)}")
        
        all_tables_info = {}
        
        # Проходим по всем датасетам
        for dataset in datasets:
            print(f"\n🗂️ ДАТАСЕТ: {dataset.dataset_id}")
            print("-" * 40)
            
            # Получаем таблицы в датасете
            tables = list(client.list_tables(dataset.reference))
            
            if not tables:
                print("  Таблицы не найдены")
                continue
                
            print(f"  Найдено таблиц: {len(tables)}")
            
            dataset_tables = {}
            
            # Исследуем каждую таблицу
            for table in tables:
                table_ref = client.get_table(table.reference)
                
                # Базовая информация
                table_info = {
                    'rows': table_ref.num_rows,
                    'size_mb': (table_ref.num_bytes / 1024 / 1024) if table_ref.num_bytes else 0,
                    'modified': table_ref.modified.strftime('%Y-%m-%d %H:%M:%S') if table_ref.modified else None,
                    'schema': [{'name': f.name, 'type': f.field_type} for f in table_ref.schema]
                }
                
                dataset_tables[table.table_id] = table_info
                
                print(f"    📋 {table.table_id}: {table_ref.num_rows:,} записей")
            
            all_tables_info[dataset.dataset_id] = dataset_tables
        
        # Детальное исследование ключевых таблиц
        print("\n" + "=" * 80)
        print("🔍 ДЕТАЛЬНОЕ ИССЛЕДОВАНИЕ КЛЮЧЕВЫХ ТАБЛИЦ")
        print("=" * 80)
        
        key_tables = [
            'cache_flows',           # категории расходов
            'accounting',            # счета и валюта  
            'departments_organizations', # офисы/филиалы
        ]
        
        # Ищем таблицы с финансовыми данными
        finance_keywords = [
            'payment', 'transaction', 'finance', 'money', 'cash', 
            'income', 'expense', 'revenue', 'cost', 'budget',
            'invoice', 'billing', 'movement', 'flow', 'balance'
        ]
        
        # Находим все таблицы и исследуем ключевые
        for dataset_id, tables in all_tables_info.items():
            for table_name, table_info in tables.items():
                
                # Исследуем ключевые таблицы подробно
                if table_name in key_tables:
                    explore_table(client, project_id, dataset_id, table_name, max_records=3)
                
                # Также исследуем таблицы с финансовыми ключевыми словами
                elif any(keyword in table_name.lower() for keyword in finance_keywords):
                    print(f"\n💰 НАЙДЕНА ФИНАНСОВАЯ ТАБЛИЦА: {table_name}")
                    explore_table(client, project_id, dataset_id, table_name, max_records=2)
        
        # Выводим сводку
        print("\n" + "=" * 80)
        print("📊 СВОДКА ПО ВСЕМ ТАБЛИЦАМ")
        print("=" * 80)
        
        total_tables = 0
        total_records = 0
        
        for dataset_id, tables in all_tables_info.items():
            print(f"\n📁 {dataset_id}:")
            for table_name, table_info in tables.items():
                total_tables += 1
                total_records += table_info['rows']
                
                # Помечаем важные таблицы
                marker = ""
                if table_name in key_tables:
                    marker = " ⭐ КЛЮЧЕВАЯ"
                elif any(keyword in table_name.lower() for keyword in finance_keywords):
                    marker = " 💰 ФИНАНСОВАЯ"
                
                print(f"  📋 {table_name}: {table_info['rows']:,} записей{marker}")
        
        print(f"\n📊 ИТОГО:")
        print(f"  Всего таблиц: {total_tables}")
        print(f"  Всего записей: {total_records:,}")
        
        # Сохраняем информацию в файл
        with open('project_structure.json', 'w', encoding='utf-8') as f:
            json.dump(all_tables_info, f, ensure_ascii=False, indent=2, default=str)
        
        print(f"\n💾 Структура проекта сохранена в project_structure.json")
                
    except Exception as e:
        print(f"❌ Критическая ошибка: {e}")
        import traceback
        traceback.print_exc()

if __name__ == "__main__":
    main()
