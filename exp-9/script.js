const destinationContainer = document.getElementById("destinations");
const loadBtn = document.getElementById("loadBtn");

// Async function using await
async function fetchDestinations() {
  destinationContainer.innerHTML = "<p>Loading destinations...</p>";

  try {
    const response = await fetch(
      "https://jsonplaceholder.typicode.com/posts?_limit=6"
    );
    const destinations = await response.json();

    displayDestinations(destinations);

    // Promise chaining example
    fetchExtraDetails(destinations[0].id)
      .then(details => {
        console.log("Extra travel details loaded:", details);
      })
      .catch(error => console.error(error));

  } catch (error) {
    destinationContainer.innerHTML = "<p>Failed to load data.</p>";
  }
}

// Promise-based function
function fetchExtraDetails(id) {
  return fetch(`https://jsonplaceholder.typicode.com/comments?postId=${id}`)
    .then(response => response.json())
    .then(data => {
      return {
        reviews: data.length
      };
    });
}

// DOM manipulation
function displayDestinations(destinations) {
  destinationContainer.innerHTML = "";

  destinations.forEach(destination => {
    const card = document.createElement("div");
    card.className = "card";

    card.innerHTML = `
      <h3>Destination ${destination.id}</h3>
      <p>${destination.title}</p>
    `;

    destinationContainer.appendChild(card);
  });
}

// Event
loadBtn.addEventListener("click", fetchDestinations);
