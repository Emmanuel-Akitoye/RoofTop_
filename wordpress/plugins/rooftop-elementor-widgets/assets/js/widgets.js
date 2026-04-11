(function ($) {
  'use strict';

  $(document).on('click', '.rt-mobile-toggle', function () {
    $(this).closest('.rt-nav__inner').find('.rt-menu').slideToggle(180);
  });

  $(document).on('submit', '.rt-form', function (e) {
    e.preventDefault();
    const $button = $(this).find('button[type="submit"]');
    $button.text('Demande envoyée ✓').prop('disabled', true);
  });
})(jQuery);
