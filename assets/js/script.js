(function($) {
	
	"use strict";
	
	//Hide Loading Box (Preloader)
	function handlePreloader() {
		if($('.loader-wrap').length){
			$('.loader-wrap').delay(1000).fadeOut(500);
		}
	}

	function headerStyle() {
		if($('.main-header').length){
			var windowpos = $(window).scrollTop();
			var siteHeader = $('.main-header');
			var scrollLink = $('.scroll-top');
			if (windowpos >= 110) {
				siteHeader.addClass('fixed-header');
				scrollLink.addClass('open');
			} else {
				siteHeader.removeClass('fixed-header');
				scrollLink.removeClass('open');
			}
		}
	}

	//Submenu Dropdown Toggle
	if($('.mobile-menu .menu-inner li.dropdown ul').length){
		$('.mobile-menu .menu-inner li.dropdown').append('');
		
	}

	//Mobile Nav Hide Show
	if($('.mobile-menu').length){
		
		//Dropdown Button
		$('.mobile-menu li.dropdown .dropdown-btn').on('click', function() {
			$(this).toggleClass('open');
			$(this).prev('ul').slideToggle(500);
		});

		//Dropdown Button
		$('.mobile-menu li.dropdown .dropdown-btn').on('click', function() {
			$(this).prev('.megamenu').slideToggle(900);
		});

		//Menu Toggle Btn
		$('.mobile-nav-toggler').on('click', function() {
			$('body').addClass('mobile-menu-visible');
		});

		//Menu Toggle Btn
		$('.mobile-menu .menu-backdrop,.mobile-menu .close-btn').on('click', function() {
			$('body').removeClass('mobile-menu-visible');
		});
	}


	// Scroll to a Specific Div
	if($('.scroll-to-target').length){
		$(".scroll-to-target").on('click', function() {
			let target = $(this).attr('data-target');
		   // animate
		   $('html, body').animate({
			   scrollTop: $(target).offset().top
			 }, 100);
	
		});
	}

	// Elements Animation
	if($('.wow').length){
		let wow = new WOW({
		mobile:       false
		});
		wow.init();
	}

	//Contact Form Validation
	if($('.contact-form').length){
		$('.contact-form').validate({
			rules: {
				username: {
					required: true
				},
				email: {
					required: true,
					email: true
				},
				phone: {
					required: true
				},
				message: {
					required: true
				}
			}
		});
	}


	//LightBox / Fancybox
	if($('.lightbox-image').length) {
		$('.lightbox-image').fancybox({
			openEffect  : 'fade',
			closeEffect : 'fade',
			helpers : {
				media : {}
			}
		});
	}


	//Tabs Box
	if($('.tabs-box').length){
		$('.tabs-box .tab-buttons .tab-btn').on('click', function(e) {
			e.preventDefault();
			let target = $($(this).attr('data-tab'));
			
			if ($(target).is(':visible')){
				return false;
			}else{
				target.parents('.tabs-box').find('.tab-buttons').find('.tab-btn').removeClass('active-btn');
				$(this).addClass('active-btn');
				target.parents('.tabs-box').find('.tabs-content').find('.tab').fadeOut(0);
				target.parents('.tabs-box').find('.tabs-content').find('.tab').removeClass('active-tab');
				$(target).fadeIn(100);
				$(target).addClass('active-tab');
			}
		});
	}



	//Accordion Box
	if($('.accordion-box').length){
		$(".accordion-box").on('click', '.acc-btn', function() {
			
			let outerBox = $(this).parents('.accordion-box');
			let target = $(this).parents('.accordion');
			
			if($(this).hasClass('active')!==true){
				$(outerBox).find('.accordion .acc-btn').removeClass('active');
			}
			
			if ($(this).next('.acc-content').is(':visible')){
				return false;
			}else{
				$(this).addClass('active');
				$(outerBox).children('.accordion').removeClass('active-block');
				$(outerBox).find('.accordion').children('.acc-content').slideUp(300);
				target.addClass('active-block');
				$(this).next('.acc-content').slideDown(300);	
			}
		});	
	}


	if ($('.banner-carousel').length) {
        let bannercarousel = new Swiper('.banner-carousel', {
			direction: 'horizontal',
			effect: "fade",
            slidesPerView: 1,
            spaceBetween: 30,
            speed: 2500,
            loop: true,
            autoplay: {
                delay: 5000,
            },
            breakpoints: {
            1024: {
	                slidesPerView: 1,
	            },
	            800: {
	                slidesPerView: 1,
	            },
	            600: {
	                slidesPerView: 1,
	            },
	            480: {
	                slidesPerView: 1,
	            },
	            320: {
	                slidesPerView: 1,
	            }
	        }
        });
	}


	if ($('.single-column-carousel').length) {
        let singlecolumncarousel = new Swiper('.single-column-carousel', {
            slidesPerView: 1,
            spaceBetween: 30,
            mousewheel: false,
            speed: 500,
			clickable: true,
            watchSlidesVisibility: true,
            watchSlidesProgress: true,
            loop: true,
            autoplay: {
                delay: 5000,
            },
            pagination: {
                el: ".single-column-pagination",
                clickable: true
            },
            navigation: {
                nextEl: '.single-column-prev-btn',
                prevEl: '.single-column-next-btn',
            },
            breakpoints: {
            1900: {
	                slidesPerView: 1,
	                spaceBetween: 30
	            },
	            1199: {
	                slidesPerView: 1,
	                spaceBetween: 30
	            },
	            991: {
	                slidesPerView: 1,
	                spaceBetween: 30
	            },
	            767: {
	                slidesPerView: 1,
	                spaceBetween: 30
	            },
	            499: {
	                slidesPerView: 1,
	                spaceBetween: 30
	            }
	        }
        });
	}


	if ($('.four-column-carousel').length) {
        let fourcolumncarousel = new Swiper('.four-column-carousel', {
            slidesPerView: 1,
            spaceBetween: 30,
            mousewheel: false,
            speed: 500,
			clickable: true,
            watchSlidesVisibility: true,
            watchSlidesProgress: true,
            loop: true,
            autoplay: {
                delay: 5000,
            },
            pagination: {
                el: ".four-column-pagination",
                clickable: true
            },
            navigation: {
                nextEl: '.four-column-prev-btn',
                prevEl: '.four-column-next-btn',
            },
            breakpoints: {
            1900: {
	                slidesPerView: 4,
	                spaceBetween: 30
	            },
	            1199: {
	                slidesPerView: 4,
	                spaceBetween: 30
	            },
	            991: {
	                slidesPerView: 3,
	                spaceBetween: 30
	            },
	            767: {
	                slidesPerView: 2,
	                spaceBetween: 30
	            },
	            499: {
	                slidesPerView: 1,
	                spaceBetween: 30
	            }
	        }
        });
	}


	//odometer
	if ($(".odometer").length) {
	    let odo = $(".odometer");
	    odo.each(function () {
	      $(this).appear(function () {
	        let countNumber = $(this).attr("data-count");
	        $(this).html(countNumber);
	      });
	    });
	}

	// Get HTML root element
	const html = document.documentElement;
	const toggleBtn = document.getElementById("darkToggle");

	// Load saved theme from localStorage
	if (localStorage.getItem("theme") === "dark") {
	html.classList.add("dark");
	} else {
	html.classList.remove("dark");
	}

	// Toggle theme on button click
	toggleBtn.addEventListener("click", () => {
	if (html.classList.contains("dark")) {
		html.classList.remove("dark");
		localStorage.setItem("theme", "light");
	} else {
		html.classList.add("dark");
		localStorage.setItem("theme", "dark");
	}
	});


	// Initialize Lenis
	const lenis = new Lenis({
	easing: (t) => t, // linear easing (can customize)
	smooth: true,
	smoothTouch: false, // disable on touch devices if needed
	})

	// RAF loop
	function raf(time) {
	lenis.raf(time)
	requestAnimationFrame(raf)
	}
	requestAnimationFrame(raf)
	
	
	/* ==========================================================================
   When document is loaded, do
   ========================================================================== */
	
	$(window).on('load', function() {
		handlePreloader();
	});

	$(window).on('scroll', function() {
		headerStyle();
	});
	

})(window.jQuery);