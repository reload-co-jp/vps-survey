/* global console, URL */
// data/vps.json の現在の料金を data/price-history.json に記録する。
// 料金を更新するときは「更新前」と「更新後」の両方で実行する（同じ確認日の記録は重複しない）。
//
//   pnpm prices:snapshot
//
// 記録単位は「サービス × 料金確認日(priceCheckedAt)」。確認日を更新していないサービスは追記されない。
import { readFile, writeFile } from "node:fs/promises"

const vpsPath = new URL("../data/vps.json", import.meta.url)
const historyPath = new URL("../data/price-history.json", import.meta.url)

const services = JSON.parse(await readFile(vpsPath, "utf8"))
const history = JSON.parse(
  await readFile(historyPath, "utf8").catch(() => '{"observations":[]}')
)

const exists = (serviceId, checkedAt) =>
  history.observations.some(
    (item) => item.serviceId === serviceId && item.checkedAt === checkedAt
  )

let added = 0
for (const service of services) {
  if (exists(service.id, service.priceCheckedAt)) continue
  history.observations.push({
    serviceId: service.id,
    checkedAt: service.priceCheckedAt,
    currency: service.currency,
    plans: service.plans.map((plan) => ({
      id: plan.id,
      name: plan.name,
      memory: plan.memory,
      cpu: plan.cpu,
      price: plan.price,
    })),
  })
  added += 1
  console.log(`added ${service.id} ${service.priceCheckedAt}`)
}

history.observations.sort(
  (left, right) =>
    left.serviceId.localeCompare(right.serviceId) ||
    left.checkedAt.localeCompare(right.checkedAt)
)

await writeFile(historyPath, `${JSON.stringify(history, null, 2)}\n`)
console.log(`${added} observation(s) added`)
