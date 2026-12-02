$(function () {
  // Animate skill bars
  $('.bar span').each(function () { $(this).css('width', $(this).data('level') + '%'); });

  // Click a heading to collapse/expand its section
  $('section h2').on('click', function () { $(this).nextAll().slideToggle(250); });

  // Fade in the page
  $('main').hide().fadeIn(600);

  // Contact form validation
  $('#contactForm').on('submit', function (e) {
    e.preventDefault();
    var n = $('#name').val().trim(), m = $('#email').val().trim(), t = $('#msg').val().trim();
    var ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(m);
    if (!n || !ok || !t) { $('#err').text('Enter your name, a valid email, and a message.'); return; }
    $('#err').css('color', 'green').text('Thanks, ' + n + '. Your message was sent.');
    this.reset();
  });
});
