const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

// Import Routes
const contactRoutes = require('./routes/contactRoutes');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Kết nối Database
mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log("✅ Đã kết nối MongoDB thành công!"))
    .catch((err) => console.log("❌ Lỗi kết nối:", err));

// --- ROUTES ---
// Mọi yêu cầu liên quan đến contact sẽ bắt đầu bằng /api/contacts
app.use('/api/contacts', contactRoutes);

app.get('/', (req, res) => {
    res.send('Server Project Cứu Hộ is Running...');
});

// Chạy server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`🚀 Server đang chạy tại http://localhost:${PORT}`);
});