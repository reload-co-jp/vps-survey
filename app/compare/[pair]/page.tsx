import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import {
  AffiliateLink,
  AffiliatePixel,
  PrDisclosure,
} from "../../../components/affiliate-link"
import { Breadcrumbs } from "../../../components/breadcrumbs"
import { RelatedContent } from "../../../components/related-content"
import { ServiceIcon } from "../../../components/service-icon"
import {
  BulletList,
  JsonLd,
  Section,
  h1Style,
  h3Style,
  heroStyle,
  leadStyle,
  noteStyle,
  pageStackStyle,
  panelStyle,
  responsiveGrid,
  tableStyle,
  tableWrapStyle,
  tdStyle,
  textStyle,
  thStyle,
} from "../../../components/ui"
import {
  getAllPairs,
  getBillingLabel,
  getMaxMemory,
  getMinPlan,
  getPairBySlug,
  getPairsForService,
  getStrengths,
  getTierRows,
  type TierRow,
} from "../../../lib/compare"
import { getProviderContent } from "../../../lib/provider-content"
import { absoluteUrl, siteName } from "../../../lib/site"
import {
  formatMemoryLabel,
  formatPrice,
  formatPriceCheckedAt,
  formatStorageLabel,
  latestCheckedMonth,
  type VpsPlan,
  type VpsService,
} from "../../../lib/vps"

type Props = {
  params: Promise<{ pair: string }>
}

export const dynamicParams = false

export const generateStaticParams = () =>
  getAllPairs().map((pair) => ({ pair: pair.slug }))

const buildCopy = (left: VpsService, right: VpsService) => {
  const rows = getTierRows(left, right)
  const month = latestCheckedMonth([left.priceCheckedAt, right.priceCheckedAt])
  const title = `${left.name}と${right.name}を比較｜どっちがいい？料金・スペックをメモリ別に比較【${month}】`
  const tier2 = rows.find((row) => row.memory === 2 && row.left && row.right)
  const priceSummary = tier2
    ? `メモリ2GBは${left.name}が月${formatPrice(left, tier2.left!.price)}、${right.name}が月${formatPrice(right, tier2.right!.price)}。`
    : `最安プランは${left.name}が月${formatPrice(left, getMinPlan(left).price)}、${right.name}が月${formatPrice(right, getMinPlan(right).price)}。`
  const description = `${left.name}と${right.name}の違いを料金・CPU・ストレージで比較。${priceSummary}メモリ1GB〜16GBの同じ容量どうしの料金表と、どっちを選ぶべきかの目安を公式サイトの料金をもとにまとめています。`
  return { rows, title, description }
}

export const generateMetadata = async ({
  params,
}: Props): Promise<Metadata> => {
  const { pair: slug } = await params
  const pair = getPairBySlug(slug)
  if (!pair) return { title: "比較ページが見つかりません" }
  const { title, description } = buildCopy(pair.left, pair.right)
  const path = `/compare/${pair.slug}/`
  return {
    title,
    description,
    keywords: [
      `${pair.left.name} ${pair.right.name} 比較`,
      `${pair.left.name} ${pair.right.name} どっち`,
      `${pair.right.name} ${pair.left.name} 比較`,
      `${pair.left.name} ${pair.right.name} 違い`,
      "VPS 比較",
    ],
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      type: "article",
      url: path,
      images: [
        { url: "/opengraph-image", width: 1200, height: 630, alt: title },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["/twitter-image"],
    },
  }
}

const PlanCell = ({
  service,
  plan,
  cheaper,
  suspended,
}: {
  service: VpsService
  plan?: VpsPlan
  cheaper: boolean
  suspended: boolean
}) =>
  plan ? (
    <td
      style={{
        ...tdStyle,
        background: cheaper ? "#fff7ed" : undefined,
        whiteSpace: "normal",
      }}
    >
      <strong style={{ color: "#c2410c", fontSize: "1.05rem" }}>
        月{formatPrice(service, plan.price)}
      </strong>
      {cheaper ? (
        <span
          style={{
            color: "#c2410c",
            display: "block",
            fontSize: "0.75rem",
            fontWeight: 700,
          }}
        >
          安い
        </span>
      ) : null}
      <span style={{ ...noteStyle, display: "block" }}>
        {plan.cpu} vCPU / {formatStorageLabel(plan.storage)}
      </span>
    </td>
  ) : (
    <td style={{ ...tdStyle, color: "#94a3b8", whiteSpace: "normal" }}>
      {suspended ? "新規受付停止中" : "該当プランなし"}
    </td>
  )

const SummaryRow = ({
  label,
  left,
  right,
}: {
  label: string
  left: string
  right: string
}) => (
  <tr>
    <th scope="row" style={{ ...tdStyle, fontWeight: 600 }}>
      {label}
    </th>
    <td style={{ ...tdStyle, whiteSpace: "normal" }}>{left}</td>
    <td style={{ ...tdStyle, whiteSpace: "normal" }}>{right}</td>
  </tr>
)

