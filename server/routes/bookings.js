const express = require('express')
const upload = require('../middleware/upload')
const { protect, allow } = require('../middleware/auth')
const {
  uploadImage,
  createIntent,
  confirmBooking,
  getMyBookings,
  getNotifications,
  reviewBooking,
  resubmitBooking,
} = require('../controllers/bookingController')

const router = express.Router()

router.post('/upload', protect, allow('sponsor'), upload.single('image'), uploadImage)
router.post('/intent', protect, allow('sponsor'), createIntent)
router.post('/confirm', protect, allow('sponsor'), confirmBooking)
router.get('/mine', protect, getMyBookings)
router.get('/notifications', protect, getNotifications)
router.put('/:id/review', protect, allow('creator'), reviewBooking)
router.put('/:id/resubmit', protect, allow('sponsor'), resubmitBooking)

module.exports = router
