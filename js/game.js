

document.addEventListener("DOMContentLoaded", () => {
  setupHiddenHeart();
  setupLoveQuiz();
  setupMemoryMatch();
});

/* ----------------------------
   GAME 1: Find the Hidden Heart
   ---------------------------- */
function setupHiddenHeart() {
  const section = document.querySelector("#hidden-heart");
  if (!section) return;

  const tiles = Array.from(section.querySelectorAll(".tileGrid .tile"));
  const resetBtn = Array.from(section.querySelectorAll("button"))
    .find((b) => b.textContent.trim().toLowerCase() === "reset");
  const message = section.querySelector(".gameMessage");

  if (!tiles.length) return;

  let heartIndex = pickRandomIndex(tiles.length);
  let found = false;

  tiles.forEach((tile, idx) => {
    tile.textContent = "?";
    tile.disabled = false;
    tile.dataset.revealed = "false";

    tile.addEventListener("click", () => {
      if (found) return;
      if (tile.dataset.revealed === "true") return;

      tile.dataset.revealed = "true";

      if (idx === heartIndex) {
        tile.textContent = "❤";
        found = true;

        tiles.forEach((t) => (t.disabled = true));
        if (message) message.textContent = "You found the heart! ❤";
      } else {
        tile.textContent = "💙";
        tile.disabled = true;
        if (message) message.textContent = "Nope… try another tile!";
      }
    });
  });

  if (resetBtn) {
    resetBtn.addEventListener("click", () => {
      heartIndex = pickRandomIndex(tiles.length);
      found = false;

      tiles.forEach((tile) => {
        tile.textContent = "?";
        tile.disabled = false;
        tile.dataset.revealed = "false";
      });

      if (message) message.textContent = "Click a tile to start!";
    });
  }
}


function setupLoveQuiz() {
  const section = document.querySelector("#love-quiz");
  if (!section) return;

  const form = section.querySelector("form");
  const submitBtn = Array.from(section.querySelectorAll("button"))
    .find((b) => b.textContent.trim().toLowerCase() === "submit quiz");
  const output = section.querySelector(".gameMessage");

  if (!form || !submitBtn || !output) return;

  submitBtn.addEventListener("click", () => {
    const q1 = form.querySelector('input[name="q1"]:checked')?.value;
    const q2 = form.querySelector('input[name="q2"]:checked')?.value;
    const q3 = form.querySelector('input[name="q3"]:checked')?.value;

    if (!q1 || !q2 || !q3) {
      output.textContent = "Answer all 3 questions first ❤";
      return;
    }

    // Q1 -> vibe
    let vibe = "";
    if (q1 === "movies") vibe = "Binge + Food Love 🍿🍔";
    if (q1 === "bump") vibe = "Bumper Cars + Nap Love 🎡😴";
    if (q1 === "adventure") vibe = "Just Being Together Love 💙";

    // Q2 -> style
    let style = "";
    if (q2 === "chaotic-cute") style = "You and I together are the perfect mix of chaos and cuteness🥰💖";
    if (q2 === "cozy") style = "What more can be said you and I are very chill potheads";
    if (q2 === "soulmates") style = "You and I have been connect long than we knew ✨";

    // Q3 -> symbol
    let symbol = "❤";
    if (q3 === "moon") symbol = "🌙";
    if (q3 === "penguin") symbol = "🐧";
    if (q3 === "heart") symbol = "💖"

    output.textContent =
      `Result: ${vibe} ${symbol} — ${style}. ` +
      `Now Remember that I will always love you.`;
  });

  form.addEventListener("reset", () => {
    output.textContent = "Your score/result will show here.";
  });
}



function setupMemoryMatch() {
  const section = document.querySelector("#memory-match");
  if (!section) return;

  const cards = Array.from(section.querySelectorAll(".matchGrid .matchCard"));
  const restartBtn = Array.from(section.querySelectorAll("button"))
    .find((b) => b.textContent.trim().toLowerCase() === "restart");
  const message = section.querySelector(".gameMessage");

  if (!cards.length) return;

  // Make sure we have an even number of cards
  const totalCards = cards.length;
  const pairsNeeded = Math.floor(totalCards / 2);

  const SYMBOLS = ["💙", "🌙", "🐧", "🌸", "🐄", "❤", "⭐", "🍓", "🧸", "🎀"];
  const picked = SYMBOLS.slice(0, pairsNeeded);

  let deck = [];
  picked.forEach((s) => deck.push(s, s));
  deck = deck.slice(0, totalCards); // safety
  shuffle(deck);

  let first = null;   // {btn, symbol}
  let second = null;  // {btn, symbol}
  let lock = false;
  let matchedCount = 0;

  function resetBoard() {
    matchedCount = 0;
    first = null;
    second = null;
    lock = false;

    // reshuffle
    let newDeck = [];
    picked.forEach((s) => newDeck.push(s, s));
    newDeck = newDeck.slice(0, totalCards);
    shuffle(newDeck);

    cards.forEach((btn, i) => {
      btn.dataset.symbol = newDeck[i];
      btn.dataset.matched = "false";
      btn.textContent = "?";
      btn.disabled = false;
    });

    if (message) message.textContent = "Try to find all the matches!";
  }

  // Initialize once
  cards.forEach((btn, i) => {
    btn.dataset.symbol = deck[i];
    btn.dataset.matched = "false";
    btn.textContent = "?";
    btn.disabled = false;

    btn.addEventListener("click", () => {
      if (lock) return;
      if (btn.dataset.matched === "true") return;
      if (btn === first?.btn) return;

      const symbol = btn.dataset.symbol;
      btn.textContent = symbol;

      if (!first) {
        first = { btn, symbol };
        if (message) message.textContent = "Pick another card!";
        return;
      }

      second = { btn, symbol };
      lock = true;

      // Match?
      if (first.symbol === second.symbol) {
        first.btn.dataset.matched = "true";
        second.btn.dataset.matched = "true";
        first.btn.disabled = true;
        second.btn.disabled = true;

        matchedCount += 2;

        first = null;
        second = null;
        lock = false;

        if (matchedCount === totalCards) {
          if (message) message.textContent = "You matched them all! ❤";
        } else {
          if (message) message.textContent = "Match! Keep going 😄";
        }
      } else {
        if (message) message.textContent = "Not a match… try again!";
        // Flip back after a moment
        setTimeout(() => {
          first.btn.textContent = "?";
          second.btn.textContent = "?";
          first = null;
          second = null;
          lock = false;
        }, 650);
      }
    });
  });

  if (restartBtn) {
    restartBtn.addEventListener("click", resetBoard);
  }

  // Set starting state
  if (message) message.textContent = "Try to find all the matches!";
}

/* ----------------------------
   Helpers
   ---------------------------- */
function pickRandomIndex(length) {
  return Math.floor(Math.random() * length);
}

function shuffle(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
}
