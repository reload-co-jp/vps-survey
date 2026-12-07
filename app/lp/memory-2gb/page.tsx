import { MemoryLpPage, buildMemoryLpMetadata } from "../memory-lp"

export const metadata = buildMemoryLpMetadata(2)

const Memory2gbPage = () => (
  <MemoryLpPage
    memory={2}
    related={[
      {
        href: "/use-cases/wordpress/",
        title: "WordPress向けVPS比較",
        description: "必要スペックの目安とおすすめ構成",
      },
      {
        href: "/use-cases/docker/",
        title: "Docker向けVPS比較",
        description: "コンテナ数とメモリの考え方",
      },
      {
        href: "/lp/memory-1gb/",
        title: "メモリ1GBのVPS比較",
        description: "まず安く試したい場合の最小構成",
      },
      {
        href: "/lp/memory-4gb/",
        title: "メモリ4GBのVPS比較",
        description: "DBやビルドを伴う本番運用向け",
      },
      {
        href: "/articles/when-to-scale-up/",
        title: "VPSをスケールアップすべきタイミング",
        description: "2GBから4GBに上げる判断基準",
      },
    ]}
    sizingNote="データベースを大きく使う、ビルド処理を頻繁に行う、同時アクセスが多いといった場合は4GB以上も検討してください。メモリ使用量が常に8割を超えるようならスケールアップのタイミングです。"
    usage={[
      "WordPressなどのCMS（Webサーバー＋PHP＋MySQLの同居）",
      "Docker Composeで2〜3個程度の軽量コンテナを動かす開発・検証環境",
      "小規模なWeb APIやBot、定期実行のバッチ処理",
    ]}
  />
)

export default Memory2gbPage
