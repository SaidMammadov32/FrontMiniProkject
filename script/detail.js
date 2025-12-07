const urlParams = new URLSearchParams(window.location.search);
const showId = urlParams.get("id");

const detailContainer = document.getElementById("detailContainer");

async function fetchDetail() {
    const response = await fetch(`https://api.tvmaze.com/shows/${showId}`);
    const data = await response.json();
    renderDetail(data);
}

function renderDetail(show) {
    const image = show.image?.original || show.image?.medium || 'https://www.invaluable.com/blog/wp-content/uploads/sites/77/2019/02/develop-film-hero-01.jpg';

    detailContainer.innerHTML = `
        <div class="row g-4">

            <div class="col-md-4">
                <img src="${image}" class="img-fluid rounded shadow">
            </div>

            <div class="col-md-8">
                <h1 class="fw-bold mb-3">${show.name}</h1>

                <p><strong>Janr:</strong> ${show.genres.join(", ")}"</p>
                <p><strong>Language:</strong> ${show.language}</p>
                <p><strong>Status:</strong> ${show.status}</p>
                <p><strong>İl:</strong> ${show.premiered?.split('-')[0]}</p>
                <p><strong>Reytinq:</strong> ⭐ ${show.rating?.average}</p>

                <h4 class="mt-4">Summary:</h4>
                <p>${show.summary}</p>
            </div>

        </div>
    `;
}

fetchDetail();
