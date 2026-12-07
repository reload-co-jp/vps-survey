import { MemoryLpPage, buildMemoryLpMetadata } from "../memory-lp"

export const metadata = buildMemoryLpMetadata(8)

const Memory8gbPage = () => (
  <MemoryLpPage
    memory={8}
    related={[
      {
        href: "/lp/memory-4gb/",
        title: "メモリ4GBのVPS比較",
        description: "まずは4GBで足りるか確認したい場合",
      },
      {
        href: "/use-cases/minecraft/",
        title: "Minecraft向けVPS比較",
        description: "MOD・プラグイン利用時の必要メモリ",
      },
      {
        href: "/use-cases/docker/",
        title: "Docker向けVPS比較",
        description: "コンテナ数とメモリの考え方",
      },
      {
        href: "/articles/when-to-scale-up/",
        title: "VPSをスケールアップすべきタイミング",
        description: "メモリを増やす判断基準",
      },
    ]}
    sizingNote="8GBプランは料金差がサービスごとに大きく開きます。常時のメモリ使用量が4GBに収まるなら4GBプランで十分です。まず4GBで運用し、使用量を見てからスケールアップする方法もあります。"
    usage={[
      "MySQL・PostgreSQLなどデータ量の多いデータベースサーバー",
      "複数のWebサービスやコンテナを1台に集約する運用",
      "MODやプラグインを入れたMinecraftサーバー、10人以上が同時に遊ぶゲームサーバー",
      "Elasticsearchなどメモリを多く使うミドルウェア",
    ]}
  />
)

export default Memory8gbPage
