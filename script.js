const API_BASE_URL = 'http://localhost:8000';

const elements = {
    booksList: document.getElementById('booksList'),
    authorsList: document.getElementById('authorsList'),
    publishersList: document.getElementById('publishersList'),
    genresList: document.getElementById('genresList')
};

document.getElementById('loadBooks').addEventListener('click', () => loadBooks());
document.getElementById('loadAuthors').addEventListener('click', () => loadAuthors());
document.getElementById('loadPublishers').addEventListener('click', () => loadPublishers());
document.getElementById('loadGenres').addEventListener('click', () => loadGenres());
document.getElementById('loadAll').addEventListener('click', () => loadAllData());

async function loadBooks() {
    showLoading(elements.booksList);
    try {
        const response = await fetch(`${API_BASE_URL}/books/`);
        if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
        const books = await response.json();
        displayBooks(books);
    } catch (error) {
        showError(elements.booksList, `Помилка завантаження книг: ${error.message}`);
    }
}

async function loadAuthors() {
    showLoading(elements.authorsList);
    try {
        const response = await fetch(`${API_BASE_URL}/authors/`);
        if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
        const authors = await response.json();
        displayAuthors(authors);
    } catch (error) {
        showError(elements.authorsList, `Помилка завантаження авторів: ${error.message}`);
    }
}

async function loadPublishers() {
    showLoading(elements.publishersList);
    try {
        const response = await fetch(`${API_BASE_URL}/publishers/`);
        if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
        const publishers = await response.json();
        displayPublishers(publishers);
    } catch (error) {
        showError(elements.publishersList, `Помилка завантаження видавництв: ${error.message}`);
    }
}

async function loadGenres() {
    showLoading(elements.genresList);
    try {
        const response = await fetch(`${API_BASE_URL}/genres/`);
        if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
        const genres = await response.json();
        displayGenres(genres);
    } catch (error) {
        showError(elements.genresList, `Помилка завантаження жанрів: ${error.message}`);
    }
}

async function loadAllData() {
    await loadBooks();
    await loadAuthors();
    await loadPublishers();
    await loadGenres();
}

function displayBooks(books) {
    if (books.length === 0) {
        elements.booksList.innerHTML = '<div class="empty">Книги не знайдено</div>';
        return;
    }

    elements.booksList.innerHTML = books.map(book => `
        <div class="book-card">
            <h3>${book.title}</h3>
            <div class="book-info">
                <p><strong>Автор:</strong> ${book.author || 'Невідомо'}</p>
                <p><strong>Видавництво:</strong> ${book.publisher || 'Невідомо'}</p>
                <p><strong>Жанр:</strong> ${book.genre || 'Невідомо'}</p>
                <p><strong>Опис:</strong> ${book.description || 'Опис відсутній'}</p>
                <p class="book-price"><strong>Ціна:</strong> ${book.price} грн</p>
            </div>
        </div>
    `).join('');
}

function displayAuthors(authors) {
    if (authors.length === 0) {
        elements.authorsList.innerHTML = '<div class="empty">Авторів не знайдено</div>';
        return;
    }

    elements.authorsList.innerHTML = authors.map(author => `
        <div class="author-card">
            <h3>${author.name}</h3>
            ${author.bio ? `<p><strong>Біографія:</strong> ${author.bio}</p>` : ''}
            ${author.book_count ? `<p><strong>Кількість книг:</strong> ${author.book_count}</p>` : ''}
        </div>
    `).join('');
}

function displayPublishers(publishers) {
    if (publishers.length === 0) {
        elements.publishersList.innerHTML = '<div class="empty">Видавництв не знайдено</div>';
        return;
    }

    elements.publishersList.innerHTML = publishers.map(publisher => `
        <div class="publisher-card">
            <h3>${publisher.name}</h3>
            ${publisher.address ? `<p><strong>Адреса:</strong> ${publisher.address}</p>` : ''}
        </div>
    `).join('');
}

function displayGenres(genres) {
    if (genres.length === 0) {
        elements.genresList.innerHTML = '<div class="empty">Жанрів не знайдено</div>';
        return;
    }

    elements.genresList.innerHTML = genres.map(genre => `
        <div class="genre-card">
            <h3>${genre.name}</h3>
        </div>
    `).join('');
}

function showLoading(element) {
    element.innerHTML = '<div class="loading">Завантаження...</div>';
}

function showError(element, message) {
    element.innerHTML = `<div class="error">${message}</div>`;
    console.error(message);
}
