const mongoose = require('mongoose');

// Định nghĩa cấu trúc cho một địa điểm cứu hộ
const ContactSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true // Tự động xóa khoảng trắng thừa
    },
    phone: {
        type: String,
        required: true
    },
    type: {
        type: String,
        enum: ['YTE', 'PCCC', 'CONGAN', 'CUUHO_GIAOTHONG', 'TINH_NGUYEN'], // Chỉ cho phép các loại này
        default: 'YTE'
    },
    address: {
        province: String, // Tỉnh/TP
        district: String, // Quận/Huyện
        ward: String,     // Phường/Xã
        detail: String    // Số nhà, tên đường
    },
    // Quan trọng: Tọa độ để sau này tính khoảng cách gần nhất
    location: {
        type: {
            type: String,
            enum: ['Point'],
            default: 'Point'
        },
        coordinates: {
            type: [Number], // [Kinh độ, Vĩ độ] - Lưu ý: Mongo lưu Longitude trước Latitude
            required: true
        }
    },
    isVerified: {
        type: Boolean,
        default: true
    }
}, { timestamps: true }); // Tự động tạo trường createdAt, updatedAt

// Tạo index 2dsphere để giúp tìm kiếm theo vị trí địa lý (quan trọng cho App sau này)
ContactSchema.index({ location: '2dsphere' });

module.exports = mongoose.model('Contact', ContactSchema);