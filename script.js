function generateCode() {
  const idea = document.getElementById("idea").value.trim();
  const language = document.getElementById("language").value;
  const result = document.getElementById("result");
  const output = document.getElementById("output");

  if (!idea) {
    alert("Please describe what you want to create!");
    return;
  }

  result.style.display = "block";

  if (language === "Python") {
    output.textContent =
      "# Your idea: " + idea +
      "\n\n# AI code generation will be connected soon!";
  } else {
    output.textContent = "This language requires a Premium subscription.";
  }
}
