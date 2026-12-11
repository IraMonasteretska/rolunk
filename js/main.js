$(function () {
    const $header = $('.header');
    const $burger = $('.header__burger');
    const $headerNav = $('#header-menu');
    const desktopMenuQuery = window.matchMedia('(min-width: 992px)');

    const closeMobileMenu = () => {
        $header.removeClass('is-menu-open');
        $burger.attr('aria-expanded', 'false');
        $('body').removeClass('hidden');
    };

    $burger.on('click', function () {
        const isOpen = !$header.hasClass('is-menu-open');

        $header.toggleClass('is-menu-open', isOpen);
        $(this).attr('aria-expanded', isOpen);
        $('body').toggleClass('hidden', isOpen);
    });

    $headerNav.find('a').on('click', function () {
        if (!desktopMenuQuery.matches) {
            closeMobileMenu();
        }
    });

    $(window).on('resize', function () {
        if (desktopMenuQuery.matches) {
            closeMobileMenu();
        }
    });

    const $faqItems = $('.faq-item');
    $faqItems.not('.is-open').find('.faq-item__panel').hide();

    $('.faq-item__trigger').on('click', function () {
        const $item = $(this).closest('.faq-item');
        const $panel = $item.find('.faq-item__panel');
        const duration = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 300;

        if ($item.hasClass('is-open')) {
            $item.removeClass('is-open');
            $(this).attr('aria-expanded', 'false');
            $panel.stop().slideUp(duration);
            return;
        }

        $faqItems.filter('.is-open').each(function () {
            const $openItem = $(this);

            $openItem.removeClass('is-open');
            $openItem.find('.faq-item__trigger').attr('aria-expanded', 'false');
            $openItem.find('.faq-item__panel').stop().slideUp(duration);
        });

        $item.addClass('is-open');
        $(this).attr('aria-expanded', 'true');
        $panel.stop().slideDown(duration);
    });

    $('.footer__top').on('click', function (event) {
        event.preventDefault();
        const duration = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 400;

        $('html, body').animate({ scrollTop: 0 }, duration);
    });
});