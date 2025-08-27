#!/usr/bin/env python3
"""
Скрипт для тестирования подключения к реальной BigQuery таблице
"""

import sys
import os
sys.path.append(os.path.dirname(__file__))

from services.real_bigquery_service import real_bigquery_service
import json
from datetime import datetime

def main():
    print("🔍 Тестирование подключения к BigQuery")
    print("=" * 60)
    
    try:
        # Тестируем подключение
        connection_test = real_bigquery_service.test_connection()
        
        if connection_test['status'] == 'success':
            print("✅ Подключение успешно!")
            print(f"📊 Всего записей: {connection_test['table_info']['total_records']}")
            print(f"📋 Количество колонок: {connection_test['table_info']['columns']}")
            print()
            
            # Показываем схему таблицы
            print("📋 Схема таблицы:")
            print("-" * 40)
            for field in connection_test['schema']:
                print(f"  {field['name']}: {field['type']} ({field['mode']})")
            print()
            
            # Исследуем структуру таблицы
            print("🔍 Исследование структуры таблицы...")
            table_info = real_bigquery_service.explore_table_structure()
            
            print(f"📊 Примеры данных (первые 5 записей):")
            print("-" * 40)
            for i, record in enumerate(table_info['sample_data'][:3]):
                print(f"Запись {i+1}:")
                for key, value in record.items():
                    if value is not None:
                        print(f"  {key}: {value}")
                print()
            
            # Тестируем получение данных
            print("📥 Тестирование получения данных...")
            sample_payments = real_bigquery_service.get_incoming_payments(limit=5)
            print(f"✅ Получено {len(sample_payments)} записей")
            
            # Получаем сводку
            print("📈 Получение сводки...")
            summary = real_bigquery_service.get_payments_summary()
            print(f"💰 Общая сумма: {summary['total_income']:,.2f}")
            print(f"🔢 Количество платежей: {summary['count']}")
            print(f"📊 Средняя сумма: {summary['average_amount']:,.2f}")
            
            # Тестируем маппинг к стандартному формату
            print("\n🔄 Тестирование маппинга данных...")
            mapped_data = real_bigquery_service.map_to_standard_format(sample_payments)
            print(f"✅ Замаплено {len(mapped_data)} записей")
            
            if len(mapped_data) > 0:
                print("Пример замапленных данных:")
                first_record = mapped_data.iloc[0]
                print(f"  ID: {first_record['transaction_id']}")
                print(f"  Дата: {first_record['transaction_date']}")
                print(f"  Сумма: {first_record['amount']}")
                print(f"  Описание: {first_record['description']}")
                print(f"  Контрагент: {first_record['counterparty']}")
            
        else:
            print("❌ Ошибка подключения!")
            print(f"Сообщение: {connection_test['message']}")
            
    except Exception as e:
        print(f"❌ Критическая ошибка: {e}")
        print(f"Тип ошибки: {type(e).__name__}")
        import traceback
        print(f"Трейс: {traceback.format_exc()}")

if __name__ == "__main__":
    main()
