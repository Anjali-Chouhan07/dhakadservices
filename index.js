    document.querySelectorAll('nav ul li a').forEach(link => {
      link.addEventListener('click', function (e) {
        const href = link.getAttribute('href');

        // If it's an external link or a full URL (e.g., starts with http)
        if (href.startsWith('http') || href.endsWith('.html')) {
          // Let the link go through, then uncheck after delay
          setTimeout(() => {
            document.getElementById('check').checked = false;
          }, 300); // Slight delay to allow page transition
        } else {
          // For anchor links or in-page navigation
          document.getElementById('check').checked = false;
        }
      });
    });


  window.addEventListener("scroll", function () {
    const navbar = document.getElementById("navbar");
    if (window.scrollY > 150) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }
  });



    // Detect when the hero section is in the viewport
    const heroSection = document.querySelector('.hero');
    const aboutUsSection = document.querySelector('.about-us');

    window.addEventListener('scroll', () => {
      const triggerBottom = window.innerHeight * 0.85;
      const heroTop = heroSection.getBoundingClientRect().top;
      const aboutUsTop = aboutUsSection.getBoundingClientRect().top;

      if (heroTop < triggerBottom) {
        heroSection.classList.add('show');
      } else {
        heroSection.classList.remove('show');
      }

      if (aboutUsTop < triggerBottom) {
        aboutUsSection.classList.add('show');
      } else {
        aboutUsSection.classList.remove('show');
      }
    });

    const carousel = document.querySelector('.carousel-wrapper .carousel');
    const items = document.querySelectorAll('.carousel-wrapper .carousel-item');
    const nextBtn = document.querySelector('.carousel-wrapper .side-nav-btn.next');
    const prevBtn = document.querySelector('.carousel-wrapper .side-nav-btn.prev');
    const dots = document.querySelectorAll('.carousel-wrapper .dot');

    let activeIndex = 0;
    let autoSlideInterval;

    function updateCarousel() {
      items.forEach((item, index) => {
        item.classList.remove('prev-2', 'prev-1', 'active', 'next-1', 'next-2');
        if (index === activeIndex) {
          item.classList.add('active');
        } else if (index === (activeIndex - 1 + items.length) % items.length) {
          item.classList.add('prev-1');
        } else if (index === (activeIndex - 2 + items.length) % items.length) {
          item.classList.add('prev-2');
        } else if (index === (activeIndex + 1) % items.length) {
          item.classList.add('next-1');
        } else if (index === (activeIndex + 2) % items.length) {
          item.classList.add('next-2');
        }
      });

      dots.forEach(dot => dot.classList.remove('active'));
      dots[activeIndex].classList.add('active');
    }

    function nextSlide() {
      activeIndex = (activeIndex + 1) % items.length;
      updateCarousel();
    }

    function prevSlide() {
      activeIndex = (activeIndex - 1 + items.length) % items.length;
      updateCarousel();
    }

    nextBtn.addEventListener('click', () => {
      nextSlide();
      resetAutoSlide();
    });

    prevBtn.addEventListener('click', () => {
      prevSlide();
      resetAutoSlide();
    });

    dots.forEach((dot, idx) => {
      dot.addEventListener('click', () => {
        activeIndex = idx;
        updateCarousel();
        resetAutoSlide();
      });
    });

    function startAutoSlide() {
      autoSlideInterval = setInterval(nextSlide, 3000);
    }

    function resetAutoSlide() {
      clearInterval(autoSlideInterval);
      startAutoSlide();
    }

    updateCarousel();
    startAutoSlide();

    const helpSearchBar = document.getElementById("helpSearchBar");
    const helpFaqItems = document.querySelectorAll(".help-faq-item");
    let helpCurrentlyOpen = null;

    helpFaqItems.forEach(item => {
      const question = item.querySelector(".help-question");
      const answer = item.querySelector(".help-answer");

      question.addEventListener("click", () => {
        if (helpCurrentlyOpen && helpCurrentlyOpen !== answer) {
          helpCurrentlyOpen.style.display = "none";
        }

        if (answer.style.display === "block") {
          answer.style.display = "none";
          helpCurrentlyOpen = null;
        } else {
          answer.style.display = "block";
          helpCurrentlyOpen = answer;
        }
      });
    });

    helpSearchBar.addEventListener("input", function () {
      const query = this.value.toLowerCase();
      helpFaqItems.forEach(item => {
        const text = item.querySelector(".help-question").textContent.toLowerCase();
        item.style.display = text.includes(query) ? "block" : "none";
      });
    });

    document.addEventListener("DOMContentLoaded", function () {
      const heading = document.querySelector(".values-heading");
      const list = document.querySelector(".values-list");

      // Create an Intersection Observer to observe the visibility of the heading and list
      const observer = new IntersectionObserver(
        (entries, observer) => {
          entries.forEach(entry => {
            if (entry.isIntersecting) {
              // Trigger fade-in and movement for the heading
              entry.target.classList.add("fade-in-heading");
              observer.unobserve(entry.target); // Stop observing after it has entered the viewport
            }
          });
        },
        {
          threshold: 0.5, // Trigger animation when 50% of the element is in the viewport
        }
      );

      observer.observe(heading);

      // Observer for the list (with movement animation)
      const listObserver = new IntersectionObserver(
        (entries, observer) => {
          entries.forEach(entry => {
            if (entry.isIntersecting) {
              // Trigger move from left to right for the bullet points
              entry.target.classList.add("move-left-to-right");
              observer.unobserve(entry.target); // Stop observing after it has entered the viewport
            }
          });
        },
        {
          threshold: 0.5,
        }
      );

      listObserver.observe(list);
    });

    // Update copyright year
    document.getElementById('current-year').textContent = new Date().getFullYear();

    // Contact form handling
    document.addEventListener('DOMContentLoaded', function () {
      const contactForm = document.getElementById('contactForm');

      contactForm.addEventListener('submit', function (e) {
        e.preventDefault();

        // Get form data
        const name = document.getElementById('full-name').value;
        const email = document.getElementById('email').value;
        const phone = document.getElementById('phone').value;
        const message = document.getElementById('message').value;

        // Show success message
        alert("Thanks for reaching out!");

        // Reset form
        contactForm.reset();
      });

      // Subscribe form handling
      const subscribeForm = document.getElementById('subscribeForm');

      subscribeForm.addEventListener('submit', function (e) {
        e.preventDefault();

        // Get email
        const email = this.querySelector('input[type="email"]').value;

        // Show success message
        alert("Thanks for subscribing!");

        // Reset form
        this.reset();
      });
    });


        // form submission

     const form = document.getElementById("contactForm");
  const confirmation = document.getElementById("confirmation");

  form.addEventListener("submit", async function (e) {
    e.preventDefault(); // prevent page reload

    const formData = new FormData(form);

    try {
      const response = await fetch(form.action, {
        method: form.method,
        body: formData,
        headers: {
          'Accept': 'application/json'
        }
      });

      if (response.ok) {
        form.reset();
        confirmation.style.display = "block";
      } else {
        alert("Something went wrong. Please try again.");
      }
    } catch (error) {
      alert("Error submitting form. Please try again later.");
    }
  });