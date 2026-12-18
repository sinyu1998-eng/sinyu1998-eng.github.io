"""CloudSail Connectors · 统一数据模型与连接器基座

所有平台连接器把数据归一化为同一套模型，供 CloudSail 内核（账本/库存/流转）消费。
"""
from __future__ import annotations

import dataclasses
from dataclasses import dataclass, field
from typing import Any, Optional, Protocol


@dataclass
class Product:
    sku: str
    title: str
    price: float
    currency: str = "USD"
    qty: Optional[int] = None          # 平台侧可售数量，可能拿不到则 None
    platform: str = ""
    url: str = ""
    raw: dict = field(default_factory=dict)


@dataclass
class OrderItem:
    sku: str
    qty: int
    unit_price: float
    currency: str = "USD"


@dataclass
class Order:
    order_id: str
    platform: str
    status: str                         # 归一化：pending/paid/shipped/delivered/cancelled/returned
    placed_at: str = ""
    currency: str = "USD"
    total: float = 0.0
    buyer_country: str = ""
    items: list[OrderItem] = field(default_factory=list)
    raw: dict = field(default_factory=dict)


@dataclass
class InventoryItem:
    sku: str
    qty: int
    warehouse: str = "platform"
    platform: str = ""


STATUS_MAP = {
    # 平台原始状态 → 统一状态
    "pending": "pending", "unshipped": "paid", "partiallyshipped": "paid",
    "shipped": "shipped", "delivered": "delivered", "canceled": "cancelled",
    "cancelled": "cancelled", "returned": "returned", "new": "paid",
    "accepted": "paid", "packed": "paid", "handed_over": "shipped",
    "in_transit": "shipped", "out_for_delivery": "shipped",
}


def normalize_status(raw_status: str) -> str:
    return STATUS_MAP.get((raw_status or "").strip().lower(), (raw_status or "unknown").lower())


class PlatformConnector(Protocol):
    """连接器协议：实现 pull_products / pull_orders / pull_inventory 三个方法。"""
    name: str

    def pull_products(self) -> list[Product]: ...
    def pull_orders(self, since: str = "") -> list[Order]: ...
    def pull_inventory(self) -> list[InventoryItem]: ...


def to_dicts(objs: list[Any]) -> list[dict]:
    return [dataclasses.asdict(o) if dataclasses.is_dataclass(o) else dict(o) for o in objs]
