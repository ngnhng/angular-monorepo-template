import { Component, input } from '@angular/core'

@Component({
	selector: 'ui-badge',
	standalone: true,
	template: `<span class="ui-badge" [class.success]="tone() === 'success'">{{ label() }}</span>`,
	styles: [
		'.ui-badge { display: inline-flex; align-items: center; border-radius: 999px; border: 1px solid var(--color-border); color: var(--color-foreground); background: var(--color-surface); padding: 0.25rem 0.75rem; font-size: 0.875rem; font-weight: 600; }',
		'.ui-badge.success { border-color: var(--color-brand); color: var(--color-brand); }',
	],
})
export class UiBadgeComponent {
	label = input('')
	tone = input<'neutral' | 'success'>('neutral')
}
