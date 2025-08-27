// routes/userRoutes.js
const express = require('express');
const router = express.Router();
const { getAdminDashboard, getStudentDashboard } = require('../controllers/userController');
const { protect, authorize } = require('../middleware/authMiddleware');

router.get('/admin/dashboard', protect, authorize('admin'), getAdminDashboard);
router.get('/student/dashboard', protect, authorize('student'), getStudentDashboard);

module.exports = router;
