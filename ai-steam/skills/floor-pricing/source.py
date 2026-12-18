"""保本报价引擎 —— 确定性公式，绝不用概率模型。

为什么不用 AI：报价错一分钱就是亏损单，必须可复现、可审计。
"""
from __future__ import annotations

from dataclasses import dataclass

# 可变成本率 20% = 国内报关 3% + 佣金 5% + 海运保险 8% + 管理 4%
VAR_COST_RATE = 0.20
DEFAULT_TARGET_MARGIN = 0.18


@dataclass
class QuoteResult:
    cost: float
    floor_price: float        # 保本底价 = 成本 ÷ 0.8
    suggest_price: float      # 建议报价 = 成本 ÷ 0.62（含目标毛利 18%）
    final_price: float        # 实际报出价
    branch: str               # above_suggest / negotiable / below_floor
    gross_margin: float       # 实际毛利率
    accepted: bool
    advice: str
    deterministic: bool = True  # 恒定 True：此处不接受 AI 介入


def quote(cost: float,
          customer_offer: float | None = None,
          target_margin: float = DEFAULT_TARGET_MARGIN) -> QuoteResult:
    """三分支判断。cost 为含采购与头程后的总成本基数。"""
    floor = cost / (1 - VAR_COST_RATE)                       # ÷ 0.8
    suggest = cost / (1 - VAR_COST_RATE - target_margin)      # ÷ 0.62

    def margin_of(price: float) -> float:
        return (price - cost) / price if price > 0 else 0.0

    if customer_offer is None:
        return QuoteResult(cost, round(floor, 2), round(suggest, 2), round(suggest, 2),
                           "no_offer", round(margin_of(suggest), 4), True,
                           "未提供客户出价，按建议报价报出，预留谈判空间")

    if customer_offer >= suggest:
        # 分支一：高于建议价 → 按建议价报，留谈判空间
        return QuoteResult(cost, round(floor, 2), round(suggest, 2), round(suggest, 2),
                           "above_suggest", round(margin_of(suggest), 4), True,
                           f"客户出价 ${customer_offer:,.2f} 高于建议价，按建议价报出，"
                           f"预留 ${customer_offer - suggest:,.2f} 谈判空间")

    if customer_offer >= floor:
        # 分支二：介于保本与建议之间 → 可接，显示真实毛利率
        return QuoteResult(cost, round(floor, 2), round(suggest, 2), round(customer_offer, 2),
                           "negotiable", round(margin_of(customer_offer), 4), True,
                           f"客户出价在保本线与建议价之间，可接单，"
                           f"实际毛利率 {margin_of(customer_offer) * 100:.1f}%")

    # 分支三：低于保本 → 绝不亏本报单
    return QuoteResult(cost, round(floor, 2), round(suggest, 2), round(floor, 2),
                       "below_floor", round(margin_of(floor), 4), False,
                       f"客户出价 ${customer_offer:,.2f} 低于保本底价 ${floor:,.2f}，"
                       f"已自动按保本价报出；建议谈量、改 FOB 或调整规格，绝不亏本接单")
