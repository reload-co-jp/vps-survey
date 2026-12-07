import { MemoryLpPage, buildMemoryLpMetadata } from "../memory-lp"

export const metadata = buildMemoryLpMetadata(1)

const Memory1gbPage = () => (
  <MemoryLpPage
    memory={1}
    related={[
      {
        href: "/lp/cheap-vps/",
        title: "格安VPS比較",
        description: "国内の安いVPSを最安プラン順に比較",
      },
      {
        href: "/lp/memory-2gb/",
        title: "メモリ2GBのVPS比較",
        description: "WordPressやDockerを使うなら2GBが定番",
      },
      {
        href: "/use-cases/vpn/",
        title: "VPN向けVPS比較",
        description: "1GBでも動く個人用VPNの構成",
      },
      {
        href: "/articles/beginner-guide/",
        title: "VPS初心者ガイド",
        description: "契約から初期設定までの流れ",
      },
    ]}
    sizingNote="WordPressやDockerを使う場合、1GBではメモリ不足でスワップが発生しやすくなります。CMSやコンテナを動かす予定があるなら、最初から2GB以上を選ぶ方が安定します。"
    usage={[
      "Linuxやサーバー構築の学習・検証環境",
      "WireGuardなどを使った個人用VPNサーバー",
      "静的サイトや軽量なWeb API、Discord・SlackのBot",
      "cronで動かす小さな定期実行スクリプト",
    ]}
  />
)

export default Memory1gbPage
