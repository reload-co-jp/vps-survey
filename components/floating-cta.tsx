"use client"

import { useEffect, useState, type ReactNode } from "react"

/**
 * スマートフォンで一定量スクロールした後に画面下部へ固定表示する CTA バー。
 * リンク本体（AffiliateLink）はサーバー側で描画したものを children で受け取る。
 */
export const FloatingCta = ({
  children,
  label,
}: {
  children: ReactNode
  label: string
}) => {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      const scrolled = window.scrollY > 600
      // ページ末尾付近では本文の CTA と重なるため隠す
      const nearBottom =
        window.innerHeight + window.scrollY >
        document.documentElement.scrollHeight - 400
      setVisible(scrolled && !nearBottom)
    }
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <>
      <style>{`
        .floating-cta { display: none; }
        @media (max-width: 768px) {
          .floating-cta[data-visible="true"] { display: flex; }
        }
      `}</style>
      <div
        aria-hidden={!visible}
        className="floating-cta"
        data-visible={visible}
        style={{
          alignItems: "center",
          background: "rgba(255, 255, 255, 0.97)",
          borderTop: "1px solid #e2e8f0",
          bottom: 0,
          boxShadow: "0 -4px 16px rgba(15, 23, 42, 0.08)",
          gap: "0.6rem",
          justifyContent: "space-between",
          left: 0,
          padding: "0.6rem 0.9rem calc(0.6rem + env(safe-area-inset-bottom))",
          position: "fixed",
          right: 0,
          zIndex: 50,
        }}
      >
        <span
          style={{
            color: "#334155",
            fontSize: "0.8rem",
            fontWeight: 600,
            lineHeight: 1.4,
          }}
        >
          {label}
        </span>
        {children}
      </div>
    </>
  )
}
