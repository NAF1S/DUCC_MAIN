const menuBtn = document.getElementById("menuBtn");
const mobileNav = document.getElementById("mobileNav");
const yearEl = document.getElementById("year");
const ratingTableBody = document.getElementById("ratingTableBody");
const ratingStatus = document.getElementById("ratingStatus");
const ratingLinks = document.querySelectorAll('a[href="#rating"]');

const apiBase = window.location.protocol.startsWith("http") ? "" : "http://127.0.0.1:8000";

let ratingsLoaded = false;

function getRatingValue(value) {
	if (value === null || value === undefined) {
		return "N/A";
	}
	return String(value);
}

function renderRatings(players) {
	if (!ratingTableBody) {
		return;
	}

	ratingTableBody.innerHTML = "";

	players.forEach((player) => {
		const row = document.createElement("tr");
		row.innerHTML = `
			<td>${player.name ?? "Unknown"}</td>
			<td>${getRatingValue(player.chesscom_rating)}</td>
			<td>${getRatingValue(player.lichess_rating)}</td>
		`;
		ratingTableBody.appendChild(row);
	});
}

async function loadAllRatings() {
	if (!ratingTableBody || !ratingStatus || ratingsLoaded) {
		return;
	}

	ratingStatus.textContent = "Loading player ratings...";

	try {
		const response = await fetch(`${apiBase}/player`);
		if (!response.ok) {
			throw new Error("Failed to load players");
		}

		const players = await response.json();
		if (!Array.isArray(players) || players.length === 0) {
			ratingStatus.textContent = "No players found.";
			return;
		}

		renderRatings(players);
		ratingStatus.textContent = "Showing all player ratings.";
		ratingsLoaded = true;
	} catch (error) {
		ratingStatus.textContent = "Could not load ratings. Please try again.";
	}
}

if (yearEl) {
	yearEl.textContent = new Date().getFullYear();
}

if (menuBtn && mobileNav) {
	menuBtn.addEventListener("click", () => {
		const isOpen = mobileNav.classList.toggle("open");
		menuBtn.setAttribute("aria-expanded", String(isOpen));
	});

	mobileNav.querySelectorAll("a").forEach((link) => {
		link.addEventListener("click", () => {
			mobileNav.classList.remove("open");
			menuBtn.setAttribute("aria-expanded", "false");
		});
	});
}

ratingLinks.forEach((link) => {
	link.addEventListener("click", () => {
		loadAllRatings();
	});
});
