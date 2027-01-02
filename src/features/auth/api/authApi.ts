import { api } from '../../../lib/api'
import { http } from '../../../lib/http'
import type { Tokens } from '../../../lib/session'
import type { LoginValues, RegisterValues } from '../authSchema'
import type { User } from '../types'

type AuthResult = { user: User; tokens: Tokens }

export const authApi = {
  // Public endpoints use http(): there is no token to send yet.
  async login(input: LoginValues) {
    return (await http<AuthResult>('/auth/login', { method: 'POST', body: input })).data
  },

  async register(input: RegisterValues) {
    return (await http<AuthResult>('/auth/register', { method: 'POST', body: input })).data
  },

  async me(signal?: AbortSignal) {
    return (await api<User>('/users/me', { signal })).data
  },

  async uploadAvatar(file: File) {
    const body = new FormData()
    body.set('avatar', file)
    return (await api<User>('/users/me/avatar', { method: 'PUT', body })).data
  },
}
