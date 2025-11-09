const checkBtn = document.getElementById("check");
const answerInput = document.getElementById("answer");
const bgm = document.getElementById("bgm"); // audio element

checkBtn.addEventListener("click", () => {
  const answer = answerInput.value.trim();
  const eq = document.querySelector(".equation");

  if (answer === "155") {
    // Play BGM immediately
    bgm.play();

    // Hide input and button instantly
    answerInput.style.display = "none";
    checkBtn.style.display = "none";

    // Replace equation with 155 in a span
    eq.innerHTML = `<p id="numberText" style="display:inline-block; font-size:50px; transition: all 3s ease;">155</p>`;
    const numberText = document.getElementById("numberText");

    // Force browser to register initial style
    numberText.getBoundingClientRect();

    // Single slow transition: adjust spacing/scale and change text
    // Single slow transition: adjust spacing/scale and change text
numberText.style.letterSpacing = "10px";
numberText.style.transform = "scale(1.1)";
setTimeout(() => {
  numberText.textContent = "I M155 U🥹";

  // Change the color
  numberText.style.color = "red"; // <-- change this to any color you want

  numberText.style.transform = "scale(1)";
  numberText.style.letterSpacing = "5px";
}, 0);

  } else {
    alert("Try again!");
  }
});

// Allow Enter key
answerInput.addEventListener("keyup", (e) => {
  if (e.key === "Enter") checkBtn.click();
});
