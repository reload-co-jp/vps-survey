/* global fetch, AbortSignal, console, URL */
// 公式サイトの料金ページを取得し、data/vps.json の各プラン料金がページ内に載っているかを確認する。
// 料金を自動で書き換えはしない。「見つからない」と出たプランは公式サイトを目視で確認して更新する。
//
//   pnpm prices:check
//
// JavaScript で料金を描画するサイトや、ボット対策で取得できないサイトは SKIP になる。
import { readFile } from "node:fs/promises"

// 料金表が別ページにあるサービスだけ指定する（未指定は officialUrl）
const priceUrls = {
  sakura: "https://vps.sakura.ad.jp/specification/",
}

const services = JSON.parse(
  await readFile(new URL("../data/vps.json", import.meta.url), "utf8")
)

const toText = (html) =>
  html
    .replace(/<(script|style|noscript)[^>]*>[\s\S]*?<\/\1>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/\s+/g, " ")

const priceTokens = (service, price) =>
  service.currency === "USD"
    ? ["$" + price, price + " USD", "$" + price + ".00"]
    : [price.toLocaleString("ja-JP"), String(price)]

const fetchText = async (url) => {
  const response = await fetch(url, {
    headers: {
      "Accept-Language": "ja,en;q=0.8",
      "User-Agent":
        "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Safari/537.36",
    },
    signal: AbortSignal.timeout(30000),
  })
  if (!response.ok) throw new Error(`HTTP ${response.status}`)
  return toText(await response.text())
}

let problems = 0
for (const service of services) {
  const url = priceUrls[service.id] ?? service.officialUrl
  const label = service.id.padEnd(16)
  let text
  try {
    text = await fetchText(url)
  } catch (error) {
    console.log(`SKIP ${label} 取得不可 (${error.message}) ${url}`)
    problems += 1
    continue
  }

  const missing = service.plans.filter(
    (plan) =>
      !priceTokens(service, plan.price).some((token) => text.includes(token))
  )
  if (missing.length === service.plans.length) {
    console.log(`SKIP ${label} 料金がページ内にない（JS描画の可能性） ${url}`)
    problems += 1
  } else if (missing.length) {
    const names = missing.map((plan) => `${plan.name}(${plan.price})`)
    console.log(`WARN ${label} 料金が見つからないプラン: ${names.join(", ")}`)
    problems += 1
  } else {
    console.log(
      `OK   ${label} 全${service.plans.length}プランの料金を確認 (確認日 ${service.priceCheckedAt})`
    )
  }
}

console.log(
  problems
    ? `\n${problems} 件は公式サイトで目視確認してください。更新後は pnpm prices:snapshot を実行します。`
    : "\nすべてのプランの料金がページ内に見つかりました。"
)
