"""外贸九段状态机 —— 确定性关键路径，不使用 AI。

设计要点：
1. 九个阶段严格单向推进，非法迁移直接拒绝（而不是「猜」）。
2. 每一次迁移都写事件流水（from / to / ts），这份流水就是未来
   经验转移矩阵（马尔可夫链）与 ETA 预测模型的训练数据地基。
3. 停留时长预警同样是确定性规则：可解释、可关停、能讲给客户听。
"""
from __future__ import annotations

import time
from dataclasses import dataclass, field
from enum import Enum
from typing import Any


class Stage(str, Enum):
    INQUIRY = "inquiry"        # 询单
    QUOTED = "quoted"          # 已报价
    CONFIRMED = "confirmed"    # 订单确认
    SOURCING = "sourcing"      # 采购中
    INSPECTED = "inspected"    # 验货
    BOOKED = "booked"          # 已订舱
    CLEARING = "clearing"      # 报关中
    SHIPPED = "shipped"        # 已出运
    SETTLED = "settled"        # 已收汇（吸收态）


# 合法推进顺序
ORDER: list[Stage] = [
    Stage.INQUIRY, Stage.QUOTED, Stage.CONFIRMED, Stage.SOURCING,
    Stage.INSPECTED, Stage.BOOKED, Stage.CLEARING, Stage.SHIPPED, Stage.SETTLED,
]

STAGE_ZH: dict[Stage, str] = {
    Stage.INQUIRY: "询单", Stage.QUOTED: "已报价", Stage.CONFIRMED: "订单确认",
    Stage.SOURCING: "采购中", Stage.INSPECTED: "验货", Stage.BOOKED: "已订舱",
    Stage.CLEARING: "报关中", Stage.SHIPPED: "已出运", Stage.SETTLED: "已收汇",
}

# 确定性预警规则：进入某阶段后超过阈值天数仍未推进 → 预警
ALERT_RULES: dict[Stage, tuple[float, str, str]] = {
    # 阶段: (阈值秒数, 预警名, 优先级)
    Stage.CONFIRMED: (14 * 86400, "交期风险", "high"),
    Stage.SHIPPED:   (30 * 86400, "收汇逾期", "high"),
    Stage.BOOKED:    (10 * 86400, "舱位超期", "medium"),
}


class IllegalTransition(Exception):
    pass


@dataclass
class Order:
    order_id: str
    customer: str = ""
    amount_usd: float = 0.0
    stage: Stage = Stage.INQUIRY
    entered_at: float = field(default_factory=time.time)
    events: list[dict[str, Any]] = field(default_factory=list)

    def advance(self, to: Stage) -> dict[str, Any]:
        """推进到下一阶段，只允许顺序前进一步。"""
        cur_idx = ORDER.index(self.stage)
        to_idx = ORDER.index(to)
        if to_idx != cur_idx + 1:
            raise IllegalTransition(
                f"非法迁移：{self.stage.value}({STAGE_ZH[self.stage]}) -> "
                f"{to.value}({STAGE_ZH[to]})，只允许推进到 "
                f"{ORDER[cur_idx + 1].value if cur_idx + 1 < len(ORDER) else '终态'}"
            )
        now = time.time()
        evt = {
            "from": self.stage.value,
            "to": to.value,
            "from_zh": STAGE_ZH[self.stage],
            "to_zh": STAGE_ZH[to],
            "ts": now,
            "dwell_seconds": round(now - self.entered_at, 1),
        }
        self.events.append(evt)
        self.stage = to
        self.entered_at = now
        return evt

    def check_alerts(self, now: float | None = None) -> list[dict[str, str]]:
        """确定性预警：命中即返回，不做概率判断。"""
        now = now or time.time()
        rule = ALERT_RULES.get(self.stage)
        if not rule:
            return []
        threshold, name, prio = rule
        if now - self.entered_at > threshold:
            return [{
                "stage": self.stage.value,
                "alert": name,
                "priority": prio,
                "dwell_days": round((now - self.entered_at) / 86400, 1),
            }]
        return []

    def to_dict(self) -> dict[str, Any]:
        return {
            "order_id": self.order_id,
            "customer": self.customer,
            "amount_usd": self.amount_usd,
            "stage": self.stage.value,
            "stage_zh": STAGE_ZH[self.stage],
            "dwell_days": round((time.time() - self.entered_at) / 86400, 2),
            "events": self.events,
            "alerts": self.check_alerts(),
        }


def next_stage(stage: Stage) -> Stage | None:
    i = ORDER.index(stage)
    return ORDER[i + 1] if i + 1 < len(ORDER) else None


def transition_counts(orders: list[Order]) -> dict[tuple[str, str], int]:
    """统计所有订单的转移频数 —— 经验转移矩阵的分子。"""
    counts: dict[tuple[str, str], int] = {}
    for o in orders:
        for e in o.events:
            key = (e["from"], e["to"])
            counts[key] = counts.get(key, 0) + 1
    return counts


def empirical_transition_matrix(orders: list[Order]) -> dict[str, dict[str, float]]:
    """由事件流水估计一步转移概率 P(to | from)。

    这是「现在没用马尔可夫链，但架构为它准备好」的证据：
    数据攒够后可直接喂给 ETA / 流失 / LTV 模型。
    """
    counts = transition_counts(orders)
    row_totals: dict[str, int] = {}
    for (f, _t), c in counts.items():
        row_totals[f] = row_totals.get(f, 0) + c
    matrix: dict[str, dict[str, float]] = {}
    for (f, t), c in counts.items():
        matrix.setdefault(f, {})[t] = round(c / row_totals[f], 4)
    return matrix
