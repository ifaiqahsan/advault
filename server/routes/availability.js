const express = require('express')
const { protect, allow } = require('../middleware/auth')
const { getAll, getForCreator, toggleLock, openAll } = require('../controllers/availabilityController')

const router = express.Router()

router.get('/', getAll)
router.put('/lock', protect, allow('creator'), toggleLock)
router.put('/open-all', protect, allow('creator'), openAll)
router.get('/:creatorId', getForCreator)

module.exports = router
