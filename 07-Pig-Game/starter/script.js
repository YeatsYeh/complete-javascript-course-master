'use strict';

// Selecting elements
const player0El = document.querySelector('.player--0');
const player1El = document.querySelector('.player--1');
const score0El = document.querySelector('#score--0');
const score1El = document.getElementById('score--1'); // getElementById 直接指定呼叫ID，不用像querySelector一樣加#
const current0El = document.getElementById('current--0');
const current1El = document.getElementById('current--1');

const diceEl = document.querySelector('.dice');
const btnNew = document.querySelector('.btn--new');
const btnRoll = document.querySelector('.btn--roll');
const btnHold = document.querySelector('.btn--hold');

// 在最外層先定義名稱就能在任何子層呼叫，需要的話在子層裡賦值就好
// 先在最外層定義名稱，再從function裡面賦值，function裡面就不能再用let和const，不然又會創建新的變量
let scores, currentScore, activePlayer, playing;

// Starting conditions
// 設代數 init (initial 初始的) 來代表這一大段初始化指令 （其實設什麼代數都行，init較常用）
const init = function () {
  scores = [0, 0]; // 雙方的得分預設為0
  currentScore = 0; // 必須設外面，若設在click事件裡面會變成每click一次就歸0
  activePlayer = 0; // 以數列來說第一個玩家為0、第二個玩家為1，預設第一位玩家開始所以要 = 0
  playing = true; // 預設遊戲可以進行

  // 設定原始分數為0
  score0El.textContent = 0;
  score1El.textContent = 0;
  current0El.textContent = 0;
  current1El.textContent = 0;

  diceEl.classList.add('hidden');
  player0El.classList.remove('player--winner');
  player1El.classList.remove('player--winner');
  player0El.classList.add('player--active');
  player1El.classList.remove('player--active');
};
init(); // 若不執行會導致下面的按鈕無法作用（因為被function包起來了，不在外面）

const switchPlayer = function () {
  document.getElementById(`current--${activePlayer}`).textContent = 0;
  activePlayer = activePlayer === 0 ? 1 : 0;
  currentScore = 0;
  // 切換玩家時改變底色
  player0El.classList.toggle('player--active'); // toggle() 如果沒有class就會添加，有的話就刪除
  player1El.classList.toggle('player--active');
};

// Rolling dice functionality
btnRoll.addEventListener('click', function () {
  if (playing === true) {
    // 1. Generating a random dice roll
    // trunc() 限制數字為整數
    const dice = Math.trunc(Math.random() * 6) + 1; // 骰子有6面，整數 0~5 再+1才會 = 6

    // 2. Display dice
    diceEl.classList.remove('hidden');
    diceEl.src = `dice-${dice}.png`;

    // 3. Check for rolled 1: if true, switch to next player
    if (dice !== 1) {
      // Add dice to current score
      // currentScore = currentScore + dice;
      currentScore += dice;
      document.getElementById(`current--${activePlayer}`).textContent = currentScore;
    } else {
      // Switch to next player
      switchPlayer();
    }
  }
});

btnHold.addEventListener('click', function () {
  if (playing) {
    // 1. Add current score to active player's score
    // scores[1] = scores[1] + currentScore; // 設玩家1的分數 = 玩家1目前有的分數 + 目前得分
    scores[activePlayer] += currentScore;

    document.getElementById(`score--${activePlayer}`).textContent = scores[activePlayer];

    // 2. Check if player's score is >= 100
    if (scores[activePlayer] >= 100) {
      // Finished the game
      playing = false;
      diceEl.classList.add('hidden');

      document.querySelector(`.player--${activePlayer}`).classList.add('player--winner');
      document.querySelector(`.player--${activePlayer}`).classList.remove('player--active');
    } else {
      // Switch to the next player
      switchPlayer();
    }
  }
});

btnNew.addEventListener('click', init);
