require('dotenv').config()

const required = [ 'MONGO_URI', 'JWT_SECRET', 'CLIENT_URL' ]
const missing = required.filter((key) => !process.env[key])

if (missing.length > 0) {
    console.error(`Missing environment Variables: ${missing.join(', ')}`)
    process.exit(1)
}

if (process.env.JWT_SECRET.length < 32) {
    console.error('JWT_SECRET length must be atleast 32 characters')
    process.exit(1)
}