const ServiceHeader = ({ service }: { service: VpsService }) => (
  <span
    style={{
      alignItems: "center",
      display: "inline-flex",
      gap: "0.4rem",
    }}
  >
    <ServiceIcon service={service} size={24} />
    <Link
      href={`/vps/${service.id}/`}
      style={{ color: "#1a202c", textDecoration: "none" }}
    >
      {service.name}
    </Link>
  </span>
)

const ComparePairPage = async ({ params }: Props) => {
  const { pair: slug } = await params
  const pair = getPairBySlug(slug)
  if (!pair) notFound()

  const { left, right } = pair
  const { rows, title, description } = buildCopy(left, right)
  const path = `/compare/${pair.slug}/`
  const services = [left, right]
  const strengths = services.map((service) => ({
    service,
    items: getStrengths(service, service.id === left.id ? right : left, rows),
  }))
  const cheaperCount = (service: VpsService) =>
    rows.filter((row: TierRow) => row.cheaper === service.id).length
  const comparedTiers = rows.filter((row) => row.left && row.right)

  const faqs = [
    {
      question: `${left.name}と${right.name}はどっちが安いですか？`,
      answer: comparedTiers.length
        ? `同じメモリ容量で比べると、${comparedTiers
            .map(
              (row) =>
                `${formatMemoryLabel(row.memory)}は${row.cheaper ? services.find((service) => service.id === row.cheaper)!.name : "同額"}${row.cheaper ? "が安い" : ""}`
            )
            .join("、")}です（当サイトの料金確認日時点）。`
        : `両社に同じメモリ容量のプランがないため、最安プランで比べると${left.name}が月${formatPrice(left, getMinPlan(left).price)}、${right.name}が月${formatPrice(right, getMinPlan(right).price)}です。`,
    },
    {
      question: `${left.name}と${right.name}の違いは何ですか？`,
      answer: `料金体系は${
        getBillingLabel(left) === getBillingLabel(right)
          ? `どちらも${getBillingLabel(left)}`
          : `${left.name}が${getBillingLabel(left)}、${right.name}が${getBillingLabel(right)}`
      }です。新規申し込みできる最大メモリは${left.name}が${formatMemoryLabel(getMaxMemory(left))}、${right.name}が${formatMemoryLabel(getMaxMemory(right))}です${services
        .filter((service) =>
          service.plans.some((plan) => plan.newSignupSuspended)
        )
        .map(
          (service) =>
            `（${service.name}は${service.plans
              .filter((plan) => plan.newSignupSuspended)
              .map((plan) => plan.name)
              .join("・")}プランの新規受付を停止中）`
        )
        .join(
          ""
        )}。同じメモリ容量でもCPUコア数やストレージ容量が異なるため、メモリ別の比較表で確認してください。`,
    },
    {
      question: `${left.name}と${right.name}はどっちがおすすめですか？`,
      answer: `使いたいメモリ容量で安い方を選ぶのが基本です。${strengths
        .map(
          ({ service, items }) =>
            `${service.name}は${items[0].replace(/（.*）$/, "")}に向いています`
        )
        .join("。")}。`,
    },
  ]

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: title,
      description,
      inLanguage: "ja",
      datePublished: "2026-12-07T00:00:00+09:00",
      dateModified: `${[left.priceCheckedAt, right.priceCheckedAt].sort().at(-1)}T00:00:00+09:00`,
      author: {
        "@type": "Organization",
        name: siteName,
        url: absoluteUrl("/"),
      },
      publisher: {
        "@type": "Organization",
        name: siteName,
        url: absoluteUrl("/"),
      },
      mainEntityOfPage: absoluteUrl(path),
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faqs.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: { "@type": "Answer", text: faq.answer },
      })),
    },
  ]

  const otherPairs = [
    ...getPairsForService(left.id),
    ...getPairsForService(right.id),
  ].filter(
    (item, index, list) =>
      item.slug !== pair.slug &&
      list.findIndex((other) => other.slug === item.slug) === index
  )

  return (
    <div style={pageStackStyle}>
      {jsonLd.map((data, index) => (
        <JsonLd data={data} key={index} />
      ))}
      <section style={heroStyle}>
        <Breadcrumbs
          items={[
            { name: "VPS 1対1比較", path: "/compare/" },
            { name: `${left.name} vs ${right.name}`, path },
          ]}
        />
        <h1 style={h1Style}>
          {left.name}と{right.name}を比較｜どっちがいい？
        </h1>
        <p style={leadStyle}>
          {left.name}と{right.name}
          を、公式サイトに掲載されている料金とスペックで比較しました。同じメモリ容量のプランどうしで並べているので、使いたい構成でどちらが安いかがすぐに分かります。
        </p>
        <PrDisclosure />
      </section>

      <Section id="summary" title="比較のまとめ">
        <div style={tableWrapStyle}>
          <table style={tableStyle}>
            <thead>
              <tr>
                <th scope="col" style={thStyle}>
                  項目
                </th>
                {services.map((service) => (
                  <th key={service.id} scope="col" style={thStyle}>
                    <ServiceHeader service={service} />
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              <SummaryRow
                label="最安料金（月額）"
                left={`${formatPrice(left, getMinPlan(left).price)}〜`}
                right={`${formatPrice(right, getMinPlan(right).price)}〜`}
              />
              <SummaryRow
                label="同じメモリで安かった数"
                left={`${cheaperCount(left)} / ${comparedTiers.length}`}
                right={`${cheaperCount(right)} / ${comparedTiers.length}`}
              />
              <SummaryRow
                label="最大メモリ（新規申し込み可）"
                left={formatMemoryLabel(getMaxMemory(left))}
                right={formatMemoryLabel(getMaxMemory(right))}
              />
              <SummaryRow
                label="課金方式"
                left={getBillingLabel(left)}
                right={getBillingLabel(right)}
              />
              <SummaryRow
                label="運営会社"
                left={getProviderContent(left.id)?.operator ?? "-"}
                right={getProviderContent(right.id)?.operator ?? "-"}
              />
              <SummaryRow
                label="料金確認日"
                left={formatPriceCheckedAt(left)}
                right={formatPriceCheckedAt(right)}
              />
            </tbody>
          </table>
        </div>
        <div style={{ ...responsiveGrid("220px"), gap: "0.75rem" }}>
          {services.map((service) => (
            <AffiliateLink
              key={service.id}
              placement="versus"
              planName={getMinPlan(service).name}
              service={service}
              variant="secondary"
            >
              {service.name}の公式サイト
            </AffiliateLink>
          ))}
        </div>
      </Section>

      <Section id="tiers" title="メモリ別の料金比較">
        <p style={textStyle}>
          同じメモリ容量のプランで、新規申し込みできる最安のものを並べました。安い方をオレンジで表示しています。
        </p>
        <div style={tableWrapStyle}>
          <table style={tableStyle}>
            <thead>
              <tr>
                <th scope="col" style={thStyle}>
                  メモリ
                </th>
                {services.map((service) => (
                  <th key={service.id} scope="col" style={thStyle}>
                    <ServiceHeader service={service} />
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row.memory}>
                  <th scope="row" style={{ ...tdStyle, fontWeight: 700 }}>
                    {formatMemoryLabel(row.memory)}
                  </th>
                  <PlanCell
                    cheaper={row.cheaper === left.id}
                    plan={row.left}
                    service={left}
                    suspended={left.plans.some(
                      (plan) =>
                        plan.newSignupSuspended && plan.memory === row.memory
                    )}
                  />
                  <PlanCell
                    cheaper={row.cheaper === right.id}
                    plan={row.right}
                    service={right}
                    suspended={right.plans.some(
                      (plan) =>
                        plan.newSignupSuspended && plan.memory === row.memory
                    )}
                  />
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p style={noteStyle}>
          料金は1カ月契約（日額・時間課金は月額上限）の税込額です。長期契約割引やキャンペーンは含みません。最新の料金は各公式サイトで確認してください。
        </p>
      </Section>

      <Section id="which" title="どっちを選ぶべき？">
        <div style={responsiveGrid("260px")}>
          {strengths.map(({ service, items }) => (
            <article
              key={service.id}
              style={{ ...panelStyle, alignContent: "start", gap: "0.7rem" }}
            >
              <h3 style={h3Style}>{service.name}がおすすめの人</h3>
              <BulletList items={items} marker="check" />
              <AffiliateLink
                placement="versus"
                planName={getMinPlan(service).name}
                service={service}
                variant="compact"
              >
                {service.name}の料金を公式で見る
              </AffiliateLink>
            </article>
          ))}
        </div>
      </Section>

      <Section id="pros-cons" title="メリット・デメリット">
        <div style={responsiveGrid("260px")}>
          {services.map((service) => (
            <div
              key={service.id}
              style={{ alignContent: "start", display: "grid", gap: "0.5rem" }}
            >
              <h3 style={h3Style}>{service.name}</h3>
              <BulletList items={service.pros} marker="check" />
              <BulletList items={service.cons} marker="cross" />
              <Link
                href={`/vps/${service.id}/`}
                style={{ color: "#2563eb", fontSize: "0.9rem" }}
              >
                {service.name}の料金・評判を詳しく見る →
              </Link>
            </div>
          ))}
        </div>
      </Section>

      <Section id="faq" title="よくある質問">
        {faqs.map((faq) => (
          <div key={faq.question} style={{ display: "grid", gap: "0.3rem" }}>
            <h3 style={h3Style}>{faq.question}</h3>
            <p style={textStyle}>{faq.answer}</p>
          </div>
        ))}
      </Section>

      <RelatedContent
        links={otherPairs.map((item) => ({
          href: `/compare/${item.slug}/`,
          title: `${item.left.name} vs ${item.right.name}`,
        }))}
        title="ほかの1対1比較"
      />
      {services.map((service) => (
        <AffiliatePixel key={service.id} service={service} />
      ))}
    </div>
  )
}

export default ComparePairPage
