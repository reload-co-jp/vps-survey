import { getProviderContent } from "./provider-content"
import {
  billingLabels,
  formatMemoryLabel,
  formatPrice,
  getAllServices,
  hasAffiliate,
  type VpsPlan,
  type VpsService,
} from "./vps"

// 1対1の比較ページ（/compare/[pair]/）。提携先（アフィリエイトリンクあり）の国内VPSどうしの全組み合わせを作る。
// 文言はすべて data/vps.json の数値から機械的に組み立て、主観的な優劣は書かない。

export const comparisonTiers = [1, 2, 4, 8, 16] as const

/** 比較対象のサービス（人気順）。並び順がそのまま URL の左右になる */
export const getComparableServices = () =>
  getAllServices()
    .filter((service) => hasAffiliate(service) && service.region === "JP")
    .sort((left, right) => right.popularity - left.popularity)

export const pairSlug = (left: VpsService, right: VpsService) =>
  `${left.id}-vs-${right.id}`

export const getAllPairs = () => {
  const services = getComparableServices()
  return services.flatMap((left, index) =>
    services.slice(index + 1).map((right) => ({
      slug: pairSlug(left, right),
      left,
      right,
    }))
  )
}

export const getPairBySlug = (slug: string) =>
  getAllPairs().find((pair) => pair.slug === slug)

/** あるサービスを含む比較ページ */
export const getPairsForService = (serviceId: string) =>
  getAllPairs().filter(
    (pair) => pair.left.id === serviceId || pair.right.id === serviceId
  )

const availablePlans = (service: VpsService) =>
  service.plans.filter((plan) => !plan.newSignupSuspended)

/** メモリ容量ちょうどで最安の、新規申し込みできるプラン */
export const getTierPlan = (service: VpsService, memory: number) =>
  availablePlans(service)
    .filter((plan) => plan.memory === memory)
    .sort((left, right) => left.price - right.price)[0]

export const getMinPlan = (service: VpsService) =>
  [...availablePlans(service)].sort(
    (left, right) => left.price - right.price
  )[0]

export const getMaxMemory = (service: VpsService) =>
  Math.max(...availablePlans(service).map((plan) => plan.memory))

export const getBillingLabel = (service: VpsService) =>
  getProviderContent(service.id)?.billingLabel ??
  [...new Set(service.plans.map((plan) => billingLabels[plan.billing]))].join(
    "・"
  )

export type TierRow = {
  memory: number
  left?: VpsPlan
  right?: VpsPlan
  /** 安い方のサービスID。同額・片方のみは undefined */
  cheaper?: string
}

export const getTierRows = (left: VpsService, right: VpsService): TierRow[] =>
  comparisonTiers
    .map((memory) => {
      const leftPlan = getTierPlan(left, memory)
      const rightPlan = getTierPlan(right, memory)
      const cheaper =
        leftPlan && rightPlan && leftPlan.price !== rightPlan.price
          ? leftPlan.price < rightPlan.price
            ? left.id
            : right.id
          : undefined
      return { memory, left: leftPlan, right: rightPlan, cheaper }
    })
    .filter((row) => row.left || row.right)

/** 「こんな人には A」の根拠になる、データから導ける強み */
export const getStrengths = (
  service: VpsService,
  other: VpsService,
  rows: TierRow[]
) => {
  const strengths: string[] = []
  const min = getMinPlan(service)
  const otherMin = getMinPlan(other)
  if (min.price < otherMin.price) {
    strengths.push(
      `とにかく安く始めたい人（最安は月${formatPrice(service, min.price)}の${formatMemoryLabel(min.memory)}プラン。${other.name}の最安は月${formatPrice(other, otherMin.price)}）`
    )
  }
  const cheaperTiers = rows
    .filter((row) => row.cheaper === service.id)
    .map((row) => formatMemoryLabel(row.memory))
  if (cheaperTiers.length) {
    strengths.push(
      `メモリ${cheaperTiers.join("・")}のプランを安く使いたい人（同じメモリ容量で${other.name}より安い）`
    )
  }
  const largerStorage = rows
    .filter((row) => {
      const own = getTierPlan(service, row.memory)
      const theirs = getTierPlan(other, row.memory)
      return own && theirs && (own.storage ?? 0) > (theirs.storage ?? 0)
    })
    .map((row) => formatMemoryLabel(row.memory))
  if (largerStorage.length) {
    strengths.push(
      `ストレージ容量を重視する人（メモリ${largerStorage.join("・")}で${other.name}よりストレージが大きい）`
    )
  }
  const maxMemory = getMaxMemory(service)
  if (maxMemory > getMaxMemory(other)) {
    strengths.push(
      `将来大きな構成に移る可能性がある人（新規申し込みできる最大メモリ${formatMemoryLabel(maxMemory)}）`
    )
  }
  const billing = getProviderContent(service.id)?.billingLabel
  if (billing && billing !== getProviderContent(other.id)?.billingLabel) {
    strengths.push(`短期間・検証用途で使いたい人（${billing}）`)
  }
  if (!strengths.length) {
    strengths.push(
      ...service.recommendedFor.slice(0, 2).map((item) => `${item}が目的の人`)
    )
  }
  return strengths
}
