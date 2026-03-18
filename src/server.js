// import package
const express = require('express');
const expressLayouts = require('express-ejs-layouts');
const morgan = require('morgan');
const path = require('path');
const mongose = require('mongoose');
const movies = require('../models/movies');
const connection = require('../models/connection');
const e = require('express');

const app = express();
const port = 3000;


// --- Config (Middleware) ---
app.use(expressLayouts);
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, '/resource/views'));
app.set('layout','layouts/main'); // Base layouts
app.use('/css', express.static(path.join(__dirname, '/resource/css')));
app.use('/js', express.static(path.join(__dirname, '/resource/js')));
app.use('/images', express.static(path.join(__dirname, '/public/images')));
app.use(express.static(path.join(__dirname,'public')));
//log
app.use(morgan('combined'));

app.listen(port, () => {
    console.log(`Server VioPhim đang chạy tại http://localhost:${port}`);
});

// --- ROUTES ---

// Route cho trang chủ - Lấy tất cả phim từ DB
app.get('/', (req, res) => {
    movies.find().sort({ createdAt: -1 }) // .sort({ createdAt: -1 }) để lấy phim mới nhất lên đầu
        .then(movies => {
            res.render('dashboard', { 
                pageTitle: 'VioPhim - Xem Phim Online',
                movies: movies 
            });
        })
        .catch(err => {
            console.log(err);
            res.send('Đã có lỗi xảy ra khi tải trang chủ.');
        });
});

// Route cho trang chi tiết phim ĐỘNG
app.get('/phim/:slug', (req, res) => {
    const slug = req.params.slug; // Lấy 'slug' từ URL
    movies.findOne({ slug: slug }) // Tìm phim có slug tương ứng trong DB
        .then(movie => {
            if (movie) {
                res.render('info', { 
                    pageTitle: 'My Love',
                    movie: movie // Truyền thông tin phim tìm được sang view
                });
            } else {
                res.status(500).send('500 - Không tìm thấy phim này!');
            }
        })
        .catch(err => {
            console.log(err);
            res.send('Đã có lỗi xảy ra khi tìm phim.');
        });
});

// API Endpoint cho Live Search
app.get('/api/search', (req, res) => {
    const query = req.query.q;
    
    if (!query) {
        // Nếu không có query, trả về một mảng rỗng
        return res.json([]);
    }

    // Tìm kiếm trong DB và giới hạn kết quả (ví dụ 5 phim) để không quá tải
    movies.find({ title: { $regex: new RegExp(query, 'i') } }).limit(5)
        .then(movies => {
            // Chỉ trả về dữ liệu dạng JSON, không render trang
            res.json(movies);
        })
        .catch(err => {
            console.log(err);
            res.status(500).json({ error: 'Lỗi server' });
        });
});

app.get('/testing',(req, res) =>{
    res.render('testing');
});