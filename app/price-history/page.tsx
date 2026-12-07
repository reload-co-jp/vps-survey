import type { Metadata } from "next"
import Link from "next/link"
import { Breadcrumbs } from "../../components/breadcrumbs"
import { RelatedContent } from "../../components/related-content"
import { ServiceIcon } from "../../components/service-icon"
import {
  JsonLd,
  Metric,
  Section,
  h1Style,
  heroStyle,
  leadStyle,
  linkStyle,
  noteStyle,
  pageStackStyle,
  responsiveGrid,
  stickyCellStyle,
  tableStyle,
  tableWrapStyle,
  tdStyle,
  textStyle,
  thStyle,
} from "../../components/ui"
import {
  formatDateJa,
  getAllCheckDates,
  getCurrencyChanges,
  getObservations,
  getPlanLineupChanges,
  getPriceChanges,
  type PlanPriceChange,
} from "../../lib/price-history"
import { absoluteUrl, siteName } from "../../lib/site"
import { formatMemoryLabel, getAllServices } from "../../lib/vps"
import type { CurrencyType } from "../../lib/vps"

const path = "/price-history/"
const services = getAllServices()
const checkDates = getAllCheckDates()
const latestDate = checkDates.at(-1)!
const firstDate = checkDates[0]
const [latestYear, latestMonth] = latestDate.split("-").map(Number)

const allChanges = services.flatMap((service) =>
  getPriceChanges(service.id).map((change) => ({ service, change }))
)
const increases = allChanges.filter(
  ({ change }) => change.after > change.before
)
const decreases = allChanges.filter(
  ({ change }) => change.after < change.before
)
const checkedLatest = services.filter(
  (service) => service.priceCheckedAt === latestDate
)

const title = `VPS料金推移・値上げ履歴【${latestYear}年${latestMonth}月確認】国内・海外${services.length}社の価格改定一覧`
const description = `国内・海外VPS${services.length}社の料金を定期的に公式サイトで確認し、プランごとの料金推移と値上げ・値下げの履歴をまとめています。最新の確認日は${formatDateJa(latestDate)}。ConoHa VPS、XServer VPS、シンVPS、さくらのVPS、KAGOYA、WebARENA Indigoなどの価格改定を一覧で確認できます。`

export const metadata: Metadata = {
  title,
  description,
  keywords: [
    "VPS 料金推移",
    "VPS 値上げ",
    "VPS 価格改定",
    "XServer VPS 値上げ",
    "ConoHa VPS 値上げ",
    "シンVPS 値上げ",
    "VPS 料金 変更",
  ],
  alternates: { canonical: path },
  openGraph: {
    title,
    description,
    type: "article",
    url: path,
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: title }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/twitter-image"],
  },
}

const formatAmount = (currency: CurrencyType, price: number) =>
  currency === "USD"
    ? `$${price.toLocaleString("en-US")}`
    : `¥${price.toLocaleString("ja-JP")}`

const changeRate = ({ before, after }: PlanPriceChange) =>
  Math.round(((after - before) / before) * 1000) / 10

const ChangeBadge = ({ change }: { change: PlanPriceChange }) => {
  const rate = changeRate(change)
  const up = rate > 0
  return (
    <span
      style={{
        color: up ? "#b91c1c" : "#15803d",
        fontSize: "0.8rem",
        fontWeight: 700,
        whiteSpace: "nowrap",
      }}
    >
      {up ? "▲" : "▼"} {up ? "+" : ""}
      {rate}%
    </span>
  )
}

