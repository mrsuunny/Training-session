// require('../config/env')
// const request = require('supertest')
// const mongoose = require('mongoose')
// const app = require('../app')
// const User = require('../models/User')
// const Place = require('../models/Place')

// jest.setTimeout(20000)

// let aliToken
// let saraToken

// const signupAndLogin = async (name, email) => {
// 	await request(app).post('/api/auth/signup').send({name, email, password: 'Test12345'})

// 	const res = await request(app).post('/api/auth/login').send({email, password: 'Test12345'})

// 	return res.body.token
// }

// const createPlace = (token, body) => request(app).post('/api/places').set('Authorization', `Bearer ${token}`).send(body)

// beforeAll(async () => {
// 	await mongoose.connect(process.env.MONGO_URI_TEST)
// })

// beforeEach(async () => {
// 	await User.deleteMany({})
// 	await Place.deleteMany({})
// 	aliToken = await signupAndLogin('ALi', 'ali@test.com')
// 	saraToken = await signupAndLogin('Sara', 'sara@test.com')
// })

// afterAll(async () => {
// 	await mongoose.connection.close()
// })

// describe('/api/places', () => {
// 	it('it returns 401 without a token', async () => {
// 		const res = await request(app).get('/api/places')
// 		expect(res.status).toBe(401)
// 	})

// 	it('creates a place with a valid token', async () => {
// 		const res = await createPlace(aliToken, {name: 'Bali', activity: 'Surfing'})
// 		expect(res.status).toBe(201)
// 		expect(res.body.name).toBe('Bali')
// 	})

// 	it('lists the place that was created', async () => {
// 		await createPlace(aliToken, {name: 'Bali', activity: 'Surfing'})

// 		const res = await request(app).get('/api/places').set('Authorization', `Bearer ${aliToken}`)

// 		expect(res.status).toBe(200)
// 		expect(res.body.data).toHaveLength(1)
// 		expect(res.body.data[0].name).toBe('Bali')
// 	})

// 	it('rejects an empty name with 400', async () => {
// 		const res = await createPlace(aliToken, {name: '', activity: 'Surfing'})
// 		expect(res.status).toBe(400)
// 	})

// 	it('do not let another user delete my place (IDOR)', async () => {
// 		const created = await createPlace(aliToken, {name: 'Bali', activity: 'Surfing'})
// 		const placeId = created.body._id

// 		const res = await request(app).delete(`/api/places/${placeId}`).set('Authorization', `Bearer ${saraToken}`)

// 		expect(res.status).toBe(404)

// 		const list = await request(app).get('/api/places').set('Authorization', `Bearer ${aliToken}`)

// 		expect(list.body.data).toHaveLength(1)
// 	})
// })
