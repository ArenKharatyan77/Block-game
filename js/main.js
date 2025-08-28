document.addEventListener("DOMContentLoaded", function () {
  let timer = 2500; 
  let gameTime;
  let gameActive = true;
  let wrongAttempts = 0; 

  const container = document.querySelector(".container");
  const scoreDisplay = document.getElementById("score-display");

  let currentScore = 0; 
  scoreDisplay.textContent = currentScore;

  function startGameLoop() {
    gameTime = setInterval(function () {
      if (!gameActive) return;

      const previousHighlight = document.querySelector(".background_color");
      if (previousHighlight) {
        previousHighlight.classList.remove("background_color");
      }

      const random = 1 + Math.floor(Math.random() * 9);
      const targetBox = document.getElementById("block" + random);
      targetBox.classList.add("background_color");
    }, timer);
  }

  const boxes = document.querySelectorAll(".box");
  boxes.forEach(function (box) {
    box.addEventListener("click", function () {
      if (!gameActive) return;

      const highlightedBox = document.querySelector(".background_color");

      if (box === highlightedBox) {
        currentScore++;
        box.classList.add("success-click");
        setTimeout(() => box.classList.remove("success-click"), 300);

        scoreDisplay.textContent = currentScore;
      } else {
        currentScore--;
        wrongAttempts++; 
        box.classList.add("error-click");
        setTimeout(() => box.classList.remove("error-click"), 300);

        scoreDisplay.textContent = currentScore;

        if (wrongAttempts >= 20) {
          gameActive = false;
          clearInterval(gameTime);
          setTimeout(() => {
            alert("Game Over! Ты сделал 20 ошибок. Финальный счёт: " + currentScore);
          }, 100);
          return;
        }
      }

      timer = Math.max(200, timer - 50); 
      clearInterval(gameTime);
      startGameLoop();
    });
  });

  startGameLoop();

  window.addEventListener("blur", function () {
    clearInterval(gameTime);
  });

  window.addEventListener("focus", function () {
    if (gameActive) {
      startGameLoop();
    }
  });
});
