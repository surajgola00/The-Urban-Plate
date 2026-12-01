const form = document.getElementById("reservation-form");
const dateInput = document.getElementById("date");

const today = new Date();
dateInput.min = [
  today.getFullYear(),
  String(today.getMonth() + 1).padStart(2, "0"),
  String(today.getDate()).padStart(2, "0")
].join("-");

form.addEventListener("submit", function (event) {
  event.preventDefault();
  document.getElementById("form-message").textContent =
    "This is a demo form. Your request was not sent and no table was booked.";
  form.reset();
  dateInput.min = [
    today.getFullYear(),
    String(today.getMonth() + 1).padStart(2, "0"),
    String(today.getDate()).padStart(2, "0")
  ].join("-");
});
