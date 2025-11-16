const board = document.getElementById("gameBoard");
const movesEl = document.getElementById("moves");
let moves = 0;

let cards = ['A','A','B','B','C','C','D','D','E','E','F','F','G','G','H','H'];
cards = cards.sort(() => Math.random() - 0.5);

let flipped = [];
let matched = [];

cards.forEach((letter, index) => {
  const card = document.createElement("div");
  card.classList.add("card");
  card.dataset.letter = letter;
  card.addEventListener("click", () => flipCard(card));
  board.appendChild(card);
});

function flipCard(card) {
  if(flipped.length < 2 && !flipped.includes(card) && !matched.includes(card)) {
    card.textContent = card.dataset.letter;
    card.classList.add("flipped");
    flipped.push(card);

    if(flipped.length === 2) {
      moves++;
      movesEl.textContent = `Moves: ${moves}`;
      if(flipped[0].dataset.letter === flipped[1].dataset.letter) {
        matched.push(...flipped);
        flipped = [];
      } else {
        setTimeout(() => {
          flipped.forEach(c => {
            c.textContent = "";
            c.classList.remove("flipped");
          });
          flipped = [];
        }, 1000);
      }
    }
  }
}
