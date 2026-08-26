const form = document.getElementById("contact-form");
const status = document.getElementById("form-status");

form.addEventListener("submit", function (event) {
  event.preventDefault();

  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const message = document.getElementById("message").value;

  if (!name || !email || !message) {
    status.textContent = "Please complete all fields.";
    status.style.color = "red";
    return;
  }

  status.textContent = "Thanks! Your message has been sent.";
  status.style.color = "green";
});
