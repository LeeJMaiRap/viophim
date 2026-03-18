// trong file public/js/script.js
document.addEventListener('DOMContentLoaded', () => {
    
    const searchInput = document.getElementById('search-input');
    const searchResultsContainer = document.getElementById('search-results');
    const spinner = document.getElementById('search-spinner');
    
    if (!searchInput) return;

    searchInput.addEventListener('input', async () => {
        const query = searchInput.value.trim();

        if (query.length < 2) {
            searchResultsContainer.style.display = 'none';
            searchResultsContainer.innerHTML = '';
            return;
        }

        try {
            spinner.style.display = 'block';
            
            // ĐẢM BẢO URL CÓ DẤU "/" Ở ĐẦU
            const response = await fetch(`/api/search?q=${query}`);
            
            if (!response.ok) throw new Error('Network response was not ok.');
            
            const movies = await response.json();

            searchResultsContainer.innerHTML = ''; // Xóa kết quả cũ

            if (movies.length > 0) {
                movies.forEach(movie => {
                    const movieLinkElement = document.createElement('a');
                    movieLinkElement.classList.add('search-result-item');
                    movieLinkElement.href = `/phim/${movie.slug}`;
                    movieLinkElement.innerHTML = `
                        <img src="${movie.posterUrl}" alt="${movie.title}">
                        <span>${movie.title}</span>
                    `;
                    searchResultsContainer.appendChild(movieLinkElement);
                });
                searchResultsContainer.style.display = 'block';
            } else {
                searchResultsContainer.style.display = 'none';
            }
        } catch (error) {
            console.error('Lỗi khi tìm kiếm:', error);
            searchResultsContainer.style.display = 'none';
        } finally {
            spinner.style.display = 'none';
        }
    });

    const player = jwplayer('myPlayer').setup({
        file: 'E:\Downloads\ReStart1_ts',
        image: 'https://picsum.photos/800/450?random=1',
        title: 'Demo HLS Stream',
        width: '100%',
        aspectratio: '16:9',
        autostart: false,
        mute: false,
        hlsjs: {
            debug: true,
            bandwidth: {
                initial: 1500000 // 1.5Mbps
            }
        },
        primary: 'html5'
    });
    
    // Cập nhật trạng thái
    const statusEl = document.getElementById('playerStatus');
    const hlsUrlInput = document.getElementById('hlsUrl');
    const muteBtn = document.getElementById('muteBtn');
    
    player.on('ready', function() {
        statusEl.innerHTML = '<i class="fas fa-check-circle"></i> Trình phát đã sẵn sàng. Nhấn nút Phát để bắt đầu.';
    });
    
    player.on('play', function() {
        statusEl.innerHTML = `<i class="fas fa-play"></i> Đang phát: ${player.getPlaylistItem().title}`;
    });
    
    player.on('pause', function() {
        statusEl.innerHTML = '<i class="fas fa-pause"></i> Đã tạm dừng';
    });
    
    player.on('error', function(error) {
        statusEl.innerHTML = `<i class="fas fa-exclamation-triangle"></i> Lỗi: ${error.message || 'Không thể tải video'}`;
        console.error('Lỗi trình phát:', error);
    });
    
    player.on('buffer', function() {
        statusEl.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Đang tải video...';
    });
    
    player.on('mute', function(event) {
        muteBtn.innerHTML = event.mute ? 
            '<i class="fas fa-volume-mute"></i> Bật tiếng' : 
            '<i class="fas fa-volume-up"></i> Tắt tiếng';
    });
    
    // Xử lý các nút điều khiển
    document.getElementById('playBtn').addEventListener('click', function() {
        player.play();
    });
    
    document.getElementById('pauseBtn').addEventListener('click', function() {
        player.pause();
    });
    
    muteBtn.addEventListener('click', function() {
        player.setMute(!player.getMute());
    });
    
    document.getElementById('fullscreenBtn').addEventListener('click', function() {
        player.setFullscreen(true);
    });
    
    // Xử lý tải video từ URL
    document.getElementById('loadVideoBtn').addEventListener('click', function() {
        const videoUrl = hlsUrlInput.value.trim();
        
        if (!videoUrl) {
            statusEl.innerHTML = '<i class="fas fa-exclamation-circle"></i> Vui lòng nhập URL video';
            return;
        }
        
        if (!videoUrl.endsWith('.m3u8')) {
            statusEl.innerHTML = '<i class="fas fa-exclamation-circle"></i> URL phải là file .m3u8';
            return;
        }
        
        statusEl.innerHTML = '<i class="fas fa-sync fa-spin"></i> Đang tải video mới...';
        
        player.load([{
            file: videoUrl,
            title: 'Video tùy chỉnh',
            image: 'https://picsum.photos/800/450?random=' + Math.floor(Math.random() * 100)
        }]);
        
        player.play();
    });
    
    // Kiểm tra tính tương thích HLS
    if (!jwplayer().support.mse()) {
        statusEl.innerHTML = '<i class="fas fa-exclamation-triangle"></i> Trình duyệt không hỗ trợ Media Source Extensions (MSE). Vui lòng sử dụng Chrome, Firefox, Edge hoặc Safari mới nhất.';
    }
});