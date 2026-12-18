const Booking = require('../models/Booking')

// GET /api/track/:bookingId  (public tracking link: count the click, then send the visitor on)
exports.trackClick = async (req, res) => {
  const booking = await Booking.findByIdAndUpdate(req.params.bookingId, { $inc: { clicks: 1 } }, { new: true })
  if (!booking) return res.status(404).json({ message: 'Tracking link not found.' })
  res.redirect(302, booking.targetUrl)
}
