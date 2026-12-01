require('../config/env')
const request = require('supertest')
const mongoose = require('mongoose')
const app = require('../app')
const User = require('../models/User')

beforeAll(async () => {
	await mongoose.connect(process.env.MONGO_URI_TEST)
})

beforeEach(async () => {
	await User.deleteMany({})
})

afterAll(async () => {
	await mongoose.connection.close()
})

describe('POST /api/auth/signup', () => {
	it('creates a user and does not return the password', async () => {
		const res = await request(app)
			.post('/api/auth/signup')
			.send({ name: 'Ali', email: 'ali@test.com', password: 'Test12345' })

		expect(res.status).toBe(201)
		expect(res.body.email).toBe('ali@test.com')
		expect(res.body.password).toBeUndefined()
	})

	it('rejects duplicate email with 409', async () => {
		const body = { name: 'Ali', email: 'ali@test.com', password: 'Test12345' }
		await request(app).post('/api/auth/signup').send(body)
		const res = await request(app).post('/api/auth/signup').send(body)
		expect(res.status).toBe(409)
	})

	it('rejects a short password with 400', async () => {
		const res = await request(app)
			.post('/api/auth/signup')
			.send({ name: 'Ali', email: 'ali@test.com', password: '123' })
		expect(res.status).toBe(400)
	})
})