import historyData from "../data/price-history.json"
import type { CurrencyType } from "./vps"

// 料金履歴（data/price-history.json）。scripts/snapshot-prices.mjs が data/vps.json から追記する。
// 記録単位は「サービス × 料金確認日」。比較は同じ通貨・同じプランIDどうしでのみ行う。

export type PriceObservationPlan = {
  id: string
  name: string
  memory: number
  cpu: number
  price: number
}

export type PriceObservation = {
  serviceId: string
  checkedAt: string
  currency: CurrencyType
  plans: PriceObservationPlan[]
}

export type PlanPriceChange = {
  planId: string
  planName: string
  memory: number
  before: number
  after: number
  beforeDate: string
  afterDate: string
  currency: CurrencyType
}

const observations = [...(historyData.observations as PriceObservation[])].sort(
  (left, right) => left.checkedAt.localeCompare(right.checkedAt)
)

export const getObservations = (serviceId: string) =>
  observations.filter((item) => item.serviceId === serviceId)

export const getAllCheckDates = () =>
  [...new Set(observations.map((item) => item.checkedAt))].sort()

/** 連続する2回の確認のあいだで料金が変わったプラン（同じ通貨のときだけ比較） */
export const getPriceChanges = (serviceId: string): PlanPriceChange[] => {
  const items = getObservations(serviceId)
  return items.slice(1).flatMap((after, index) => {
    const before = items[index]
    if (before.currency !== after.currency) return []
    return after.plans.flatMap((plan) => {
      const previous = before.plans.find((item) => item.id === plan.id)
      if (!previous || previous.price === plan.price) return []
      return [
        {
          planId: plan.id,
          planName: plan.name,
          memory: plan.memory,
          before: previous.price,
          after: plan.price,
          beforeDate: before.checkedAt,
          afterDate: after.checkedAt,
          currency: after.currency,
        },
      ]
    })
  })
}

/** 確認のあいだに通貨表記が変わったか（例：円換算表示 → 米ドル表示） */
export const getCurrencyChanges = (serviceId: string) => {
  const items = getObservations(serviceId)
  return items.slice(1).flatMap((after, index) => {
    const before = items[index]
    return before.currency === after.currency
      ? []
      : [{ date: after.checkedAt, from: before.currency, to: after.currency }]
  })
}

/** 前回の確認以降に追加・削除されたプラン */
export const getPlanLineupChanges = (serviceId: string) => {
  const items = getObservations(serviceId)
  return items.slice(1).flatMap((after, index) => {
    const before = items[index]
    const beforeIds = new Set(before.plans.map((plan) => plan.id))
    const afterIds = new Set(after.plans.map((plan) => plan.id))
    const added = after.plans.filter((plan) => !beforeIds.has(plan.id))
    const removed = before.plans.filter((plan) => !afterIds.has(plan.id))
    return added.length || removed.length
      ? [{ date: after.checkedAt, added, removed }]
      : []
  })
}

export const formatDateJa = (date: string) => {
  const [year, month, day] = date.split("-").map(Number)
  return `${year}年${month}月${day}日`
}
