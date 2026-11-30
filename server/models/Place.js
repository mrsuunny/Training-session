const mongoose = require('mongoose')

const placeSchema = new mongoose.Schema({
	name: {type: String, required: true, trim: true},
	activity: {type: String, required: true, trim: true},
	user: {type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true},
})

placeSchema.index({ user: 1, _id: -1 })

module.exports = mongoose.model('Place', placeSchema)
