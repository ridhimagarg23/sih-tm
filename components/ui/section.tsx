import type { ReactNode } from "react"

export function Section({
  id,
  title,
  subtitle,
  children,
}: {
  id: string
  title: string
  subtitle?: string
  children: ReactNode
}) {
  return (
    <section id={id} className="mx-auto max-w-8xl px-4 py-12 sm:px-6 md:py-16 mr-5 ml-5">
      <header className="mb-6">
        <h2 className="text-pretty text-2xl font-semibold leading-tight md:text-3xl">{title}</h2>
        {subtitle ? <p className="mt-2 max-w-3xl text-sm text-muted-foreground md:text-base">{subtitle}</p> : null}
      </header>
      <div className="prose prose-sm max-w-none text-foreground prose-headings:scroll-mt-24 dark:prose-invert md:prose-base">
        {children}
      </div>
    </section>
  )
}
