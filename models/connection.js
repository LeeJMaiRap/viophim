// --- KẾT NỐI DATABASE ---
const mongoose = require('mongoose');

const dbURI = 'mongodb+srv://khanhnguyen31012000:F3IJ6igSlfLw2qti@cluster0.usrefon.mongodb.net/movies?retryWrites=true&w=majority&appName=Cluster0';

mongoose.connect(dbURI)
    .then((result) => {
        console.log('Kết nối tới MongoDB thành công!');
    })
    .catch((err) => console.log(err));