function generateGreeting() {
  const name = document.getElementById("name").value;
  const mood = document.getElementById("mood").value;
  const messageDiv = document.getElementById("message");

  const hour = new Date().getHours();
  let timeGreeting = "";

  // Time-based condition
  if (hour < 12) {
    timeGreeting = "Good Morning";
  } else if (hour < 18) {
    timeGreeting = "Good Afternoon";
  } else {
    timeGreeting = "Good Evening";
  }

  // Mood-based condition
  let moodMessage = "";
  if (mood === "happy") {
    moodMessage = "Keep smiling!";
  } else if (mood === "sad") {
    moodMessage = "Hope things get better.";
  } else if (mood === "excited") {
    moodMessage = "That’s awesome!";
  }

  if (name === "" || mood === "") {
    messageDiv.textContent = "Please enter your name and mood.";
  } else {
    messageDiv.textContent =
      `${timeGreeting}, ${name}! 👋 ${moodMessage}`;
  }

  // Show message with animation
  messageDiv.classList.add("show", "animate");

  // Restart animation on next click
  setTimeout(() => {
    messageDiv.classList.remove("animate");
  }, 600);
}
