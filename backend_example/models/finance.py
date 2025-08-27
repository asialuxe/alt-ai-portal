from pydantic import BaseModel, Field
from typing import Optional, List, Dict, Any, Literal
from datetime import date, datetime, time
from decimal import Decimal


class TransactionBase(BaseModel):
    transaction_date: date
    transaction_time: time
    type: Literal["income", "expense"]
    amount: Decimal
    currency: str = "RUB"
    category: str
    subcategory: Optional[str] = None
    description: str
    counterparty: str
    reference_number: Optional[str] = None
    flight_number: Optional[str] = None
    booking_id: Optional[str] = None
    status: Literal["pending", "completed", "failed"] = "pending"
    metadata: Optional[Dict[str, Any]] = None


class TransactionCreate(TransactionBase):
    pass


class TransactionUpdate(BaseModel):
    transaction_date: Optional[date] = None
    transaction_time: Optional[time] = None
    type: Optional[Literal["income", "expense"]] = None
    amount: Optional[Decimal] = None
    currency: Optional[str] = None
    category: Optional[str] = None
    subcategory: Optional[str] = None
    description: Optional[str] = None
    counterparty: Optional[str] = None
    reference_number: Optional[str] = None
    flight_number: Optional[str] = None
    booking_id: Optional[str] = None
    status: Optional[Literal["pending", "completed", "failed"]] = None
    metadata: Optional[Dict[str, Any]] = None


class Transaction(TransactionBase):
    id: str
    created_at: datetime
    updated_at: datetime

    class Config:
        from_attributes = True


class TransactionFilters(BaseModel):
    date_from: Optional[date] = None
    date_to: Optional[date] = None
    category: Optional[str] = None
    type: Optional[Literal["income", "expense"]] = None
    status: Optional[str] = None
    search: Optional[str] = None
    counterparty: Optional[str] = None


class CategorySummary(BaseModel):
    category: str
    amount: Decimal
    count: int
    percentage: float


class TransactionSummary(BaseModel):
    total_income: Decimal
    total_expense: Decimal
    net_flow: Decimal
    count: int
    average_amount: Decimal
    top_categories: List[CategorySummary]


class PaginatedTransactions(BaseModel):
    transactions: List[Transaction]
    total: int
    page: int
    page_size: int
    total_pages: int
    summary: TransactionSummary


class PlannedTransactionBase(BaseModel):
    planned_date: date
    type: Literal["income", "expense"]
    amount: Decimal
    category: str
    description: str
    counterparty: Optional[str] = None
    probability: Optional[float] = Field(None, ge=0, le=1)
    priority: Optional[Literal["high", "medium", "low"]] = "medium"
    status: Literal["planned", "executed", "cancelled"] = "planned"


class PlannedTransactionCreate(PlannedTransactionBase):
    pass


class PlannedTransaction(PlannedTransactionBase):
    id: str
    created_at: datetime

    class Config:
        from_attributes = True


class CashflowPeriod(BaseModel):
    period: str
    start_date: date
    end_date: date
    start_balance: Decimal
    planned_inflow: Decimal
    planned_outflow: Decimal
    end_balance: Decimal
    status: Literal["positive", "warning", "critical"]
    confidence: float


class CashflowScenario(BaseModel):
    name: str
    inflow_multiplier: float
    outflow_multiplier: float
    description: str
    end_balance: Decimal


class CashflowForecast(BaseModel):
    periods: List[CashflowPeriod]
    scenarios: List[CashflowScenario]
    current_balance: Decimal
    critical_threshold: Decimal


class FinanceKPI(BaseModel):
    title: str
    value: str
    change: str
    trend: Literal["up", "down"]
    icon: str
    color: str
    bg_color: str


class ExpenseCategory(BaseModel):
    name: str
    amount: Decimal
    budget: Decimal
    change: float
    icon: str
    color: str
    transactions: int


class FinanceDashboardData(BaseModel):
    kpis: List[FinanceKPI]
    expense_categories: List[ExpenseCategory]
    recent_transactions: List[Transaction]
    summary: TransactionSummary
    cashflow_forecast: CashflowForecast


class APIResponse(BaseModel):
    data: Any
    message: Optional[str] = None
    success: bool = True
    timestamp: datetime = Field(default_factory=datetime.now)
