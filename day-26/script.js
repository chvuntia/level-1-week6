// Day 26 TODO: select the form, input, and feedback element.
const form = document.querySelector("#currency-form");
const input = document.querySelector("#currency-input");
const feedback = document.querySelector("#feedback");

form.addEventListener("submit", function(event) {
  event.preventDefault();

  const nickname = input.value.trim();

  if (nickname === "") {
    feedback.textContent = "Please enter a nickname before submitting.";
  } else {
    feedback.textContent = `Hello, ${nickname}! Welcome to our Chinese Currency Learning Activity!`;
  }
});

// TODO: register a submit listener on the form, not only a click listener.
// TODO: prevent default submission; read and trim the current input value.
// TODO: give useful blank/whitespace feedback or a fictional greeting.
// TODO: use textContent for the visible result. No completed answer is supplied.
