import { useEffect, useState } from 'react'
import { Section } from '../lib'

const COLOR_GROUPS = [
  {
    title: 'Backgrounds',
    tokens: [
      '--color-bg-base',
      '--color-bg-surface',
      '--color-bg-elevated',
      '--color-bg-sidebar',
      '--color-bg-main',
      '--color-bg-active',
      '--color-bg-row-hover',
      '--color-bg-hover',
      '--color-bg-hover-strong',
      '--color-bg-avatar',
      '--color-bg-chip',
      '--color-hero-top',
      '--color-hero-glow',
    ],
  },
  {
    title: 'Text',
    tokens: [
      '--color-text-primary',
      '--color-text-secondary',
      '--color-text-muted',
    ],
  },
  {
    title: 'Accent',
    tokens: ['--color-accent', '--color-accent-muted'],
  },
  {
    title: 'Borders',
    tokens: [
      '--color-border',
      '--color-border-panel',
      '--color-border-active',
      '--color-border-checkbox',
      '--color-divider',
    ],
  },
  {
    title: 'Status',
    tokens: [
      '--color-status-positive',
      '--color-status-progress',
      '--color-status-error',
      '--color-status-neutral',
    ],
  },
] as const

const TEXT_SCALE = [
  { token: '--text-xs', className: 'text-xs' },
  { token: '--text-sm', className: 'text-sm' },
  { token: '--text-base', className: 'text-base' },
  { token: '--text-lg', className: 'text-lg' },
  { token: '--text-xl', className: 'text-xl' },
] as const

const FONT_WEIGHTS = [
  { label: 'Light', weight: 300, className: 'font-light' },
  { label: 'Regular', weight: 400, className: 'font-normal' },
  { label: 'Medium', weight: 500, className: 'font-medium' },
] as const

const SPACING_STEPS = [
  { px: 4, label: '4px' },
  { px: 8, label: '8px' },
  { px: 12, label: '12px' },
  { px: 16, label: '16px' },
  { px: 24, label: '24px' },
  { px: 32, label: '32px' },
] as const

const RADIUS_DEMOS = [
  { token: '--radius-sm', label: 'radius-sm', fallback: '2px', className: 'rounded-sm' },
  { token: '--radius-md', label: 'radius-md', fallback: '4px', className: 'rounded-md' },
  { label: '8px (rounded-lg)', px: '8px', className: 'rounded-lg' },
  { label: '12px (rounded-xl)', px: '12px', className: 'rounded-xl' },
] as const

function rgbToHex(rgb: string): string {
  const match = rgb.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)/)
  if (!match) return rgb.trim()
  const [, r, g, b] = match
  return `#${[r, g, b].map((n) => Number(n).toString(16).padStart(2, '0')).join('').toUpperCase()}`
}

function resolveCssValue(varName: string): string {
  const raw = getComputedStyle(document.documentElement).getPropertyValue(varName).trim()
  if (!raw) return ''
  if (raw.startsWith('#')) return raw.toUpperCase()
  if (raw.startsWith('rgb')) return rgbToHex(raw)
  return raw
}

function useResolvedColors() {
  const [values, setValues] = useState<Record<string, string>>({})

  useEffect(() => {
    const next: Record<string, string> = {}
    for (const group of COLOR_GROUPS) {
      for (const token of group.tokens) {
        const hex = resolveCssValue(token)
        if (hex) next[token] = hex
      }
    }
    setValues(next)
  }, [])

  return values
}

function ColorSwatch({ token, hex }: { token: string; hex: string }) {
  return (
    <div className="flex flex-col gap-3">
      <div
        className="h-16 w-16 shrink-0 rounded-md border border-border"
        style={{ backgroundColor: `var(${token})` }}
      />
      <div>
        <p className="font-mono text-xs text-text-primary">{token}</p>
        <p className="mt-1 text-xs text-text-muted">{hex}</p>
      </div>
    </div>
  )
}

