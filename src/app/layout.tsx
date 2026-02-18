import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "TaskFlow - Smart Todo App",
  description: "Die Todo-App, die mit dir mitdenkt",
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="de">
      <body style={{ margin: 0, fontFamily: "system-ui, sans-serif", background: "#0a0a0a", color: "#ededed" }}>
        {children}
      </body>
    </html>
  )
}
