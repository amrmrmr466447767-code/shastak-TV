const allMovies = [
    { title: "جوكر", category: "دراما", rating: 8.4, img: "https://images.unsplash.com/photo-1594909122845-11baa439b7bf?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80" },
    { title: "بين النجوم", category: "خيال علمي", rating: 8.6, img: "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80" },
    { title: "ماد ماكس", category: "أكشن", rating: 8.1, img: "https://images.unsplash.com/photo-1509248961158-e54f6934749c?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80" },
    { title: "رجل الرماد", category: "دراما", rating: 7.5, img: "https://images.unsplash.com/photo-1533928298208-27ff66555d8d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80" },
    { title: "المنتقمون", category: "أكشن", rating: 8.0, img: "https://images.unsplash.com/photo-1568832359672-e36cf5d74f54?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80" }
];

function displayMovies(movies) {
    const grid = document.getElementById('movieGrid');
    grid.innerHTML = movies.map(movie => `
        <div class="movie-card">
            <img src="${movie.img}" alt="${movie.title}">
            <div class="movie-info">
                <h3>${movie.title}</h3>
                <div class="rating"><i class="fas fa-star"></i> ${movie.rating}</div>
                <p style="font-size: 12px; color: #888;">${movie.category}</p>
            </div>
        </div>
    `).join('');
}

// البحث عن الأفلام
function searchMovies() {
    const term = document.getElementById('searchInput').value.toLowerCase();
    const filtered = allMovies.filter(m => m.title.toLowerCase().includes(term));
    displayMovies(filtered);
}

// الفلترة حسب التصنيف
function filterMovies(cat) {
    // تغيير شكل الزر النشط
    const btns = document.querySelectorAll('.categories button');
    btns.forEach(b => b.classList.remove('active'));
    event.target.classList.add('active');

    if (cat === 'الكل') {
        displayMovies(allMovies);
    } else {
        const filtered = allMovies.filter(m => m.category === cat);
        displayMovies(filtered);
    }
}

// العرض الأولي
displayMovies(allMovies);