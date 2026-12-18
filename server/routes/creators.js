const express = require('express')
const { protect, allow } = require('../middleware/auth')
const { getCreators, getCreator, updateMyProfile } = require('../controllers/creatorController')

const router = express.Router()

router.get('/', getCreators)
router.put('/me', protect, allow('creator'), updateMyProfile)
router.get('/:id', getCreator)

module.exports = router
