import { updateUserRole } from '../controllers/userController.js';

// Add route for updating user roles
router.put('/update-role', protect, requireRole(['Admin']), updateUserRole);