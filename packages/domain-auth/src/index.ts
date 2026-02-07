export type UserRole = 'admin' | 'member'

export interface AuthUser {
	id: string
	email: string
	role: UserRole
}

export interface AuthSession {
	user: AuthUser
	token: string
	issuedAt: string
}

export function createMockSession(email: string, role: UserRole = 'member'): AuthSession {
	return {
		user: {
			id: crypto.randomUUID(),
			email,
			role,
		},
		token: `demo-${role}-token`,
		issuedAt: new Date().toISOString(),
	}
}

export function hasRole(session: AuthSession, role: UserRole): boolean {
	return session.user.role === role
}
