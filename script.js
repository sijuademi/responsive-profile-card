"use-strict";

function updateTime() {
	const timeElement = document.querySelector('[data-testid="test-user-time"]');
	const now = Date.now();
	timeElement.textContent = now;
}

updateTime();

setInterval(updateTime, 1000);
