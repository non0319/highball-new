// ------------------- Slick 初期化 -------------------
$(document).ready(function () {
  $('.voice-list').slick({
    slidesToShow: 2.5,
    slidesToScroll: 1,
    dots: true,
    arrows: true,
    infinite: true, // ← ループさせたいので true に変更
    autoplay: true, // ← これで自動再生
    autoplaySpeed: 3000,
    responsive: [
      {
        breakpoint: 900,
        settings: {
          // ブレークポイント（デバイスの幅が768ピクセル以下の場合）では、
          centerPadding: "50px",
          slidesToShow: 1,
          // centerPaddingとslidesToShowの値が変更され、中央余白が"50px"に、表示されるスライドの数が1になります。
        },
      },
    ], // ← スライドの切り替わり速度（ミリ秒）
  });
});

// ------------------- section-title アニメーション -------------------
function textSplit(target) {
  target.each(function () {
    const text = $(this).text();
    const html = text.replace(/(\S)/g, "<span>$1</span>");
    $(this).html(html);
  });
}

function setScatterAnimation() {
  $('.section-title').on('mouseenter', function () {
    $(this).find('span').each(function () {
      const x = Math.random() * 200 - 100;
      const y = Math.random() * 200 - 100;
      const z = Math.random() * 200 - 100;
      const rx = Math.random() * 720;
      const ry = Math.random() * 720;

      $(this).css({
        transform: `translate3d(${x}px, ${y}px, ${z}px) rotateX(${rx}deg) rotateY(${ry}deg)`,
        opacity: 0
      });
    });
  });

  $('.section-title').on('mouseleave', function () {
    $(this).find('span').each(function () {
      $(this).css({
        transform: `none`,
        opacity: 1
      });
    });
  });
}

$(function () {
  textSplit($('.section-title'));
  setScatterAnimation();
});

// ------------------- FAQアコーディオン -------------------
document.addEventListener("DOMContentLoaded", function () {
  const items = document.querySelectorAll(".faq-item");

  items.forEach((item) => {
    const question = item.querySelector(".faq-question");
    question.addEventListener("click", () => {
      item.classList.toggle("open");
    });
  });
});

// ------------------- ノートをめくるアニメーション -------------------
const pages = document.querySelectorAll(".notepad");
let currentPage = 0;

pages.forEach((page, i) => {
  page.style.zIndex = pages.length - i;
});

function flipNextPage() {
  if (currentPage < pages.length) {
    pages[currentPage].classList.add("flipped");
    currentPage++;
  }

  if (currentPage === pages.length) {
    setTimeout(() => {
      pages.forEach((page, i) => {
        page.classList.remove("flipped");
        page.style.zIndex = pages.length - i;
      });
      currentPage = 0;
    }, 2000);
  }
}

document.addEventListener("DOMContentLoaded", function () {
  const notepadList = document.querySelector(".notepad-list");
  if (notepadList) {
    notepadList.addEventListener("click", flipNextPage);
  }
});