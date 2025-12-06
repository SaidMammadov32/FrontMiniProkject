let currentPage = 0;
let allShows = [];
let filteredShows = [];
const showsPerPage = 12;

const showsContainer = document.getElementById('showsContainer');
const loadMoreBtn = document.getElementById('loadMoreBtn');
const searchInput = document.getElementById('searchInput');
const genreFilter = document.getElementById('genreFilter');
const noResults = document.getElementById('noResults');

async function fetchShows() {
    const res = await fetch('https://api.tvmaze.com/shows');
    allShows = await res.json();
    filteredShows = [...allShows];
    populateGenres();
    displayShows(true);
}

function populateGenres() {
    const genres = new Set();
    allShows.forEach(s => s.genres?.forEach(g => genres.add(g)));

    [...genres].sort().forEach(g => {
        const opt = document.createElement('option');
        opt.value = g;
        opt.textContent = g;
        genreFilter.appendChild(opt);
    });
}

function displayShows(reset = false) {
    if (reset) {
        currentPage = 0;
    }

    showsContainer.innerHTML = reset ? '' : showsContainer.innerHTML;

    const start = currentPage * showsPerPage;
    const end = start + showsPerPage;

    const list = filteredShows.slice(start, end);

    if (list.length === 0 && currentPage === 0) {
        noResults.classList.remove('d-none');
        loadMoreBtn.classList.add('d-none');
        return;
    }

    noResults.classList.add('d-none');

    list.forEach(show => showsContainer.appendChild(makeCard(show)));

    currentPage++;

    loadMoreBtn.classList.toggle('d-none', end >= filteredShows.length);
}

function makeCard(show) {
    const col = document.createElement('div');
    col.className = 'col-lg-3 col-md-4 col-sm-6';

    const img = show.image?.medium || 'https://www.invaluable.com/blog/wp-content/uploads/sites/77/2019/02/develop-film-hero-01.jpg';

    col.innerHTML = `
        <div class="card bg-secondary text-white h-100">
            <img src="${img}" class="card-img-top" alt="">
            <div class="card-body">
                <h5 class="card-title">${show.name}</h5>
                <p class="card-text small">${show.premiered?.split('-')[0] || 'N/A'}</p>
                <div>
                    ${show.genres.slice(0, 2).map(g => `<span class='badge text-bg-dark me-1'>${g}</span>`).join('')}
                </div>
            </div>
        </div>`;

    return col;
}

function filterShows() {
    const search = searchInput.value.toLowerCase();
    const genre = genreFilter.value;

    filteredShows = allShows.filter(s =>
        s.name.toLowerCase().includes(search) &&
        (!genre || s.genres.includes(genre))
    );

    displayShows(true);
}

loadMoreBtn.onclick = () => displayShows();
searchInput.oninput = filterShows;
genreFilter.onchange = filterShows;

fetchShows();
