import type { Metadata } from "next"
import Link from "next/link"
import { Breadcrumbs } from "../../components/breadcrumbs"
import { ServiceIcon } from "../../components/service-icon"
import {
  Section,
  h1Style,
  heroStyle,
  leadStyle,
  pageStackStyle,
  panelStyle,
  responsiveGrid,
  textStyle,
} from "../../components/ui"
import {
  getAllPairs,
  getComparableServices,
  getPairsForService,
} from "../../lib/compare"

const path = "/compare/"
const title =
  "国内VPSの1対1比較一覧｜ConoHa・XServer・シンVPS・さくら・KAGOYA・GMO"
const description =
  "ConoHa VPS、XServer VPS、シンVPS、さくらのVPS、KAGOYA CLOUD VPS、クラウドVPS byGMOの全組み合わせを1対1で比較。どっちがいいか迷ったときに、同じメモリ容量どうしの料金とスペックを確認できます。"

export const metadata: Metadata = {
  title,
  description,
  keywords: ["VPS 比較", "VPS どっち", "VPS 違い", "国内VPS 比較"],
  alternates: { canonical: path },
  openGraph: {
    title,
    description,
    type: "website",
    url: path,
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: title }],
  },
}

const CompareIndexPage = () => (
  <div style={pageStackStyle}>
    <section style={heroStyle}>
      <Breadcrumbs items={[{ name: "VPS 1対1比較", path }]} />
      <h1 style={h1Style}>国内VPSの1対1比較</h1>
      <p style={leadStyle}>
        2つのサービスで迷ったときのための比較ページです。全
        {getAllPairs().length}
        通りの組み合わせについて、同じメモリ容量のプランどうしの料金・CPU・ストレージを並べています。
      </p>
    </section>
    {getComparableServices().map((service) => (
      <Section key={service.id} title={`${service.name}と比較する`}>
        <div style={responsiveGrid("220px")}>
          {getPairsForService(service.id).map((pair) => {
            const other = pair.left.id === service.id ? pair.right : pair.left
            return (
              <Link
                href={`/compare/${pair.slug}/`}
                key={pair.slug}
                style={{
                  ...panelStyle,
                  alignItems: "center",
                  color: "#1a202c",
                  display: "flex",
                  gap: "0.5rem",
                  padding: "0.8rem 1rem",
                  textDecoration: "none",
                }}
              >
                <ServiceIcon service={other} size={28} />
                <span style={textStyle}>
                  {service.name} vs {other.name}
                </span>
              </Link>
            )
          })}
        </div>
      </Section>
    ))}
  </div>
)

export default CompareIndexPage
