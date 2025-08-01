$(function () {
    initBalloonVisibility();
    initRevealDoors();
});

// ふきだし＆アイコンの可視化
function initBalloonVisibility() {
    const targets = document.querySelectorAll('.balloon, .problem-icon');
    if (!('IntersectionObserver' in window) || targets.length === 0) {
        targets.forEach(el => el.classList.add('is-visible'));
        return;
    }

    const balloonObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const el = entry.target;

                // 任意の遅延
                const delay = el.getAttribute('data-delay');
                if (delay) el.style.transitionDelay = delay; // 例: "0.1s"

                el.classList.add('is-visible');
                observer.unobserve(el); // 一度だけ
            }
        });
    }, {
        root: null,
        threshold: 0.25,
        rootMargin: '0px 0px -4% 0px'
    });

    targets.forEach(el => balloonObserver.observe(el));
}

// 扉（data-reveal）の開閉
function initRevealDoors() {
    const nodes = document.querySelectorAll('[data-reveal]');
    if (!nodes.length) {
        console.warn('[reveal] data-reveal の要素が見つかりません');
        return;
    }

    if (!('IntersectionObserver' in window)) {
        // 古いブラウザではとりあえず開いた状態に
        nodes.forEach(el => el.classList.add('is-playing'));
        return;
    }

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            const el = entry.target;
            if (entry.isIntersecting) {
                el.classList.add('is-playing');
                // 2秒遅れてから文字生成を開始
                setTimeout(() => {
                    triggerRevealChars();
                }, 1000); // ← ここを調整（ミリ秒）  // 入った → 開く
            } else {
                el.classList.remove('is-playing'); // 出た → 閉じる
            }
        });
    }, { threshold: .5 });

    nodes.forEach(el => revealObserver.observe(el));

    console.log('[reveal] ready: ', nodes.length, 'node(s)');



    function triggerRevealChars() {
        let globalIndex = 0;
        document.querySelectorAll('.reveal__content p').forEach(paragraph => {
            const text = paragraph.textContent.trim();
            paragraph.innerHTML = '';

            [...text].forEach((char) => {
                const span = document.createElement('span');
                span.className = 'reveal-char';
                span.textContent = char;
                span.style.animationDelay = `${globalIndex * 0.3}s`;
                paragraph.appendChild(span);
                globalIndex++;
            });
        });
    }


    // カード
    document.querySelectorAll('.good-content').forEach(card => {
        card.addEventListener('click', () => {
            card.classList.toggle('is-flipped');
        });
    });

}


/*=================================================
  PC画面が光る
  ===================================================*/
$(function () {
    $('.join-btn').hover(
        function () {
            $('.pc img').addClass('glow');
        },
        function () {
            $('.pc img').removeClass('glow');
        }
    );
});



/*=================================================
 メインビューでアバターが出てくる
  ===================================================*/
window.addEventListener('DOMContentLoaded', () => {
    setTimeout(() => {
        document.querySelector('#nav-wrapper').classList.add('show');
        document.querySelectorAll('.avatar-item').forEach((el) => {
            el.classList.add('appear');
        });
    }, 2000);
});

/*=================================================
アバターワープ（装飾）
  ===================================================*/

// 通常リンク → スムーススクロール（avatar-linkは除外）
$(function () {
    $('a[href^="#"]').not('.avatar-link').on('click', function (e) {
        e.preventDefault();
        const href = $(this).attr("href");
        const $target = $(href === "#" || href === "" ? "html" : href);
        if (!$target.length) return;

        const position = $target.offset().top;
        $('html, body').animate({ scrollTop: position }, 600, 'swing');
    });
});


// アバターリンク → ワープ演出つきスクロール
$('.avatar-link').on('click', function (e) {
    e.preventDefault();

    const $link = $(this);
    const $img = $link.find('.avatar-inner');
    const $ripple = $link.find('.ripple-ring');
    const $glow = $link.find('.glow-back');
    const targetID = $link.data('target');
    const $target = $(targetID);

    if (!$target.length) {
        console.warn('スクロール先が見つかりません:', targetID);
        return;
    }

    gsap.set([$ripple, $glow], { scale: 0, opacity: 0 });
    gsap.set($img, { scale: 1, rotationZ: 0, opacity: 1 });

    const tl = gsap.timeline();

    tl.to([$ripple, $glow], {
        scale: 1.5,
        opacity: 1,
        duration: 0.3,
        ease: "power1.out"
    }, 0)

        .to($img, {
            scale: 0,
            opacity: 0,
            rotationZ: 180,
            duration: 0.4,
            ease: "back.in(2)"
        }, 0.2)

        .to([$ripple, $glow], {
            scale: 2.5,
            opacity: 0,
            duration: 0.3,
            ease: "power2.in"
        }, 0.5)

        .add(() => {
            const targetOffset = $target.offset().top;
            gsap.to(window, {
                scrollTo: {
                    y: targetOffset,
                    autoKill: false
                },
                duration: 0.8,
                ease: "power2.out",
                onComplete: () => {
                    // スクロール完了後にアバターを復元
                    gsap.set($img, {
                        scale: 1,
                        opacity: 1,
                        rotationZ: 0
                    });
                }
            });
        });
});


