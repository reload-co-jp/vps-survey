import type { Metadata } from "next"
import Link from "next/link"

export const metadata: Metadata = {
  title: "PR TIMES発のVPSニュースまとめ",
  description:
    "PR TIMESに掲載されたVPS関連のリリースから、注目しやすい動きをニュース記事として分かりやすく整理したまとめです。",
  alternates: {
    canonical: "/news/prtimes-vps/",
  },
  openGraph: {
    title: "PR TIMES発のVPSニュースまとめ",
    description:
      "PR TIMESに掲載されたVPS関連のリリースから、注目しやすい動きをニュース記事として分かりやすく整理したまとめです。",
    images: [
      {
        alt: "PR TIMES発のVPSニュースまとめ",
        height: 630,
        url: "/opengraph-image",
        width: 1200,
      },
    ],
    type: "article",
    url: "/news/prtimes-vps/",
  },
  twitter: {
    card: "summary_large_image",
    description:
      "PR TIMESに掲載されたVPS関連のリリースから、注目しやすい動きをニュース記事として分かりやすく整理したまとめです。",
    images: ["/twitter-image"],
    title: "PR TIMES発のVPSニュースまとめ",
  },
}

const sectionStyle = {
  background: "#ffffff",
  border: "1px solid #e2e8f0",
  borderRadius: 12,
  boxShadow: "0 1px 3px rgba(0,0,0,0.06)",
  display: "grid",
  gap: "0.9rem",
  padding: "clamp(1rem, 3vw, 1.35rem)",
}

const sourceLinkStyle = {
  color: "#3EA8FF",
  textDecoration: "none",
}

