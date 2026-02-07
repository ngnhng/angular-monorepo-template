import { computed, Component, signal } from '@angular/core'
import { RouterOutlet } from '@angular/router'
import { ApiClient } from '@author/api-client'
import { applyDesignTokens } from '@author/design-tokens'
import { createMockSession, hasRole } from '@author/domain-auth'
import { UiBadgeComponent } from './shared/ui-badge.component'

@Component({
	selector: 'app-root',
	imports: [RouterOutlet, UiBadgeComponent],
	templateUrl: './app.html',
	styleUrl: './app.css',
})
export class App {
	protected readonly title = signal('Angular Monorepo App')
	protected readonly session = signal(createMockSession('demo@company.dev', 'admin'))
	protected readonly canManageUsers = computed(() => hasRole(this.session(), 'admin'))
	protected readonly apiStatus = signal('checking...')

	readonly #apiClient = new ApiClient('/api')

	constructor() {
		applyDesignTokens()
		void this.refreshHealth()
	}

	protected readonly roleLabel = computed(() =>
		this.canManageUsers() ? 'Admin access' : 'Member access',
	)

	private async refreshHealth(): Promise<void> {
		const health = await this.#apiClient.getHealth()
		this.apiStatus.set(`${health.service}: ${health.status}`)
	}
}
