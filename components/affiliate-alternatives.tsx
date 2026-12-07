import Link from "next/link"
import { AffiliateLink } from "./affiliate-link"
import { ServiceIcon } from "./service-icon"
import {
  Section,
  h3Style,
  noteStyle,
  panelStyle,
  responsiveGrid,
  textStyle,
} from "./ui"
import {
  formatMemoryLabel,
  formatPrice,
  formatStorageLabel,
  getAllServices,
  getCheapestPlanWithMemory,
  hasAffiliate,
  type VpsPlan,
  type VpsService,
} from "../lib/vps"

type Props = {
  /** 比較の基準になるメモリ量（GB）。この容量以上で最安のプランを並べる */
  memory: number
  /** 一覧から除外するサービス（表示中のページのサービスなど） */
  excludeId?: string
  title: string
  description: string
  limit?: number
}

/** 指定メモリ以上で選べる、提携先（公式サイトへの申し込みリンクあり）の国内VPSを安い順に返す */
export const getAffiliateAlternatives = (
  memory: number,
  excludeId?: string,
  limit = 3
) =>
  getAllServices()
    .filter(
      (service) =>
        hasAffiliate(service) &&
        service.region === "JP" &&
        service.id !== excludeId
    )
    .flatMap((service) => {
      const plan = getCheapestPlanWithMemory(service, memory)
      return plan ? [{ service, plan }] : []
    })
    .sort((left, right) => left.plan.price - right.plan.price)
    .slice(0, limit)

const AlternativeCard = ({
  service,
  plan,
}: {
  service: VpsService
  plan: VpsPlan
}) => (
  <article
    style={{
      ...panelStyle,
      alignContent: "start",
      display: "grid",
      gap: "0.6rem",
    }}
  >
    <div style={{ alignItems: "center", display: "flex", gap: "0.5rem" }}>
      <ServiceIcon service={service} size={32} />
      <h3 style={h3Style}>
        <Link
          href={`/vps/${service.id}/`}
          style={{ color: "#1a202c", textDecoration: "none" }}
        >
          {service.name}
        </Link>
      </h3>
    </div>
    <p style={{ color: "#c2410c", fontSize: "1.25rem", fontWeight: 700 }}>
      月{formatPrice(service, plan.price)}〜
    </p>
    <p style={noteStyle}>
      {plan.name}プラン：{plan.cpu} vCPU / メモリ
      {formatMemoryLabel(plan.memory)} / ストレージ
      {formatStorageLabel(plan.storage)}
    </p>
    <p style={{ ...textStyle, fontSize: "0.9rem" }}>{service.summary}</p>
    <AffiliateLink
      placement="alternatives"
      planName={plan.name}
      service={service}
      variant="compact"
    >
      {service.name}の公式サイトを見る
    </AffiliateLink>
  </article>
)

/**
 * 「あわせて比較したい国内VPS」の候補カード。
 * 選定基準は「指定メモリ以上の最安プランが安い順」のみで、編集部の主観による順位付けはしない。
 */
export const AffiliateAlternatives = ({
  memory,
  excludeId,
  title,
  description,
  limit = 3,
}: Props) => {
  const items = getAffiliateAlternatives(memory, excludeId, limit)
  if (!items.length) return null

  return (
    <Section id="alternatives" title={title}>
      <p style={textStyle}>{description}</p>
      <div style={responsiveGrid("240px")}>
        {items.map(({ service, plan }) => (
          <AlternativeCard key={service.id} plan={plan} service={service} />
        ))}
      </div>
      <p style={noteStyle}>
        PR：上記のリンクは広告（アフィリエイトリンク）を含みます。並び順はメモリ
        {formatMemoryLabel(memory)}
        以上で選べる最安プランの月額料金順で、報酬の有無や金額では決めていません。
      </p>
    </Section>
  )
}