const PrtimesVpsNewsPage = () => {
  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "NewsArticle",
    headline: "PR TIMES発のVPSニュースまとめ",
    description:
      "PR TIMESに掲載されたVPS関連のリリースから、注目しやすい動きをニュース記事として分かりやすく整理したまとめです。",
    inLanguage: "ja",
    datePublished: "2026-04-16T00:00:00+09:00",
    dateModified: "2026-05-12T00:00:00+09:00",
    author: {
      "@type": "Organization",
      name: "VPS比較サイト",
      url: "https://vps.reload.co.jp",
    },
    publisher: {
      "@type": "Organization",
      name: "Reload, Inc.",
      url: "https://reload.co.jp/",
    },
    mainEntityOfPage: "/news/prtimes-vps/",
  }

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "VPS比較サイト",
        item: "/",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "ニュース一覧",
        item: "/news/",
      },
      {
        "@type": "ListItem",
        position: 3,
        name: "PR TIMES発のVPSニュースまとめ",
        item: "/news/prtimes-vps/",
      },
    ],
  }

  return (
    <div style={{ display: "grid", gap: "1.5rem", width: "100%" }}>
      <script
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
        type="application/ld+json"
      />
      <script
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
        type="application/ld+json"
      />

      <section
        style={{
          background: "#eef6ff",
          border: "1px solid #bee3f8",
          borderRadius: 12,
          display: "grid",
          gap: "1rem",
          padding: "clamp(1rem, 3vw, 1.6rem)",
        }}
      >
        <Link href="/" style={{ color: "#3EA8FF", textDecoration: "none" }}>
          ← 一覧へ戻る
        </Link>
        <nav
          aria-label="パンくず"
          style={{
            color: "#718096",
            display: "flex",
            flexWrap: "wrap",
            fontSize: "0.88rem",
            gap: "0.5rem",
          }}
        >
          <Link href="/" style={{ color: "#3EA8FF", textDecoration: "none" }}>
            ホーム
          </Link>
          <span>/</span>
          <Link
            href="/news/"
            style={{ color: "#3EA8FF", textDecoration: "none" }}
          >
            ニュース一覧
          </Link>
          <span>/</span>
          <span>PR TIMES発のVPSニュースまとめ</span>
        </nav>
        <div style={{ display: "grid", gap: "0.8rem", maxWidth: 920 }}>
          <span
            style={{
              background: "#ebf8ff",
              border: "1px solid #bee3f8",
              borderRadius: 999,
              color: "#2b6cb0",
              display: "inline-flex",
              fontSize: "0.75rem",
              fontWeight: 600,
              letterSpacing: "0.08em",
              padding: "0.45rem 0.7rem",
              textTransform: "uppercase",
              width: "fit-content",
            }}
          >
            News
          </span>
          <h1
            style={{ fontSize: "clamp(2rem, 4vw, 3.4rem)", lineHeight: 1.08 }}
          >
            PR TIMES発のVPSニュースまとめ
          </h1>
          <p style={{ color: "#4a5568", lineHeight: 1.9, maxWidth: 820 }}>
            PR
            TIMESで公開されているVPS関連リリースの中から、最近の動きとして注目しやすい話題を整理しました。
            ここでは2026年3月6日、2026年3月17日、2026年3月18日の3件をニュースとしてまとめています。
          </p>
        </div>
      </section>

      <section style={{ display: "grid", gap: "1rem" }}>
        <article style={sectionStyle}>
          <h2 style={{ fontSize: "1.3rem" }}>
            2026年3月18日: NHN テコラスが「Forwardy ビジネスVPS」を提供開始
          </h2>
          <p style={{ color: "#4a5568", lineHeight: 1.85 }}>
            NHN テコラスは、AWS をパッケージ型で使いやすくする新サービスとして
            「Forwardy ビジネスVPS」を発表しました。リリースの主眼は、
            専任エンジニアがいない中堅・中小企業でも、専用サーバーの感覚に近い形で
            AWS を使いやすくすることにあります。
          </p>
          <p style={{ color: "#4a5568", lineHeight: 1.85 }}>
            VPS比較の観点では、単なる価格勝負ではなく、「クラウドの中身を隠して運用しやすくする」
            方向の提案が出てきた点がニュースです。今後は、VPS
            とクラウドの中間のような立ち位置の サービスが増える流れも見えます。
          </p>
          <p style={{ color: "#718096", lineHeight: 1.8 }}>
            出典:{" "}
            <a
              href="https://prtimes.jp/main/html/rd/p/000000107.000045365.html"
              rel="noopener noreferrer nofollow"
              style={sourceLinkStyle}
              target="_blank"
            >
              NHN テコラス、専用サーバー感覚で AWS を利用できる「Forwardy
              ビジネスVPS」を提供開始
            </a>
          </p>
        </article>

        <article style={sectionStyle}>
          <h2 style={{ fontSize: "1.3rem" }}>
            2026年3月17日: ConoHa VPS byGMO
            が「KUSANAGI」の上位エディションを提供開始
          </h2>
          <p style={{ color: "#4a5568", lineHeight: 1.85 }}>
            GMOインターネットは、ConoHa VPS byGMO
            上で、GMOプライム・ストラテジーの
            「KUSANAGI」の上位エディションを提供開始しました。高速CMS実行環境を、
            ライセンス込みで使いやすくしたのがポイントです。
          </p>
          <p style={{ color: "#4a5568", lineHeight: 1.85 }}>
            これは VPS を単なるサーバーとして売るだけでなく、WordPress
            やCMS運用を
            すぐ始めやすい「用途特化型」の提供へ広げる動きとして見られます。
            初心者や事業者にとっては、構築難易度を下げつつ高速実行環境を利用しやすくなる点が魅力です。
          </p>
          <p style={{ color: "#718096", lineHeight: 1.8 }}>
            出典:{" "}
            <a
              href="https://www.prime-strategy.co.jp/information/conoha-vps-kusanagi-editions/"
              rel="noopener noreferrer nofollow"
              style={sourceLinkStyle}
              target="_blank"
            >
              GMOインターネットの『ConoHa VPS
              byGMO』、GMOプライム・ストラテジーと協業し、「KUSANAGI」の上位エディションの提供を開始
            </a>
          </p>
        </article>

        <article style={sectionStyle}>
          <h2 style={{ fontSize: "1.3rem" }}>
            2026年3月6日: ConoHa VPS byGMO が「Terraform ConoHa VPS
            Provider」を提供開始
          </h2>
          <p style={{ color: "#4a5568", lineHeight: 1.85 }}>
            GMOインターネットは、ConoHa VPS byGMO 向けに Terraform
            プロバイダーを提供開始しました。
            これにより、手作業で行っていたサーバーやネットワーク設定をコードで管理しやすくなります。
          </p>
          <p style={{ color: "#4a5568", lineHeight: 1.85 }}>
            ニュースとして重要なのは、国内VPSでも IaC
            の流れがさらに強まっていることです。
            これまでクラウド寄りと思われていた Terraform
            運用が、国内VPSの比較ポイントにも入り始めたと見られます。
            開発チームや複数環境を持つサービスでは、再現性と自動化の面で価値が大きい動きです。
          </p>
          <p style={{ color: "#718096", lineHeight: 1.8 }}>
            出典:{" "}
            <a
              href="https://prtimes.jp/main/html/rd/p/000005270.000000136.html"
              rel="noopener noreferrer nofollow"
              style={sourceLinkStyle}
              target="_blank"
            >
              GMOインターネットの『ConoHa VPS byGMO』「Terraform ConoHa VPS
              Provider」を提供開始
            </a>
          </p>
        </article>

        <article
          style={{
            ...sectionStyle,
            background: "#eef6ff",
          }}
        >
          <h2 style={{ fontSize: "1.3rem" }}>今回のまとめ</h2>
          <p style={{ color: "#4a5568", lineHeight: 1.85 }}>
            直近のPR TIMESを見ると、VPS市場は単純な価格競争だけでなく、
            「クラウドの使いやすさ」「用途特化」「IaC対応」の方向に広がっていることが分かります。
            VPS比較でも、今後は価格やメモリに加えて、運用自動化や用途特化の機能まで含めて見る価値が高まりそうです。
          </p>
          <Link href="/news/" style={buttonStyle}>
            ニュース一覧を見る
          </Link>
        </article>
      </section>
    </div>
  )
}

const buttonStyle = {
  alignItems: "center",
  background: "#3EA8FF",
  borderRadius: 4,
  color: "#ffffff",
  display: "inline-flex",
  fontSize: "1rem",
  fontWeight: 600,
  justifyContent: "center",
  minHeight: 54,
  padding: "0.9rem 1.1rem",
  textDecoration: "none",
  width: "fit-content",
}

export default PrtimesVpsNewsPage
