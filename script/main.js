fetch("https://api.tvmaze.com/shows")
    .then(res => res.json())
    .then(data => {

        document.querySelector(".cards").innerHTML = data.map(show => `
            <div class="card mb-3" style="max-width: 540px;">
              <div class="row g-0">
                <div class="col-md-4">
                  <img src="${show.image?.medium || ''}" class="img-fluid rounded-start" alt="${show.name}">
                </div>
                <div class="col-md-8">
                  <div class="card-body">
                    <h5 class="card-title">${show.name}</h5>
                    <p class="card-text">${show.summary}</p>
                    <p class="card-text"><small class="text-body-secondary">Premiered: ${show.premiered}</small></p>
                  </div>
                </div>
              </div>
            </div>
        `).join("");

        console.log(data);
    })
    .catch(err => console.error(err));
