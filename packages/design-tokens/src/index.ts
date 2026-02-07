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

export function applyDesignTokens(
	target: Pick<CSSStyleDeclaration, 'setProperty'> = document.documentElement.style,
): void {
	for (const [token, value] of Object.entries(designTokens)) {
		target.setProperty(`--${token}`, value)
	}
}
