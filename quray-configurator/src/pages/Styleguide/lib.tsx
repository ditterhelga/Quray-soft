import type { ReactNode } from 'react'
import { PRESET_TABLE_MIN_WIDTH_CLASS } from '@/components/library/presetTableLayout'

/**
 * Top-level category header (Foundations, Components, States, Patterns, Process).
 * Extra top padding makes category breaks read wider than the section-to-section
 * rhythm on a fast scroll.
 */
export function GroupHeading({
  label,
  description,
}: {
  label: string
  description: string
}) {
  return (
    <div className="border-b border-border pb-4 pt-12">
      <h2 className="text-xs font-medium uppercase tracking-[0.2em] text-accent">
        {label}
      </h2>
      <p className="mt-2 max-w-2xl text-sm font-light text-text-muted">{description}</p>
    </div>
  )
}

/** Functional subgroup header within a category (Buttons & Actions, Inputs & Selection, …). */
export function SubgroupHeading({ label }: { label: string }) {
  return (
    <h3 className="flex items-center gap-4 text-sm font-medium tracking-wide text-text-secondary">
      {label}
      <span className="h-px flex-1 bg-border" aria-hidden="true" />
    </h3>
  )
}

/**
 * One documented component entry: anchor id, name, one-line purpose, bordered
 * demo area. Every entry on the page uses this template.
 *
 * `density="compact"` is for simple atoms (one component, a few inline state
 * variants): tighter card padding and a smaller title-to-card gap so the card
 * hugs its content. The default keeps the generous p-8 treatment that composed
 * patterns need to breathe.
 */
export function Section({
  id,
  title,
  purpose,
  density = 'default',
  children,
}: {
  id: string
  title: string
  purpose?: string
  density?: 'default' | 'compact'
  children: ReactNode
}) {
  const card =
    density === 'compact'
      ? 'mt-4 overflow-visible rounded-lg border border-border px-6 py-5'
      : 'mt-6 overflow-visible rounded-lg border border-border p-8'

  return (
    <section id={id} className="scroll-mt-8 overflow-visible">
      <h4 className="text-lg font-medium text-text-primary">{title}</h4>
      {purpose && (
        <p className="mt-1 text-sm font-light text-text-secondary">{purpose}</p>
      )}
      <div className={card}>{children}</div>
    </section>
  )
}

/** Small uppercase caption above a demo cluster inside a Section. */
export function DemoCaption({ children }: { children: ReactNode }) {
  return (
    <p className="mb-4 text-xs font-light uppercase tracking-wide text-text-muted">
      {children}
    </p>
  )
}

/** A single labelled state variant (Default / Hover / Disabled / …) in a side-by-side row. */
export function StateVariant({
  label,
  children,
}: {
  label: string
  children: ReactNode
}) {
  return (
    <div className="flex flex-col gap-2">
      <span className="text-xs text-text-muted">{label}</span>
      {children}
    </div>
  )
}

/** Usage note at the bottom of a Section: props, variants, non-obvious rules. */
export function UsageNote({ children }: { children: ReactNode }) {
  return <p className="mt-6 text-sm font-light text-text-muted">{children}</p>
}

/** Inline code fragment inside prose. */
export function Code({ children }: { children: ReactNode }) {
  return <code className="font-mono text-xs text-text-secondary">{children}</code>
}

/** Horizontal-scroll wrapper for table-width demos (preset/set/device rows). */
export function WidePreview({
  children,
  className = '',
}: {
  children: ReactNode
  className?: string
}) {
  return (
    <div className={`overflow-x-auto ${className}`.trim()}>
      <div className={PRESET_TABLE_MIN_WIDTH_CLASS}>{children}</div>
    </div>
  )
}
