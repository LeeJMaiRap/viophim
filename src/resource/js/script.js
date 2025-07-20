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

    // ... code click ra ngoài ...
});