/*=================================================
 PC画面のタイピング風アニメーション
  ===================================================*/
document.addEventListener('DOMContentLoaded', () => {
    const pcEl = document.querySelector('.pc.zoomInTrigger');
    const h3Target = document.querySelector('#type-target');
    const paragraph = document.querySelector('#type-text');
    const joinBtn = document.querySelector('#joinBtn');

    const typeText = (el, text, speed = 100, callback) => {
        el.innerHTML = '';
        let i = 0;
        const tempSpan = document.createElement('span');
        el.appendChild(tempSpan);

        const typeChar = () => {
            const currentChar = text[i];
            if (currentChar === '<') {
                const endTag = text.indexOf('>', i);
                if (endTag !== -1) {
                    tempSpan.innerHTML += text.slice(i, endTag + 1);
                    i = endTag + 1;
                }
            } else {
                tempSpan.innerHTML += currentChar;
                i++;
            }

            if (i < text.length) {
                setTimeout(typeChar, speed);
            } else {
                callback && callback();
            }
        };

        typeChar();
    };

    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                pcEl.classList.add('active');

                setTimeout(() => {
                    const h3Text = 'また明日も、ここで。';
                    typeText(h3Target, h3Text, 120, () => {
                        const pText = paragraph.innerHTML;
                        paragraph.classList.remove('hidden');
                        typeText(paragraph, pText, 20, () => {
                            joinBtn.classList.remove('hidden');
                            joinBtn.classList.add('fade-in');
                        });
                    });
                }, 1000);

                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.6
    });

    observer.observe(document.querySelector('#join'));
});


/*=================================================
 ページトップボタン
  ===================================================*/

document.addEventListener("DOMContentLoaded", function () {
    const pageTopBtn = document.getElementById("page-top-btn");
    const mainVisual = document.querySelector(".mainvisual"); // クラス名を必要に応じて調整

    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (!entry.isIntersecting) {
                    pageTopBtn.classList.add("show");
                } else {
                    pageTopBtn.classList.remove("show");
                }
            });
        },
        {
            threshold: 0,
        }
    );

    if (mainVisual) {
        observer.observe(mainVisual);
    }

    pageTopBtn.addEventListener("click", function () {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });

});

/*=================================================
  スクロール時の画像フェード表示
  ===================================================*/
// スクロール時のイベント
$(window).scroll(function () {
    // fadeinクラスに対して順に処理を行う
    $(".fadein").each(function () {
        // スクロールした距離
        let scroll = $(window).scrollTop();
        // fadeinクラスの要素までの距離
        let target = $(this).offset().top;
        // 画面の高さ
        let windowHeight = $(window).height();
        // fadeinクラスの要素が画面下にきてから200px通過した
        // したタイミングで要素を表示
        if (scroll > target - windowHeight + 200) {
            $(this).css("opacity", "1");
            $(this).css("transform", "translateY(0)");
        }
    });
});

/*=================================================
  Inview（画面に表示されたタイミングで処理を実行）
  ===================================================*/
$(window).scroll(function () {
    $(".inview-left").each(function () {

        var scroll = $(window).scrollTop();

        var target = $(this).offset().top;

        var windowHeight = $(window).height();

        if (scroll > target - windowHeight + $(this).outerHeight()) {
            // outerHeight()はpaddingを含めた高さを取得する
            $(this).addClass("left");
        }
    });
});

$(window).scroll(function () {
    $(".inview-right").each(function () {

        var scroll = $(window).scrollTop();

        var target = $(this).offset().top;

        var windowHeight = $(window).height();

        if (scroll > target - windowHeight + $(this).outerHeight()) {
            // outerHeight()はpaddingを含めた高さを取得する
            $(this).addClass("right");
        }
    });
});

$(window).scroll(function () {
    $(".parting-line").each(function () {

        var scroll = $(window).scrollTop();

        var target = $(this).offset().top;

        var windowHeight = $(window).height();

        if (scroll > target - windowHeight + $(this).outerHeight()) {
            // outerHeight()はpaddingを含めた高さを取得する
            $(this).addClass("center");
        }
    });
});


