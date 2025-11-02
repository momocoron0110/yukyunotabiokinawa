// 穴埋め形式です。空いている箇所を埋めて実装してください

$(function () {
  /*=================================================
  ハンバーガ―メニュー
  ===================================================*/
  
  // $('.hamburger, #mask').on('click', function() {
  //   $('.hamburger').toggleClass('open');
  //   $('#mask').toggleClass('open');
  //   $('#nav').toggleClass('open');
  // })
  
  $('.hamburger').on('click', function() {
    $('header').toggleClass('open');
  })
  
  $('#mask').on('click', function() {
    $('header').removeClass('open');
  })
  
  $('nav').on('click', function() {
    $('header').removeClass('open');
  })
  // $("#nav a").on("click", function () {
  //   $("header").toggleClass("open");
  // });
  
  
  
  /*=================================================
Faq
  ===================================================*/
  
  document.querySelectorAll('.faq dl').forEach(dl => {
    dl.addEventListener('click', () => {
      dl.classList.toggle('open');
    });
  });
  
  
  
  /*=================================================
スクロール　フェードイン
  ===================================================*/


$(window).on('scroll', function() {
    $('.fadein').each(function() {
      var elemPos = $(this).offset().top;
      var scroll = $(window).scrollTop();
      var windowHeight = $(window).height();

      if (scroll > elemPos - windowHeight + 100) {
        $(this).addClass('show');
      }
    });
  });




});






