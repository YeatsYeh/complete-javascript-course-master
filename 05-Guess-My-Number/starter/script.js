'use strict';

/*
console.log(document.querySelector('.message').textContent);
document.querySelector('.message').textContent = '🎉 Correct Number!';
console.log(document.querySelector('.message').textContent);

document.querySelector('.number').textContent = 13;
document.querySelector('.score').textContent = 10;

console.log(document.querySelector('.guess').value);
document.querySelector('.guess').value = 23;
*/

// Math 數學、.trunc() 限制為整數、random() 隨機跑出一個數字
// 因限制1~20內的數字，所以要*20，*20後是顯示0~19，所以最後面要再+1
let secretNumber = Math.trunc(Math.random() * 20) + 1;
let score = 20; // 答錯會-1分，所以不能用無法變動的const(常量)
let highscore = 0;

// 將常用的公式命名function，之後直接呼叫function就不用一直重打，還可以一次性編輯整個功能
const displayMessage = function (message) {
  document.querySelector('.message').textContent = message;
};

// 指定.check在click這個動作(需要的話可在function後面的()裡面命名)後，取得.guess裡面的值
// 因取得值是click後才要執行的動作，所以必須用function()
// function() =  把一段程式包成「可重複使用、可被呼叫」的東西，單純只會執行一次的功能就不需要用function()
// 判斷使用時機 : 1. 這段功能會用超過一次嗎? 2. 這個功能是某個事件發生後才會開始跑嗎? 3. 這段邏輯會太長、需要被拆開嗎?
document.querySelector('.check').addEventListener('click', function () {
  const guess = Number(document.querySelector('.guess').value);
  console.log(guess, typeof guess);

  // When there is no input
  if (!guess) {
    // document.querySelector('.message').textContent = '🙅‍♀️ No number!';
    displayMessage('🙅‍♀️ No number!');

    // When player wins
  } else if (guess === secretNumber) {
    // document.querySelector('.message').textContent = '🎉 Correct Number!';
    displayMessage('🎉 Correct Number!');
    document.querySelector('.number').textContent = secretNumber;

    // .style.想更換的css屬性 -> 改css樣式，樣式內容必須寫成字串
    document.querySelector('body').style.backgroundColor = '#60b347';
    document.querySelector('.number').style.width = '30rem';

    if (score > highscore) {
      highscore = score;
      document.querySelector('.highscore').textContent = highscore;
    }

    // When guess is wrong
  } else if (guess !== secretNumber) {
    if (score > 1) {
      // 若 score > 0 的話，會先顯示0分，再錯一次才會跳遊戲結束
      // document.querySelector('.message').textContent = guess > secretNumber ? '📈 Too high!' : '📉 Too low!';
      displayMessage(guess > secretNumber ? '📈 Too high!' : '📉 Too low!');
      score--; // score = score - 1
      document.querySelector('.score').textContent = score;
    } else {
      document.querySelector('.message').textContent = '🔥 You loss the game!';
      document.querySelector('.score').textContent = 0; // 顯示遊戲結束時同時要跳分數=0
    }
  }

  //   // When guess is too high
  // } else if (guess > secretNumber) {
  //   if (score > 1) {
  //     // 若 score > 0 的話，會先顯示0分，再錯一次才會跳遊戲結束
  //     document.querySelector('.message').textContent = '📈 Too high!';
  //     score--; // score = score - 1
  //     document.querySelector('.score').textContent = score;
  //   } else {
  //     document.querySelector('.message').textContent = '🔥 You loss the game!';
  //     document.querySelector('.score').textContent = 0; // 顯示遊戲結束時同時要跳分數=0
  //   }

  //   // When guess is too low
  // } else if (guess < secretNumber) {
  //   if (score > 1) {
  //     document.querySelector('.message').textContent = '📉 Too low!';
  //     score--;
  //     document.querySelector('.score').textContent = score;
  //   } else {
  //     document.querySelector('.message').textContent = '🔥 You loss the game!';
  //     document.querySelector('.score').textContent = 0;
  //   }
  // }
});

/////////////////////////////////////////////////
// Coding Challenge #1

/*
Implement a game rest functionality, so that the player can make a new guess!
Your tasks:
1. Select the element with the 'again' class and attach a click event handler 
2. In the handler function, restore initial values of the 'score' and 'secretNumber' variables
3. Restore the initial conditions of the message, number, score and guess input fields
4. Also restore the original background color (#222) and number width (15rem)
*/

document.querySelector('.again').addEventListener('click', function () {
  score = 20;
  secretNumber = Math.trunc(Math.random() * 20) + 1;

  // document.querySelector('.message').textContent = 'Start guessing...';
  displayMessage('Start guessing...');
  document.querySelector('.score').textContent = score;
  document.querySelector('.number').textContent = '?';
  document.querySelector('.guess').value = '';

  document.querySelector('body').style.backgroundColor = '#222';
  document.querySelector('.number').style.width = '15rem';
});
