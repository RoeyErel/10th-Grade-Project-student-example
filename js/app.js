const defaultMovies = [
	{ name: "Harry Potter and the Sorcerer's Stone", year: 2001, genre: 'Fantasy' },
	{ name: 'The Lord of the Rings: The Fellowship of the Ring', year: 2001, genre: 'Fantasy' },
	{ name: 'Percy Jackson & the Olympians: The Lightning Thief', year: 2010, genre: 'Fantasy' },

	{ name: 'Spider-Man: Homecoming', year: 2017, genre: 'Action' },
	{ name: 'Black Panther', year: 2018, genre: 'Action' },
	{ name: 'Guardians of the Galaxy', year: 2014, genre: 'Action' },

	{ name: 'Frozen', year: 2013, genre: 'Animation' },
	{ name: 'Toy Story', year: 1995, genre: 'Animation' },
	{ name: 'Shrek', year: 2001, genre: 'Animation' },

	{ name: 'The Karate Kid', year: 2010, genre: 'Drama' },
	{ name: 'Wonder', year: 2017, genre: 'Drama' },
	{ name: 'The Pursuit of Happyness', year: 2006, genre: 'Drama' },

	{ name: 'Back to the Future', year: 1985, genre: 'Science Fiction' },
	{ name: 'Jurassic Park', year: 1993, genre: 'Science Fiction' },
	{ name: 'E.T. the Extra-Terrestrial', year: 1982, genre: 'Science Fiction' }
];

function getMovies() {
	return JSON.parse(localStorage.getItem('movies')) || defaultMovies;
}

function saveMovies(movies) {
	localStorage.setItem('movies', JSON.stringify(movies));
}

function renderMoviesList(elementId) {
	const movies = getMovies();
	const container = document.getElementById(elementId);

	if (!container) return;

	container.innerHTML = '';

	for (let i = 0; i < movies.length; i++) {
		container.innerHTML += `
            <div class="card">
                <h3>${movies[i].name}</h3>
                <p>Year: ${movies[i].year}</p>
                <p>Genre: ${movies[i].genre}</p>
            </div>
        `;
	}
}

function renderMoviesByCategory(elementId) {
	const movies = getMovies();
	const container = document.getElementById(elementId);

	if (!container) return;

	container.innerHTML = '';

	const categories = {};

	for (let i = 0; i < movies.length; i++) {
		const movie = movies[i];

		if (!categories[movie.genre]) {
			categories[movie.genre] = [];
		}

		categories[movie.genre].push(movie);
	}

	for (const genre in categories) {
		container.innerHTML += `<h2>${genre}</h2>`;

		for (let i = 0; i < categories[genre].length; i++) {
			const movie = categories[genre][i];

			container.innerHTML += `
                <div class="card">
                    <h3>${movie.name}</h3>
                    <p>Year: ${movie.year}</p>
                    <p>Genre: ${movie.genre}</p>
                </div>
            `;
		}
	}
}

function addMovie(name, year, genre) {
	const movies = getMovies();
	movies.push({ name, year, genre });
	saveMovies(movies);
}

function renderMovieSelect(selectId) {
	const movies = getMovies();
	const select = document.getElementById(selectId);

	if (!select) return;

	select.innerHTML = `<option value="">בחר סרט</option>`;

	for (let i = 0; i < movies.length; i++) {
		select.innerHTML += `<option value="${i}">${movies[i].name}</option>`;
	}
}

function showMovieDetails(selectId, outputId) {
	const select = document.getElementById(selectId);
	const output = document.getElementById(outputId);
	const movies = getMovies();

	if (select.value === '') {
		output.innerHTML = '<p>לא נבחר סרט.</p>';
		return;
	}

	const movie = movies[select.value];

	output.innerHTML = `
        <div class="card">
            <h3>${movie.name}</h3>
            <p>Year: ${movie.year}</p>
            <p>Genre: ${movie.genre}</p>
        </div>
    `;
}
