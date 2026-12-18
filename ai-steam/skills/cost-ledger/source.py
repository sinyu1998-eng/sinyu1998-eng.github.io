"""单一成本账本 —— 六项成本逐单过账（确定性）。

账本是全系统内核：真实利润 = 营收 − 六项成本，逐单可追溯、可回测。
"""
from __future__ import annotations

from dataclasses import dataclass

FIRST_LEG_RATE = 0.18      # 头程物流 = 货值 18%
LAST_LEG_PER_ITEM = 3.2    # 尾程履约 = 件数 × $3.2
LAST_LEG_CONSUMABLE = 1.0  # 单均耗材 $1
DEFAULT_COMMISSION = 0.15  # 平台佣金缺失时按 15% 计
MANAGEMENT_RATE = 0.04     # 管理分摊 = 营收 4%


@dataclass
class LedgerResult:
    revenue: float
    purchase: float
    first_leg: float
    last_leg: float
    commission: float
    ads: float
    management: float
    total_cost: float
    profit: float
    margin: float
    commission_estimated: bool  # True 表示该佣金为估算值，真实数据缺失


def compute(revenue: float,
            purchase: float,
            qty: int = 1,
            platform_fee: float | None = None,
            ads: float = 0.0) -> LedgerResult:
    first_leg = purchase * FIRST_LEG_RATE
    last_leg = qty * LAST_LEG_PER_ITEM + LAST_LEG_CONSUMABLE
    estimated = platform_fee is None
    commission = platform_fee if platform_fee is not None else revenue * DEFAULT_COMMISSION
    management = revenue * MANAGEMENT_RATE
    total = purchase + first_leg + last_leg + commission + ads + management
    profit = revenue - total
    return LedgerResult(
        revenue=round(revenue, 2),
        purchase=round(purchase, 2),
        first_leg=round(first_leg, 2),
        last_leg=round(last_leg, 2),
        commission=round(commission, 2),
        ads=round(ads, 2),
        management=round(management, 2),
        total_cost=round(total, 2),
        profit=round(profit, 2),
        margin=round(profit / revenue, 4) if revenue else 0.0,
        commission_estimated=estimated,
    )
