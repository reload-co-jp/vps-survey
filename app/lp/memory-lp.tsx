import type { Metadata } from "next"
import { FilteredVpsPage } from "../../components/filtered-vps-page"
import type { RelatedLink } from "../../components/related-content"
import { BulletList, Section, textStyle } from "../../components/ui"
import { formatPrice, getAllServices, latestCheckedMonth } from "../../lib/vps"
import { buildLpMetadata } from "./seo"

type MemoryLpConfig = {
  memory: number
  /** このメモリ量でできること（検索意図「何に使える？」への回答） */
  usage: string[]
  /** 1つ上 / 下のメモリ量を検討すべき条件 */
  sizingNote: string
  related: RelatedLink[]
}

export const memoryLpPath = (memory: number) => `/lp/memory-${memory}gb/`

/** 指定メモリちょうどのプランを各社1つずつ、円建て→ドル建ての順に安い順で並べる */
export const getMemoryRows = (memory: number) =>
  getAllServices()
    .flatMap((service) => {
      const plan = service.plans
        .filter((item) => !item.newSignupSuspended && item.memory === memory)
        .sort((left, right) => left.price - right.price)[0]
      return plan ? [{ service, plan }] : []
    })
    .sort((left, right) =>
      left.service.currency === right.service.currency
        ? left.plan.price - right.plan.price
        : left.service.currency === "JPY"
          ? -1
          : 1
    )

export const buildMemoryLpMetadata = (memory: number): Metadata => {
  const rows = getMemoryRows(memory)
  const cheapest = rows[0]
  const minPrice = formatPrice(cheapest.service, cheapest.plan.price)
  const checked = latestCheckedMonth(
    rows.map(({ service }) => service.priceCheckedAt)
  )
  const names = rows
    .slice(0, 4)
    .map(({ service }) => service.name)
    .join("・")

  return buildLpMetadata({
    title: `メモリ${memory}GBのVPS比較【${checked}】月${minPrice}〜 ${rows.length}社の料金一覧`,
    description: `メモリ${memory}GBのVPSは月${minPrice}から。${names}など${rows.length}社の${memory}GBプランを月額料金の安い順に比較し、CPU・ストレージ・課金方式の違いと${memory}GBでできることを確認日つきでまとめています。`,
    ogDescription: `メモリ${memory}GBのVPSを月額料金順に比較。最安は月${minPrice}〜。`,
    path: memoryLpPath(memory),
    keywords: [
      `VPS ${memory}GB`,
      `VPS メモリ${memory}GB 比較`,
      `VPS ${memory}GB 安い`,
      `VPS ${memory}GB おすすめ`,
      `VPS メモリ${memory}GB 料金`,
    ],
  })
}

export const MemoryLpPage = ({
  memory,
  usage,
  sizingNote,
  related,
}: MemoryLpConfig) => {
  const path = memoryLpPath(memory)
  const rows = getMemoryRows(memory)
  const cheapest = rows[0]

  return (
    <FilteredVpsPage
      breadcrumbs={[{ name: `メモリ${memory}GBのVPS比較`, path }]}
      h1={`メモリ${memory}GBのVPS比較｜各社の${memory}GBプランを料金順に一覧`}
      lead={
        <p>
          メモリ{memory}GBのプランがある{rows.length}
          サービスを、月額料金の安い順に並べました。最安は
          {cheapest.service.name}の月
          {formatPrice(cheapest.service, cheapest.plan.price)}
          です。同じ{memory}
          GBでもCPUコア数やストレージ容量、課金方式はサービスによって異なります。
        </p>
      }
      path={path}
      related={related}
      rows={rows}
      tableCaption={`メモリ${memory}GBプランの月額料金（安い順・ドル建ては後ろに表示）`}
      tableTitle={`メモリ${memory}GBのVPSプラン一覧`}
    >
      <Section id="usage" title={`メモリ${memory}GBのVPSでできること`}>
        <BulletList items={usage} marker="check" />
        <p style={textStyle}>{sizingNote}</p>
      </Section>
    </FilteredVpsPage>
  )
}
