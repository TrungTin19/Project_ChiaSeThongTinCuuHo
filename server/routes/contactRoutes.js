// server/routes/contactRoutes.js
const express = require('express');
const router = express.Router();
const contactController = require('../controllers/contactController');

// Định nghĩa các đường dẫn
router.get('/', contactController.getContacts);     // Lấy danh sách
router.post('/', contactController.createContact);  // Tạo mới
router.put('/:id', contactController.updateContact); // Sửa (cần ID)
router.delete('/:id', contactController.deleteContact); // Xóa (cần ID)

module.exports = router;