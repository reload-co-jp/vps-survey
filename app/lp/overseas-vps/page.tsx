import type { Metadata } from "next"
import { AffiliateAlternatives } from "../../../components/affiliate-alternatives"
import { FilteredVpsPage } from "../../../components/filtered-vps-page"
import {
  BulletList,
  JsonLd,
  Section,
  h3Style,
  textStyle,
} from "../../../components/ui"
import {
  formatPrice,
  getAllServices,
  getLowestPricePlan,
} from "../../../lib/vps"
import { buildFaqJsonLd, buildLpMetadata } from "../seo"

const path = "/lp/overseas-vps/"

const rows = getAllServices()
  .filter((service) => service.region === "GLOBAL")
  .map((service) => ({ service, plan: getLowestPricePlan(service) }))
  .sort((left, right) =>
    left.service.currency === right.service.currency
      ? left.plan.price - right.plan.price
      : left.service.currency === "JPY"
        ? -1
        : 1
  )

// 検索クエリ「海外VPS おすすめ」「VPS 格安 海外」「海外VPS 日本リージョン」「海外 KVM VPS」に対応
const title =
  "海外VPSおすすめ3社比較【2026年】格安プラン・東京リージョン・KVM対応で選ぶ"

const tokyoRegion: Record<string, string> = {
  "aws-lightsail": "あり（東京）",
  linode: "あり（東京・大阪）",
  digitalocean: "なし（最寄りはシンガポール）",
}

const faqs = [
  {
    question: "日本（東京）リージョンがある海外VPSはどれですか？",
    answer:
      "当サイト掲載の海外VPSでは、Amazon Lightsailが東京リージョン、Linodeが東京・大阪リージョンを提供しています。DigitalOceanには日本リージョンがなく、日本から近いのはシンガポールです。",
  },
  {
    question: "海外VPSは日本から使うと遅いですか？",
    answer:
      "サーバーを米国や欧州に置くと、日本からの通信は往復の遅延が大きくなります。日本の利用者向けなら、海外VPSでも東京・大阪リージョンを選ぶか、国内VPSを選ぶと遅延を抑えられます。",
  },
  {
    question: "KVMで仮想化された海外VPSはありますか？",
    answer:
      "LinodeとDigitalOceanはKVMによる仮想化を採用しており、独自カーネルやDockerなどを使った構成も組みやすいです。",
  },
  {
    question: "海外VPSで一番安いのはどれですか？",
    answer: `当サイト掲載データでは、${rows
      .map(
        ({ service, plan }) =>
          `${service.name}が月${formatPrice(service, plan.price)}から`
      )
      .join("、")}です。ドル建ての料金は為替レートで円の支払額が変わります。`,
  },
]

export const metadata: Metadata = buildLpMetadata({
  title,
  description:
    "海外VPSのおすすめ3社（Amazon Lightsail・DigitalOcean・Linode）を最安プランの料金・CPU・メモリで比較。東京リージョンの有無、KVM対応、日本から使うと遅いのか、ドル建て料金の注意点まで解説します。",
  ogDescription:
    "海外VPS3社の料金と東京リージョンの有無を比較。日本から使う際の注意点も解説。",
  path,
  keywords: [
    "海外VPS",
    "海外VPS 比較",
    "海外VPS おすすめ",
    "VPS 格安 海外",
    "海外VPS 日本リージョン",
    "海外 KVM VPS",
    "DigitalOcean 料金",
    "Lightsail 料金",
    "Linode 料金",
  ],
})

const OverseasVpsPage = () => (
  <FilteredVpsPage
    beforeTable={<JsonLd data={buildFaqJsonLd(faqs)} />}
    breadcrumbs={[{ name: "海外VPS比較", path }]}
    h1="海外VPSおすすめ比較｜料金・東京リージョンの有無と国内VPSとの違い"
    lead={
      <p>
        当サイトで掲載している海外事業者のVPS
        {rows.length}
        サービスの最安プランを比較しました。海外VPSは世界各地のリージョンを選べる、英語の技術情報が豊富といった強みがあります。米ドル建ての料金は円に換算せず、ドルのまま表示しています。
      </p>
    }
    path={path}
    related={[
      {
        href: "/lp/domestic-vps/",
        title: "国内VPS比較",
        description: "日本リージョンのVPSを料金順に比較",
      },
      {
        href: "/lp/cheap-vps/",
        title: "格安VPS比較",
        description: "国内の安いVPSをメモリ別に比較",
      },
      {
        href: "/articles/vps-choice/",
        title: "VPSの選び方",
        description: "価格・CPU・メモリ・リージョンの考え方",
      },
    ]}
    rows={rows}
    tableCaption="各サービスの最安プラン（ドル建てのサービスは米ドル表記）"
    tableTitle="海外VPS 最安プラン一覧"
  >
    <Section id="vs-domestic" title="海外VPSと国内VPSの違い">
      <BulletList
        items={[
          "リージョン：海外VPSは北米・欧州・アジアなど複数地域から選べる。日本の利用者向けなら国内リージョンの方が遅延は小さい",
          "料金：米ドル建ての場合、為替レートによって円での支払額が変わる",
          "情報量：英語の公式ドキュメントやチュートリアルが豊富",
          "サポート：問い合わせは英語が中心になることが多い",
        ]}
      />
    </Section>
    <Section id="suitable" title="海外VPSが向いている用途">
      <p style={textStyle}>
        海外の利用者向けサービス、複数リージョンへの分散配置、海外のクラウドサービスと連携する開発などでは海外VPSが候補になります。日本国内向けのWebサイトが中心なら、
        <a href="/lp/domestic-vps/" style={{ color: "#2563eb" }}>
          国内VPS
        </a>
        から選ぶ方が料金・遅延の両面で有利な場合が多いです。
      </p>
    </Section>
    <Section id="tokyo-region" title="日本（東京）リージョンがある海外VPS">
      <BulletList
        items={rows.map(
          ({ service }) =>
            `${service.name}：${tokyoRegion[service.id] ?? "公式サイトで確認してください"}`
        )}
      />
      <p style={textStyle}>
        日本の利用者向けに海外VPSを使う場合は、東京・大阪リージョンを選べるサービスにすると通信の遅延を抑えられます。
      </p>
    </Section>
    <AffiliateAlternatives
      description="利用者の多くが日本国内にいるサイトやサービスなら、国内リージョンのVPSは通信の遅延が小さく、円建てで為替の影響も受けません。日本語サポートも受けられます。メモリ2GB以上のプランがある国内VPSを安い順に並べました。"
      memory={2}
      title="日本向けのサイトなら国内VPSも比較"
    />
    <Section id="faq" title="海外VPSのよくある質問">
      {faqs.map((faq) => (
        <div key={faq.question}>
          <h3 style={h3Style}>{faq.question}</h3>
          <p style={textStyle}>{faq.answer}</p>
        </div>
      ))}
    </Section>
  </FilteredVpsPage>
)

export default OverseasVpsPage
