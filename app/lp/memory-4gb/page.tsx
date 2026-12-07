import { MemoryLpPage, buildMemoryLpMetadata } from "../memory-lp"

export const metadata = buildMemoryLpMetadata(4)

const Memory4gbPage = () => (
  <MemoryLpPage
    memory={4}
    related={[
      {
        href: "/use-cases/docker/",
        title: "Docker向けVPS比較",
        description: "コンテナ数とメモリの考え方",
      },
      {
        href: "/use-cases/minecraft/",
        title: "Minecraft向けVPS比較",
        description: "プレイ人数別の必要メモリ",
      },
      {
        href: "/lp/memory-2gb/",
        title: "メモリ2GBのVPS比較",
        description: "小規模サイトならこちらで十分な場合も",
      },
      {
        href: "/lp/memory-8gb/",
        title: "メモリ8GBのVPS比較",
        description: "大きめのDBや複数サービスの同居向け",
      },
      {
        href: "/articles/when-to-scale-up/",
        title: "VPSをスケールアップすべきタイミング",
        description: "メモリを増やす判断基準",
      },
    ]}
    sizingNote="個人のブログや小さなAPIだけなら2GBで足りることも多いです。逆に、データベースのデータ量が多い、複数のサービスを1台に同居させるといった場合は8GBも検討してください。"
    usage={[
      "アクセスの多いWordPressやECサイトの本番運用",
      "Docker Composeでアプリ・DB・キャッシュなど4〜6個のコンテナを動かす構成",
      "少人数（数人〜10人程度）で遊ぶMinecraftなどのゲームサーバー",
      "GitLab RunnerなどCI/CDのビルド環境",
    ]}
  />
)

export default Memory4gbPage
