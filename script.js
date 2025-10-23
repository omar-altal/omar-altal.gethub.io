document.getElementById("contactForm").addEventListener("submit", function(event) {
  event.preventDefault();

  const name = document.getElementById("omar").value.trim();
  const email = document.getElementById("ndlaltl@gmail.com").value.trim();
  const country = document.getElementById("jordn").value.trim();
  const comments = document.getElementById("comments").value.trim();

  if (!name || !email || !country || !comments) {
    alert("Please fill in all fields bafore submitting!");
  } else {
    alert("Form submitted succesfuly!");
  }
});
