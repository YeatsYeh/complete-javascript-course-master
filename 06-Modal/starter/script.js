'use strict';

const modal = document.querySelector('.modal');
const overlay = document.querySelector('.overlay');
const btnCloseModal = document.querySelector('.close-modal');
// 假如有複數個相同的classname，querySelector只會呼叫第一個，要呼叫全部的話須改用querySelectorAll
const btnsOpenModal = document.querySelectorAll('.show-modal');

const openModal = function () {
  modal.classList.remove('hidden'); // 只有class或id選擇器（querySelector）才需要加.或#
  overlay.classList.remove('hidden'); // 在overlay這個變數中同一層的class裡移除class="hidden"

  // modal.style.display = 'block'; // 直接用js改變css也行，但樣式太多的話改動很麻煩，所以很少這樣做
};

const closeModal = function () {
  modal.classList.add('hidden');
  overlay.classList.add('hidden');
};

// 有複數個btnsOpenModal，所以設i後用for迴圈跑
for (let i = 0; i < btnsOpenModal.length; i++)
  // 只想創建一個動作的話不一定要用{}包起來
  btnsOpenModal[i].addEventListener('click', openModal);

// 在指定變數添加點擊後才會觸發的事件
btnCloseModal.addEventListener('click', closeModal); // closeModal後面不加()是因為要點擊後才會觸發事件，若添加()會直接自動觸發
overlay.addEventListener('click', closeModal);

// 添加按下ESC也能關閉dialog的功能
// keyup 按下按鍵後，放開按鍵的瞬間觸發的事 / keypress 按下按鍵後，在放開按鍵前持續發生的事 / keydown 在按下按鍵的瞬間觸發的事（通常用這個）
// function(e)中的e參數代表event(事件)，其實怎樣命名都行，但e、i、q等比較常被用
// 建立參數來查看事件對象，以確定按下的是哪個鍵，建立後js會以事件對象為參數調用該function
document.addEventListener('keydown', function (e) {
  console.log(e.key);

  // 如果點擊Esc，且沒有hidden這個class，則觸發關閉事件
  // if (e.key === 'Escape') {
  //   // 判斷如果裡面「沒有」hidden這個class
  //   if (!modal.classList.contains('hidden')) {
  //     closeModal();
  //   }
  // }

  if (e.key === 'Escape' && !modal.classList.contains('hidden')) {
    closeModal();
  }
});
