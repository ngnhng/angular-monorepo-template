export interface HealthResponse {
	service: string
	status: 'ok' | 'degraded'
	checkedAt: string
}

export class ApiClient {
	constructor(private readonly baseUrl: string = '/api') {}

	async getHealth(): Promise<HealthResponse> {
		return {
			service: this.baseUrl,
			status: 'ok',
			checkedAt: new Date().toISOString(),
		}
	}
}