const PriceHistoryPage = () => {
  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: title,
    description,
    inLanguage: "ja",
    datePublished: "2026-12-07T00:00:00+09:00",
    dateModified: `${latestDate}T00:00:00+09:00`,
    author: { "@type": "Organization", name: siteName, url: absoluteUrl("/") },
    publisher: {
      "@type": "Organization",
      name: siteName,
      url: absoluteUrl("/"),
    },
    mainEntityOfPage: absoluteUrl(path),
  }

  return (
    <div style={pageStackStyle}>
      <JsonLd data={articleJsonLd} />
      <section style={heroStyle}>
        <Breadcrumbs items={[{ name: "VPS料金推移・値上げ履歴", path }]} />
        <h1 style={h1Style}>VPS料金推移・値上げ履歴</h1>
        <div style={leadStyle}>
          <p>
            当サイトで掲載している{services.length}
            社のVPS料金を公式サイトで定期的に確認し、確認日ごとの料金を記録しています。前回の確認から料金が変わったプランは、値上げ・値下げの幅とあわせて表示します。
          </p>
        </div>
        <div style={{ ...responsiveGrid("150px"), gap: "0.75rem" }}>
          <Metric label="最新の確認日" value={formatDateJa(latestDate)} />
          <Metric
            label="最新日に確認"
            value={`${checkedLatest.length}/${services.length}社`}
          />
          <Metric label="値上げ" value={`${increases.length}プラン`} />
          <Metric label="値下げ" value={`${decreases.length}プラン`} />
        </div>
        <p style={noteStyle}>
          記録開始：{formatDateJa(firstDate)}
          ・料金は1カ月契約（日額・時間課金は月額上限）の税込額。海外サービスは公式の米ドル表記のまま比較しています。
        </p>
      </section>

      <Section id="changes" title="料金改定の履歴">
        {allChanges.length ? (
          <div style={tableWrapStyle}>
            <table style={tableStyle}>
              <thead>
                <tr>
                  <th scope="col" style={thStyle}>
                    サービス
                  </th>
                  <th scope="col" style={thStyle}>
                    プラン
                  </th>
                  <th scope="col" style={thStyle}>
                    改定前
                  </th>
                  <th scope="col" style={thStyle}>
                    改定後
                  </th>
                  <th scope="col" style={thStyle}>
                    変化
                  </th>
                </tr>
              </thead>
              <tbody>
                {allChanges.map(({ service, change }) => (
                  <tr
                    key={`${service.id}-${change.planId}-${change.afterDate}`}
                  >
                    <th scope="row" style={tdStyle}>
                      <Link
                        href={`/vps/${service.id}/`}
                        style={{ color: "#2563eb", textDecoration: "none" }}
                      >
                        {service.name}
                      </Link>
                    </th>
                    <td style={tdStyle}>{change.planName}</td>
                    <td style={tdStyle}>
                      {formatAmount(change.currency, change.before)}
                      <span style={{ ...noteStyle, display: "block" }}>
                        {formatDateJa(change.beforeDate)}
                      </span>
                    </td>
                    <td style={tdStyle}>
                      {formatAmount(change.currency, change.after)}
                      <span style={{ ...noteStyle, display: "block" }}>
                        {formatDateJa(change.afterDate)}
                      </span>
                    </td>
                    <td style={tdStyle}>
                      <ChangeBadge change={change} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p style={textStyle}>
            記録開始（{formatDateJa(firstDate)}
            ）以降、同じプランで料金が変わった例はまだありません。最新の確認日（
            {formatDateJa(latestDate)}）に確認した{checkedLatest.length}
            社は、いずれも前回確認時と同じ料金でした。
          </p>
        )}
        <p style={noteStyle}>
          キャンペーンによる一時的な割引は含みません。契約期間による割引の有無や表示方法の変更は、料金改定として扱わずサービスごとの注記に記載します。
        </p>
      </Section>

      <Section id="services" title="サービス別の料金推移">
        <p style={textStyle}>
          確認日ごとの月額料金です。前回の確認から変わった料金には変化率を表示しています。
        </p>
      </Section>

      {services.map((service) => {
        const items = getObservations(service.id)
        if (!items.length) return null
        const changes = getPriceChanges(service.id)
        const currencyChanges = getCurrencyChanges(service.id)
        const lineupChanges = getPlanLineupChanges(service.id)
        const latest = items.at(-1)!
        const suspended = service.plans.filter(
          (plan) => plan.newSignupSuspended
        )

        return (
          <Section
            id={`history-${service.id}`}
            key={service.id}
            title={`${service.name}の料金推移`}
          >
            <div
              style={{ alignItems: "center", display: "flex", gap: "0.6rem" }}
            >
              <ServiceIcon service={service} size={32} />
              <p style={textStyle}>
                {items.length === 1
                  ? `${formatDateJa(items[0].checkedAt)}から記録を開始しました。次回の確認以降、料金の推移を表示します。`
                  : changes.length
                    ? `記録期間中に${changes.length}プランの料金が変わりました。`
                    : `記録期間中の料金変更はありません（${items.length}回確認）。`}
              </p>
            </div>
            <div style={tableWrapStyle}>
              <table style={tableStyle}>
                <thead>
                  <tr>
                    <th
                      scope="col"
                      style={{
                        ...thStyle,
                        ...stickyCellStyle,
                        background: "#f7fafc",
                      }}
                    >
                      プラン
                    </th>
                    {items.map((item) => (
                      <th key={item.checkedAt} scope="col" style={thStyle}>
                        {formatDateJa(item.checkedAt)}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {latest.plans.map((plan) => (
                    <tr key={plan.id}>
                      <th
                        scope="row"
                        style={{ ...tdStyle, ...stickyCellStyle }}
                      >
                        {plan.name}
                        <span style={{ ...noteStyle, display: "block" }}>
                          {plan.cpu} vCPU / {formatMemoryLabel(plan.memory)}
                        </span>
                      </th>
                      {items.map((item) => {
                        const entry = item.plans.find(
                          (candidate) => candidate.id === plan.id
                        )
                        const change = changes.find(
                          (candidate) =>
                            candidate.planId === plan.id &&
                            candidate.afterDate === item.checkedAt
                        )
                        return (
                          <td key={item.checkedAt} style={tdStyle}>
                            {entry ? (
                              <>
                                {formatAmount(item.currency, entry.price)}
                                {change ? (
                                  <span style={{ display: "block" }}>
                                    <ChangeBadge change={change} />
                                  </span>
                                ) : null}
                              </>
                            ) : (
                              <span style={noteStyle}>掲載なし</span>
                            )}
                          </td>
                        )
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {currencyChanges.map((item) => (
              <p key={`currency-${item.date}`} style={noteStyle}>
                {formatDateJa(item.date)}
                ：公式サイトの表記に合わせ、料金を
                {item.from === "JPY" ? "円換算" : "米ドル"}から
                {item.to === "USD" ? "米ドル" : "円"}
                表記に変更しました（料金改定ではありません）。
              </p>
            ))}
            {lineupChanges.map((item) => (
              <p key={`lineup-${item.date}`} style={noteStyle}>
                {formatDateJa(item.date)}：
                {item.added.length
                  ? `${item.added.map((plan) => plan.name).join("・")}プランを掲載に追加`
                  : ""}
                {item.added.length && item.removed.length ? "、" : ""}
                {item.removed.length
                  ? `${item.removed.map((plan) => plan.name).join("・")}プランを掲載から削除`
                  : ""}
                しました。
              </p>
            ))}
            {suspended.length ? (
              <p style={noteStyle}>
                {suspended.map((plan) => plan.name).join("・")}
                プランは新規申し込みを停止中です（{formatDateJa(latestDate)}
                確認）。
              </p>
            ) : null}
            <p style={textStyle}>
              <Link href={`/vps/${service.id}/`} style={linkStyle}>
                {service.name}の最新料金・プラン詳細を見る →
              </Link>
            </p>
          </Section>
        )
      })}

      <Section id="method" title="料金の確認方法">
        <p style={textStyle}>
          各社の公式サイトの料金ページを当サイトが確認し、確認日ごとの料金を記録しています。料金は1カ月契約（日額課金・時間課金のサービスは月額上限）の税込額で、長期契約割引やキャンペーン価格は含みません。公式サイトがボット対策などで確認できなかったサービスは、前回の確認日の料金のまま表示しています。最終的な料金は必ず各公式サイトで確認してください。
        </p>
      </Section>

      <RelatedContent
        links={[
          {
            href: "/",
            title: "VPS比較",
            description: "最新の料金で全サービスを比較",
          },
          {
            href: "/lp/cheap-vps/",
            title: "格安VPS比較",
            description: "国内の安いVPSを最安プラン順に",
          },
          {
            href: "/lp/domestic-vps/",
            title: "国内VPS比較",
            description: "日本リージョンのVPSを料金順に",
          },
        ]}
      />
    </div>
  )
}

export default PriceHistoryPage
