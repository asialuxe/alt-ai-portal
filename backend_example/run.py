#!/usr/bin/env python3
"""
Скрипт запуска FastAPI сервера для финансового модуля
"""

import os
import sys
import uvicorn
from datetime import datetime

def setup_environment():
    """Настройка переменных окружения"""
    
    # Устанавливаем значения по умолчанию если они не установлены
    default_env = {
        "HOST": "0.0.0.0",
        "PORT": "8000", 
        "ENVIRONMENT": "development",
        "BIGQUERY_PROJECT_ID": "your-project-id",
        "BIGQUERY_DATASET": "finance",
        "LOG_LEVEL": "INFO"
    }
    
    for key, value in default_env.items():
        if key not in os.environ:
            os.environ[key] = value
            print(f"Установлена переменная {key}={value}")

def check_dependencies():
    """Проверка необходимых зависимостей"""
    required_packages = [
        "fastapi",
        "uvicorn", 
        "google-cloud-bigquery",
        "pandas",
        "pydantic"
    ]
    
    missing_packages = []
    
    for package in required_packages:
        try:
            __import__(package.replace("-", "_"))
        except ImportError:
            missing_packages.append(package)
    
    if missing_packages:
        print("❌ Отсутствуют необходимые пакеты:")
        for package in missing_packages:
            print(f"   - {package}")
        print("\nУстановите их командой:")
        print(f"pip install {' '.join(missing_packages)}")
        sys.exit(1)
    
    print("✅ Все зависимости установлены")

def main():
    """Основная функция запуска"""
    
    print("🚀 Запуск Altai Finance API")
    print("=" * 50)
    
    # Настройка окружения
    setup_environment()
    
    # Проверка зависимостей  
    check_dependencies()
    
    # Получение настроек
    host = os.getenv("HOST", "0.0.0.0")
    port = int(os.getenv("PORT", 8000))
    environment = os.getenv("ENVIRONMENT", "development")
    reload = environment == "development"
    
    print(f"📡 Хост: {host}")
    print(f"🔌 Порт: {port}")
    print(f"🌍 Окружение: {environment}")
    print(f"🔄 Автоперезагрузка: {'Да' if reload else 'Нет'}")
    print(f"⏰ Время запуска: {datetime.now().strftime('%Y-%m-%d %H:%M:%S')}")
    print("=" * 50)
    
    try:
        # Запуск сервера
        uvicorn.run(
            "main:app",
            host=host,
            port=port,
            reload=reload,
            log_level=os.getenv("LOG_LEVEL", "info").lower(),
            access_log=True
        )
    except KeyboardInterrupt:
        print("\n👋 Сервер остановлен")
    except Exception as e:
        print(f"❌ Ошибка запуска сервера: {e}")
        sys.exit(1)

if __name__ == "__main__":
    main()
