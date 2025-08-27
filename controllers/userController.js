// controllers/userController.js
exports.getAdminDashboard = (req, res) => {
  res.json({ message: 'Welcome to the Admin Dashboard' });
};

exports.getStudentDashboard = (req, res) => {
  res.json({ message: 'Welcome to the Student Dashboard' });
};