function TypographyRow({ token, className }: { token: string; className: string }) {
  const [px, setPx] = useState('')

  useEffect(() => {
    const fromVar = resolveCssValue(token)
    if (fromVar) {
      setPx(fromVar)
      return
    }
    const probe = document.createElement('span')
    probe.className = `${className} invisible absolute`
    probe.textContent = 'M'
    document.body.appendChild(probe)
    const size = getComputedStyle(probe).fontSize
    document.body.removeChild(probe)
    setPx(size)
  }, [token, className])

  return (
    <div className="flex flex-col gap-1 border-b border-border/50 pb-5 last:border-0 last:pb-0 sm:flex-row sm:items-baseline sm:gap-8">
      <p className={`min-w-0 flex-1 ${className} text-text-primary`}>
        The quick brown fox jumps over the lazy dog.
      </p>
      <p className="shrink-0 font-mono text-xs text-text-muted">
        {token}
        {px ? ` · ${px}` : ''}
      </p>
    </div>
  )
}

function RadiusDemo({ demo }: { demo: (typeof RADIUS_DEMOS)[number] }) {
  const [resolved, setResolved] = useState('')

  useEffect(() => {
    if ('token' in demo) {
      const val = resolveCssValue(demo.token)
      setResolved(val || demo.fallback)
    } else {
      setResolved(demo.px)
    }
  }, [demo])

  const label = 'token' in demo ? demo.token : demo.label
  const className = 'className' in demo ? demo.className : ''

  return (
    <div className="flex flex-col gap-3">
      <div
        className={`h-16 w-16 border border-border bg-bg-active ${className}`}
        style={'token' in demo && resolved ? { borderRadius: `var(${demo.token}, ${demo.fallback})` } : undefined}
      />
      <div>
        <p className="font-mono text-xs text-text-primary">{label}</p>
        {resolved && <p className="mt-1 text-xs text-text-muted">{resolved}</p>}
      </div>
    </div>
  )
}

export function FoundationsSections() {
  const colorValues = useResolvedColors()

  return (
    <>
      <Section
        id="colors"
        title="Colors"
        purpose="Semantic color tokens from tokens.css, grouped by role — never reference raw hex in components."
      >
        <div className="space-y-10">
          {COLOR_GROUPS.map((group) => {
            const swatches = group.tokens
              .map((token) => ({ token, hex: colorValues[token] }))
              .filter((s) => s.hex)

            if (swatches.length === 0) return null

            return (
              <div key={group.title}>
                <h5 className="mb-4 text-sm font-medium text-text-secondary">{group.title}</h5>
                <div className="grid grid-cols-[repeat(auto-fill,minmax(5.5rem,1fr))] gap-8">
                  {swatches.map(({ token, hex }) => (
                    <ColorSwatch key={token} token={token} hex={hex} />
                  ))}
                </div>
              </div>
            )
          })}
        </div>
      </Section>

      <Section
        id="typography"
        title="Typography"
        purpose="Space Grotesk across a five-step pixel scale with three weights (light for body, medium for emphasis)."
      >
        <div className="space-y-12">
          <div>
            <h5 className="mb-6 text-sm font-medium text-text-secondary">Font size scale</h5>
            <div className="space-y-6">
              {TEXT_SCALE.map(({ token, className }) => (
                <TypographyRow key={token} token={token} className={className} />
              ))}
            </div>
          </div>
          <div>
            <h5 className="mb-6 text-sm font-medium text-text-secondary">Font weights</h5>
            <div className="space-y-5">
              {FONT_WEIGHTS.map(({ label, weight, className }) => (
                <div key={weight} className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:gap-6">
                  <p className={`min-w-[12rem] text-base ${className} text-text-primary`}>
                    The quick brown fox jumps over the lazy dog.
                  </p>
                  <p className="shrink-0 font-mono text-xs text-text-muted">
                    {label} · {weight}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Section>

      <Section
        id="spacing"
        density="compact"
        title="Spacing"
        purpose="4px-based spacing steps used across layouts and component padding."
      >
        <div className="space-y-6">
          {SPACING_STEPS.map(({ px, label }) => (
            <div key={px} className="flex items-center gap-6">
              <div className="h-3 shrink-0 rounded-sm bg-accent" style={{ width: px }} />
              <span className="font-mono text-xs text-text-muted">{label}</span>
            </div>
          ))}
        </div>
      </Section>

      <Section
        id="radii"
        density="compact"
        title="Radii"
        purpose="Corner radius tokens plus the two larger Tailwind sizes in active use."
      >
        <div className="grid grid-cols-[repeat(auto-fill,minmax(7rem,1fr))] gap-8">
          {RADIUS_DEMOS.map((demo) => (
            <RadiusDemo key={'token' in demo ? demo.token : demo.label} demo={demo} />
          ))}
        </div>
      </Section>
    </>
  )
}
