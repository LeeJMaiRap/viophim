const mongoose = require('mongoose');
const Schema = mongoose.Schema;

// Định nghĩa cấu trúc của một document 'Movie'
const movieSchema = new Schema({
    title: { type: String, required: true },    // Bắt buộc phải có tên
    description: { type: String, required: true },  // Bắt buộc phải có mô tả
    posterUrl: { type: String, required: true },    // Bắt buộc phải có ảnh poster
    slug: { type: String, required: true, unique: true },   // 'slug' phải là duy nhất, không phim nào được trùng

    director: { type: String }, // Đạo diễn là một chuỗi
    genres: [String] // Thể loại là một mảng các chuỗi
}, { timestamps: true }); // Tự động thêm trường 'createdAt' và 'updatedAt'

// Tạo model từ schema đã định nghĩa
const Movie = mongoose.model('Movie', movieSchema);

// Xuất model ra để các file khác có thể dùng
module.exports = Movie;
