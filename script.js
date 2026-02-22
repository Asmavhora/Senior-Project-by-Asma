const destinations = document.querySelectorAll(".destinations li");
const speedButtons = document.querySelectorAll(".speed");
const navigateBtn = document.getElementById("navigateBtn");
const car = document.getElementById("car");
const statusText = document.getElementById("status");

const distanceText = document.getElementById("distance");
const speedText = document.getElementById("speed");
const timeText = document.getElementById("time");

let selectedDestination = "Airport";
let selectedSpeed = 60; // default speed

// Destination Data (position + distance)
const locations = {
  "Airport": { top: 500, distance: 15 },
  "Hospital": { top: 80, left: 100, distance: 8 },
  "Shopping Mall": { top: 250, left: 600, distance: 12 },
  "Restaurant": { top: 300, left: 200, distance: 5 },
  "EWU": { top: 420, left: 450, distance: 10 },
  "AMC": { top: 150, left: 700, distance: 20 }
};

// Select destination
destinations.forEach(item => {
  item.addEventListener("click", () => {
    destinations.forEach(d => d.classList.remove("active"));
    item.classList.add("active");
    selectedDestination = item.dataset.dest;
  });
});

// Select speed
speedButtons.forEach(button => {
  button.addEventListener("click", () => {
    speedButtons.forEach(b => b.classList.remove("active"));
    button.classList.add("active");
    selectedSpeed = parseInt(button.dataset.speed);
    speedText.textContent = selectedSpeed;
  });
});

// Navigate
navigateBtn.addEventListener("click", () => {

  const destination = locations[selectedDestination];

  const distance = destination.distance;
  const timeHours = distance / selectedSpeed;
  const timeMinutes = (timeHours * 60).toFixed(1);

  // Update info
  distanceText.textContent = distance;
  timeText.textContent = timeMinutes;

  statusText.textContent = "🚗 Navigating...";

  // Animation duration based on calculated time
  car.style.transitionDuration = timeMinutes + "s";

  car.style.top = destination.top + "px";
  car.style.left = destination.left + "px";

  setTimeout(() => {
    statusText.textContent = "🎉 Destination Reached!";
  }, timeMinutes * 1000);
});