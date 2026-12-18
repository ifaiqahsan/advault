const express = require('express')
const { protect, allow } = require('../middleware/auth')
const { getTiers, getCreatorTiers, createTier, updateTier, deleteTier } = require('../controllers/tierController')

const router = express.Router()

router.get('/', getTiers)
router.get('/creator/:creatorId', getCreatorTiers)
router.post('/', protect, allow('creator'), createTier)
router.put('/:id', protect, allow('creator'), updateTier)
router.delete('/:id', protect, allow('creator'), deleteTier)

module.exports = router
