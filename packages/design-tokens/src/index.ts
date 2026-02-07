export const designTokens = {
	'color-background': '#f8fafc',
	'color-surface': '#ffffff',
	'color-foreground': '#0f172a',
	'color-muted': '#475569',
	'color-border': '#cbd5e1',
	'color-brand': '#0284c7',
	'radius-md': '0.75rem',
	'space-md': '1rem',
} as const

export function applyDesignTokens(target?: Pick<CSSStyleDeclaration, 'setProperty'>): void {
	const resolvedTarget =
		target ?? (typeof document !== 'undefined' ? document.documentElement.style : undefined)
	if (!resolvedTarget) {
		return
	}

	for (const [token, value] of Object.entries(designTokens)) {
		resolvedTarget.setProperty(`--${token}`, value)
	}
}
