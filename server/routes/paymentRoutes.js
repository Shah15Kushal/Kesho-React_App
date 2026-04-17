const express = require('express');
const router = express.Router();

// @route   POST api/payment
// @desc    Mock Payment API
// @access  Public
router.post('/', (req, res) => {
    const { amount } = req.body;

    if (!amount || isNaN(amount)) {
        return res.status(400).json({ success: false, message: 'Invalid payment amount' });
    }

    if (amount > 0) {
        return res.json({ success: true, message: 'Payment successful', transactionId: `txn_${Date.now()}` });
    } else {
        return res.status(400).json({ success: false, message: 'Payment failed due to invalid amount' });
    }
});

module.exports = router;
