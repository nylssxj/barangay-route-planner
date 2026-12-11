const roads = {
  "Naic Municipal Hall": {
    "Naic Public Market": 0.8,
    "Naic Town Plaza": 1.1,
    "Barangay Labac": 4.8,
    "Barangay Bucana Malaki": 3.1,
    "Barangay Halang": 5.3

  },
  "Naic Public Market": {
    "Naic Municipal Hall": 0.8,
    "Naic Town Plaza": 1.0,
    "Barangay Labac": 4.8,
    "Barangay Bucana Malaki": 3.0,
    "Barangay Halang": 5.4

  },
  "Naic Town Plaza": {
    "Naic Municipal Hall": 1.1,
    "Naic Public Market": 1.0,
    "Barangay Labac": 3.8,
    "Barangay Bucana Malaki": 2.0,
    "Barangay Halang": 5.3
  },
  "Barangay Labac": {
    "Naic Municipal Hall": 4.5,
    "Naic Public Market": 4.4,
    "Naic Town Plaza": 3.8,
    "Barangay Bucana Malaki": 3.1,
    "Barangay Halang": 8.6
  },
  "Barangay Bucana Malaki": {
    "Naic Municipal Hall": 2.7,
    "Naic Public Market": 2.7,
    "Naic Town Plaza": 1.7,
    "Barangay Labac": 3.1,
    "Barangay Halang": 6.8
  },
  "Barangay Halang": {
    "Naic Municipal Hall": 5.3,
    "Naic Public Market": 5.4,
    "Naic Town Plaza": 5.2,
    "Barangay Labac": 8.5,
    "Barangay Bucana Malaki": 6.8
  }
};


const startSelect = document.getElementById("start");
const destinationSelect = document.getElementById("destination");
const findRouteButton = document.getElementById("findRoute");
const result = document.getElementById("result");


const places = Object.keys(roads);

places.forEach(place => {
  startSelect.add(new Option(place, place));
  destinationSelect.add(new Option(place, place));
});


function findShortestRoute(start, destination) {

  const distances = {};
  const previous = {};
  const unvisited = new Set(places);

  places.forEach(place => {
    distances[place] = Infinity;
    previous[place] = null;
  });

  distances[start] = 0;

  while (unvisited.size > 0) {

    let current = null;

    for (const place of unvisited) {
      if (
        current === null ||
        distances[place] < distances[current]
      ) {
        current = place;
      }
    }

    if (current === null || distances[current] === Infinity) {
      break;
    }

    if (current === destination) {
      break;
    }

    unvisited.delete(current);

    for (const neighbor in roads[current]) {

      if (!unvisited.has(neighbor)) continue;

      const newDistance =
        distances[current] + roads[current][neighbor];

      if (newDistance < distances[neighbor]) {
        distances[neighbor] = newDistance;
        previous[neighbor] = current;
      }
    }
  }

  
  const path = [];
  let current = destination;

  while (current !== null) {
    path.unshift(current);
    current = previous[current];
  }

  if (distances[destination] === Infinity) {
    return null;
  }

  return {
    path: path,
    distance: distances[destination]
  };
}


findRouteButton.addEventListener("click", () => {

  const start = startSelect.value;
  const destination = destinationSelect.value;

  if (start === destination) {
    result.innerHTML =
      "Please select two different locations.";
    return;
  }

  const route = findShortestRoute(start, destination);

  if (!route) {
    result.innerHTML = "No available route found.";
    return;
  }

  result.innerHTML = `
    <h3>Shortest Route Found!</h3>

    <p><strong>Starting Point:</strong><br>
    ${start}</p>

    <p><strong>Destination:</strong><br>
    ${destination}</p>

    <p><strong>Route:</strong><br>
    ${route.path.join(" → ")}</p>

    <p><strong>Total Distance:</strong><br>
    ${route.distance.toFixed(1)} km</p>
  `;
});