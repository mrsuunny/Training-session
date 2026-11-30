const BASE = 'http://localhost:5000/api'

export const getToken = () => localStorage.getItem('token')
export const setToken = (t) => localStorage.setItem('token', t)
export const clearToken = () => localStorage.removeItem('token')

export const api = (path, options = {}) =>
	fetch(`${BASE}${path}`, {
		...options,
		headers: {
			'Content-Type': 'application/json',
			Authorization: `Bearer ${getToken()}`
		},
		...options.headers
	}).then((res) => res.json().then((data) => ({ok: res.ok, status: res.status, data})))
