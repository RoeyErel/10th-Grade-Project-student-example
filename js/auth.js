function getUsers() {
	return JSON.parse(localStorage.getItem('users')) || [];
}

function saveUsers(users) {
	localStorage.setItem('users', JSON.stringify(users));
}

function getCurrentUser() {
	return JSON.parse(localStorage.getItem('currentUser'));
}

function setCurrentUser(user) {
	localStorage.setItem('currentUser', JSON.stringify(user));
}

function logout() {
	localStorage.removeItem('currentUser');
	window.location.href = 'login.html';
}

function requireLogin() {
	const currentUser = getCurrentUser();
	if (!currentUser) {
		window.location.href = 'login.html';
	}
}

function redirectIfLoggedIn() {
	const currentUser = getCurrentUser();
	if (currentUser) {
		window.location.href = 'index.html';
	}
}
