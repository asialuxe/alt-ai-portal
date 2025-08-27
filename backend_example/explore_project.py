#!/usr/bin/env python3
"""
Скрипт для исследования BigQuery проекта и поиска актуальных таблиц
"""

import os
from google.cloud import bigquery
from datetime import datetime

def main():
    print("🔍 Исследование BigQuery проекта")
    print("=" * 60)
    
    # Настройка credentials
    credentials_path = os.path.join(os.path.dirname(__file__), 'credentials.json')
    os.environ['GOOGLE_APPLICATION_CREDENTIALS'] = credentials_path
    
    # Подключение к BigQuery
    project_id = "shining-berm-417220"
    client = bigquery.Client(project=project_id)
    
    try:
        print(f"📊 Проект: {project_id}")
        print()
        
        # Получаем список всех датасетов
        print("📁 Датасеты в проекте:")
        print("-" * 40)
        datasets = list(client.list_datasets())
        
        if not datasets:
            print("Датасеты не найдены")
            return
            
        for dataset in datasets:
            print(f"  📂 {dataset.dataset_id}")
            
            # Получаем таблицы в каждом датасете
            tables = list(client.list_tables(dataset.reference))
            
            if tables:
                print(f"     Таблицы ({len(tables)}):")
                for table in tables:
                    # Получаем информацию о таблице
                    table_ref = client.get_table(table.reference)
                    row_count = table_ref.num_rows if table_ref.num_rows else 0
                    size_mb = (table_ref.num_bytes / 1024 / 1024) if table_ref.num_bytes else 0
                    
                    print(f"       📋 {table.table_id}")
                    print(f"          Записей: {row_count:,}")
                    print(f"          Размер: {size_mb:.1f} MB")
                    
                    # Показываем последние изменения
                    if table_ref.modified:
                        modified = table_ref.modified.strftime('%Y-%m-%d %H:%M:%S')
                        print(f"          Изменено: {modified}")
                    
                    print()
            else:
                print("     Таблицы не найдены")
            
            print()
        
        # Поиск таблиц с финансовыми данными
        print("💰 Поиск финансовых таблиц...")
        print("-" * 40)
        
        finance_keywords = [
            'payment', 'transaction', 'finance', 'money', 'cash', 
            'income', 'expense', 'revenue', 'cost', 'budget',
            'invoice', 'billing', 'accounting'
        ]
        
        finance_tables = []
        
        for dataset in datasets:
            tables = list(client.list_tables(dataset.reference))
            for table in tables:
                table_name = table.table_id.lower()
                for keyword in finance_keywords:
                    if keyword in table_name:
                        table_ref = client.get_table(table.reference)
                        finance_tables.append({
                            'dataset': dataset.dataset_id,
                            'table': table.table_id,
                            'full_name': f"{dataset.dataset_id}.{table.table_id}",
                            'rows': table_ref.num_rows,
                            'modified': table_ref.modified
                        })
                        break
        
        if finance_tables:
            print("Найдены потенциально финансовые таблицы:")
            for ft in finance_tables:
                print(f"  💳 {ft['full_name']}")
                print(f"     Записей: {ft['rows']:,}")
                if ft['modified']:
                    print(f"     Изменено: {ft['modified'].strftime('%Y-%m-%d %H:%M:%S')}")
                print()
                
                # Показываем схему таблицы
                table_ref = client.get_table(f"{project_id}.{ft['full_name']}")
                print(f"     Схема таблицы:")
                for field in table_ref.schema[:10]:  # Показываем первые 10 полей
                    print(f"       - {field.name}: {field.field_type}")
                if len(table_ref.schema) > 10:
                    print(f"       ... еще {len(table_ref.schema) - 10} полей")
                print()
        else:
            print("Финансовые таблицы не найдены по ключевым словам")
        
        # Показываем самые большие таблицы
        print("📊 Самые большие таблицы (по количеству записей):")
        print("-" * 40)
        
        all_tables = []
        for dataset in datasets:
            tables = list(client.list_tables(dataset.reference))
            for table in tables:
                table_ref = client.get_table(table.reference)
                if table_ref.num_rows and table_ref.num_rows > 0:
                    all_tables.append({
                        'name': f"{dataset.dataset_id}.{table.table_id}",
                        'rows': table_ref.num_rows,
                        'modified': table_ref.modified
                    })
        
        # Сортируем по количеству записей
        all_tables.sort(key=lambda x: x['rows'], reverse=True)
        
        for table in all_tables[:10]:  # Топ 10
            print(f"  📋 {table['name']}")
            print(f"     Записей: {table['rows']:,}")
            if table['modified']:
                print(f"     Изменено: {table['modified'].strftime('%Y-%m-%d %H:%M:%S')}")
            print()
            
    except Exception as e:
        print(f"❌ Ошибка: {e}")
        import traceback
        traceback.print_exc()

if __name__ == "__main__":
    main()
