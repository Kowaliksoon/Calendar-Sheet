const fireworksCanvas = document.getElementById("fireworksCanvas");
const fctx = fireworksCanvas.getContext("2d");

function resizeFireworksCanvas() {
	fireworksCanvas.width = window.innerWidth;
	fireworksCanvas.height = window.innerHeight;
}
resizeFireworksCanvas();
window.addEventListener("resize", resizeFireworksCanvas);

function startFireworks() {
	let rockets = [];
	let particles = [];

	class Rocket {
		constructor() {
			this.x = Math.random() * fireworksCanvas.width;
			this.y = fireworksCanvas.height;

			this.vx = (Math.random() - 0.5) * 4;
			this.vy = -(3 + Math.random() * 3);
			this.color = "hsl(" + Math.random() * 360 + ", 100%, 60%)";
		}

		update() {
			this.x += this.vx;
			this.y += this.vy;

			this.vy += 0.02;
		}

		draw() {
			fctx.fillStyle = this.color;
			fctx.fillRect(this.x, this.y, 4, 4);
		}

		shouldExplode() {
			return this.vy >= -0.5;
		}
	}

	class Particle {
		constructor(x, y, color) {
			this.x = x;
			this.y = y;

			const angle = Math.random() * Math.PI * 2;
			const speed = Math.random() * 4 + 1;

			this.vx = Math.cos(angle) * speed;
			this.vy = Math.sin(angle) * speed;

			this.life = 60 + Math.random() * 40; // czas życia
			this.color = color;
		}

		update() {
			this.x += this.vx;
			this.y += this.vy;

			this.vy += 0.05; // grawitacja
			this.vx *= 0.98; // tarcie
			this.vy *= 0.98;

			this.life--;
		}

		draw() {
			fctx.fillStyle = this.color;
			fctx.fillRect(this.x, this.y, 4, 4);
		}
	}

	function loop() {
		fctx.fillStyle = "rgba(0, 0, 0, 0.2)";
		fctx.fillRect(0, 0, fireworksCanvas.width, fireworksCanvas.height);

		if (Math.random() < 0.03) {
			rockets.push(new Rocket());
		}
		for (let i = rockets.length - 1; i >= 0; i--) {
			const r = rockets[i];
			r.update();
			r.draw();

			if (r.shouldExplode()) {
				for (let j = 0; j < 300; j++) {
					particles.push(new Particle(r.x, r.y, r.color));
				}
				rockets.splice(i, 1);
			}
		}

		for (let i = particles.length - 1; i >= 0; i--) {
			const p = particles[i];
			p.update();
			p.draw();

			if (p.life <= 0) {
				particles.splice(i, 1);
			}
		}

		requestAnimationFrame(loop);
	}

	loop();
}

let todaysDate = new Date();
let date = todaysDate.getDate();
let year = todaysDate.getFullYear();

let month = todaysDate.getMonth();
switch (month) {
	case 0:
		month = "Styczeń";
		break;
	case 1:
		month = "Luty";
		break;
	case 2:
		month = "Marzec";
		break;
	case 3:
		month = "Kwiecień";
		break;
	case 4:
		month = "Maj";
		break;
	case 5:
		month = "Czerwiec";
		break;
	case 6:
		month = "Lipiec";
		break;
	case 7:
		month = "Sierpień";
		break;
	case 8:
		month = "Wrzesień";
		break;
	case 9:
		month = "Październik";
		break;
	case 10:
		month = "Listopad";
		break;
	case 11:
		month = "Grudzień";
		break;

	default:
		break;
}

let day = todaysDate.getDay();

switch (day) {
	case 1:
		day = "Poniedziałek";
		break;
	case 2:
		day = "Wtorek";
		break;
	case 3:
		day = "Środa";
		break;
	case 4:
		day = "Czwartek";
		break;
	case 5:
		day = "Piątek";
		break;
	case 6:
		day = "Sobota";
		break;
	case 0:
		day = "Niedziela";
		break;

	default:
		break;
}

let monthAndYearBlock = document.getElementById("monthAndYearBlock");
monthAndYearBlock.innerHTML = month + " " + year;

let dateBlock = document.getElementById("dateBlock");
dateBlock.innerHTML = date;

let dayOfWeekBlock = document.getElementById("dayOfWeekBlock");
dayOfWeekBlock.innerHTML = day;
if (day == "Niedziela") {
	dayOfWeekBlock.style.color = "red";
	dateBlock.style.color = "red";
}

if (month == "Grudzień" || month == "Styczeń" || month == "Luty") {
	document.body.style.backgroundImage = "url(Photos/Winter.jpg)";
} else if (month == "Marzec" || month == "Kwiecień" || month == "Maj") {
	document.body.style.backgroundImage = "url(Photos/Spring.jpg)";
} else if (month == "Czerwiec" || month == "Lipiec" || month == "Sierpień") {
	document.body.style.backgroundImage = "url(Photos/Summer.webp)";
} else if (
	month == "Wrzesień" ||
	month == "Październik" ||
	month == "Listopad"
) {
	document.body.style.backgroundImage = "url(Photos/Autumn.jpg)";
}

let newYearsEve = new Date(year, 11, 31);
let toNewYearsEve = Date.parse(newYearsEve) - Date.parse(todaysDate);
toNewYearsEve = Math.ceil(toNewYearsEve / 1000 / 3600 / 24);

let countdownToNewYearsEveBlock = document.getElementById(
	"countdownToNewYearsEveBlock"
);
if (
	todaysDate.getFullYear() === newYearsEve.getFullYear() &&
	todaysDate.getMonth() === newYearsEve.getMonth() &&
	todaysDate.getDate() === newYearsEve.getDate()
) {
	countdownToNewYearsEveBlock.innerHTML = "Dzisiaj mamy sylwestra!";
	document.body.style.backgroundImage = "none";
	fireworksCanvas.style.display = "block";
	startFireworks();
} else {
	if (toNewYearsEve != 1) {
		countdownToNewYearsEveBlock.innerHTML =
			"Do sylwestra zostało: " + toNewYearsEve + " dni!";
	} else {
		countdownToNewYearsEveBlock.innerHTML =
			"Do sylwestra został: " + toNewYearsEve + " dzień!";
	}

	if (toNewYearsEve == 2 || toNewYearsEve == 3 || toNewYearsEve == 4) {
		countdownToNewYearsEveBlock.innerHTML =
			"Do sylwestra zostały: " + toNewYearsEve + " dni!";
	}
}
