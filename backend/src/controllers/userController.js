// Add role-based access control
exports.updateUserRole = async (req, res) => {
  try {
    const { userId, role } = req.body;
    const validRoles = ['Admin', 'Instructor', 'Student', 'Invigilator'];

    if (!validRoles.includes(role)) {
      return res.status(400).json({ message: 'Invalid role' });
    }

    const user = await User.findByIdAndUpdate(userId, { role }, { new: true });

    res.status(200).json({ message: 'User role updated successfully', user });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Failed to update user role', error: error.message });
  }
};