const symbols = ['Α','Β','Γ','Δ','Ε','Ζ','Η','Θ'];
let cards = [...symbols, ...symbols];
cards.sort(() => 0.5 - Math.random());

const board = document.getElementById('board');
let firstCard = null;
let lock = false;
let score = 100;
let matched = 0;
let time = 0;

setInterval(() => {
  time++;
  document.getElementById('timer').innerText = time;
}, 1000);

cards.forEach(symbol => {
  const card = document.createElement('div');
  card.classList.add('card');
  card.dataset.symbol = symbol;
  card.innerText = '?';

  card.onclick = () => flipCard(card);
  board.appendChild(card);
});
function flipCard(card) {
  if (lock || card.innerText !== '?') return;

  card.innerText = card.dataset.symbol;

  if (!firstCard) {
    firstCard = card;
  } else {
    lock = true;

    if (firstCard.dataset.symbol === card.dataset.symbol) {
      // MATCHED
      firstCard.classList.add('matched');
      card.classList.add('matched');

      setTimeout(() => {
        firstCard.style.visibility = "hidden";
        card.style.visibility = "hidden";
        firstCard = null;
        lock = false;
        matched += 2;

        if (matched === cards.length) {
          alert("🎉 Congratulations! You matched all cards!");
        }
      }, 800);

    } else {
      // UNMATCHED
      firstCard.classList.add('unmatched');
      card.classList.add('unmatched');

      score -= 4;
      document.getElementById('score').innerText = score;

      setTimeout(() => {
        firstCard.innerText = '?';
        card.innerText = '?';

        firstCard.classList.remove('unmatched');
        card.classList.remove('unmatched');

        firstCard = null;
        lock = false;

        if (score <= 0) {
          alert("😢 Game Over! Score reached zero.");
        }
      }, 800);
    }
  }
}


function restartGame() {
  window.location.reload();
}
