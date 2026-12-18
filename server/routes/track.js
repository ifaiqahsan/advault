const express = require('express')
const { trackClick } = require('../controllers/trackController')

const router = express.Router()

router.get('/:bookingId', trackClick)

module.exports = router
