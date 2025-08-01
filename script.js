document.addEventListener('DOMContentLoaded', () => {
    // Инициализация Three.js для 3D-фона
    const threejsCanvas = document.getElementById('threejs-canvas');
    if (threejsCanvas) {
        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
        const renderer = new THREE.WebGLRenderer({ canvas: threejsCanvas, alpha: true });
        renderer.setSize(window.innerWidth, window.innerHeight);

        const geometry = new THREE.BoxGeometry(1, 1, 1);
        const material = new THREE.MeshBasicMaterial({ color: 0x818cf8, wireframe: true });
        const mesh = new THREE.Mesh(geometry, material);
        scene.add(mesh);

        camera.position.z = 5;

        function animate() {
            requestAnimationFrame(animate);
            mesh.rotation.x += 0.01;
            mesh.rotation.y += 0.01;
            renderer.render(scene, camera);
        }

        animate();

        window.addEventListener('resize', () => {
            const width = window.innerWidth;
            const height = window.innerHeight;
            renderer.setSize(width, height);
            camera.aspect = width / height;
            camera.updateProjectionMatrix();
        });
    }

    // Динамичная анимация заголовка при загрузке
    const heroTitle = document.getElementById('hero-title');
    if (heroTitle) {
        setTimeout(() => {
            heroTitle.classList.remove('opacity-0', 'scale-90');
            heroTitle.classList.add('opacity-100', 'scale-100');
        }, 500);
    }

    // JS для мобильного меню
    const mobileMenuButton = document.getElementById('mobile-menu-button');
    const mobileMenu = document.getElementById('mobile-menu');

    mobileMenuButton.addEventListener('click', () => {
        mobileMenu.classList.toggle('hidden');
    });
    
    // Плавная прокрутка для навигации
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            document.querySelector(targetId).scrollIntoView({
                behavior: 'smooth'
            });
            if (window.innerWidth < 768) { // Закрыть меню на мобильном
                mobileMenu.classList.add('hidden');
            }
        });
    });

    // JS для эффекта "печатающейся" строки
    const typewriterText = document.getElementById('typewriter');
    const phrases = [
        "Искусство в каждом кадре.",
        "Фотографии, которые говорят.",
        "Ваши истории, сохраненные навсегда."
    ];
    let phraseIndex = 0;
    let charIndex = 0;
    const typingSpeed = 100;
    const erasingSpeed = 50;
    const newPhraseDelay = 1500;

    function type() {
        if (charIndex < phrases[phraseIndex].length) {
            typewriterText.textContent += phrases[phraseIndex].charAt(charIndex);
            charIndex++;
            setTimeout(type, typingSpeed);
        } else {
            setTimeout(erase, newPhraseDelay);
        }
    }

    function erase() {
        if (charIndex > 0) {
            typewriterText.textContent = phrases[phraseIndex].substring(0, charIndex - 1);
            charIndex--;
            setTimeout(erase, erasingSpeed);
        } else {
            phraseIndex = (phraseIndex + 1) % phrases.length;
            setTimeout(type, 500);
        }
    }
    type();

    // JS для модального окна галереи
    const portfolioImages = document.querySelectorAll('.image-card-hover-effect');
    const imageModal = document.getElementById('image-modal');
    const modalImage = document.getElementById('modal-image');
    const closeModalBtn = document.getElementById('close-image-modal');
    const prevImageBtn = document.getElementById('prev-image');
    const nextImageBtn = document.getElementById('next-image');

    let currentImageIndex = 0;
    let imageSources = Array.from(portfolioImages).map(img => img.getAttribute('data-img-src'));
    let isDragging = false;
    let startX = 0;
    const swipeThreshold = 50;

    function updateModalImage(index) {
        modalImage.src = imageSources[index];
    }

    portfolioImages.forEach((card, index) => {
        card.addEventListener('click', () => {
            currentImageIndex = index;
            updateModalImage(currentImageIndex);
            imageModal.classList.remove('hidden');
            imageModal.classList.add('flex');
        });
    });

    closeModalBtn.addEventListener('click', () => {
        imageModal.classList.add('hidden');
        imageModal.classList.remove('flex');
    });

    prevImageBtn.addEventListener('click', () => {
        currentImageIndex = (currentImageIndex - 1 + imageSources.length) % imageSources.length;
        updateModalImage(currentImageIndex);
    });

    nextImageBtn.addEventListener('click', () => {
        currentImageIndex = (currentImageIndex + 1) % imageSources.length;
        updateModalImage(currentImageIndex);
    });

    imageModal.addEventListener('click', (event) => {
        if (event.target === imageModal) {
            imageModal.classList.add('hidden');
            imageModal.classList.remove('flex');
        }
    });

    // Навигация с помощью клавиатуры
    document.addEventListener('keydown', (event) => {
        if (imageModal.classList.contains('flex')) {
            if (event.key === 'Escape') {
                imageModal.classList.add('hidden');
                imageModal.classList.remove('flex');
            } else if (event.key === 'ArrowLeft') {
                prevImageBtn.click();
            } else if (event.key === 'ArrowRight') {
                nextImageBtn.click();
            }
        }
    });
    
    // Навигация с помощью свайпа для мобильных
    imageModal.addEventListener('touchstart', (e) => {
        startX = e.touches[0].clientX;
        isDragging = true;
    });

    imageModal.addEventListener('touchend', (e) => {
        if (!isDragging) return;
        const endX = e.changedTouches[0].clientX;
        const diffX = startX - endX;

        if (diffX > swipeThreshold) {
            nextImageBtn.click();
        } else if (diffX < -swipeThreshold) {
            prevImageBtn.click();
        }
        isDragging = false;
    });

    imageModal.addEventListener('touchmove', (e) => {
        if (!isDragging) return;
    });

    // JS для parallax-эффекта
    const heroSection = document.getElementById('hero-section');
    window.addEventListener('scroll', () => {
        const scrollPosition = window.pageYOffset;
        // Применяем parallax-эффект к 3D-сцене
        if (threejsCanvas) {
            threejsCanvas.style.transform = `translateY(${scrollPosition * 0.5}px)`;
        }
    });
    
    // JS для анимаций при скролле (Intersection Observer)
    const fadeElements = document.querySelectorAll('.fade-in-up');
    const portfolioItems = document.querySelectorAll('.portfolio-item');
    const observerOptions = {
        root: null,
        threshold: 0.1,
        rootMargin: '0px'
    };
    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                observer.unobserve(entry.target); // Остановить наблюдение после активации
            }
        });
    }, observerOptions);

    fadeElements.forEach(element => {
        observer.observe(element);
    });

    portfolioItems.forEach(item => {
        observer.observe(item);
    });

    // JS для ленивой загрузки изображений в портфолио
    const lazyImages = document.querySelectorAll('.lazy-load-image');
    const lazyLoadObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.add('is-visible'); // Добавляем класс для анимации
                observer.unobserve(img);
            }
        });
    });
    lazyImages.forEach(img => {
        lazyLoadObserver.observe(img);
    });

    // JS для слайдера отзывов
    const testimonialSlides = document.querySelectorAll('.testimonial-slide');
    let currentSlide = 0;
    const slideInterval = 5000; // 5 секунд

    function showSlide(index) {
        testimonialSlides.forEach((slide, i) => {
            slide.classList.remove('active');
            if (i === index) {
                slide.classList.add('active');
            }
        });
    }

    function nextSlide() {
        currentSlide = (currentSlide + 1) % testimonialSlides.length;
        showSlide(currentSlide);
    }

    setInterval(nextSlide, slideInterval);
    
    // JS для валидации и отправки формы
    const contactForm = document.getElementById('contact-form');
    const successModal = document.getElementById('success-modal');
    const closeSuccessModalBtn = document.getElementById('close-success-modal');
    const formMessage = document.getElementById('form-message');

    const validateForm = () => {
        const name = document.getElementById('name');
        const email = document.getElementById('email');
        const message = document.getElementById('message');
        let isValid = true;
        formMessage.textContent = '';
        formMessage.classList.add('hidden');

        if (!name.value.trim()) {
            formMessage.textContent += 'Пожалуйста, введите ваше имя. ';
            isValid = false;
        }
        if (!email.value.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)) {
            formMessage.textContent += 'Пожалуйста, введите корректный Email. ';
            isValid = false;
        }
        if (!message.value.trim()) {
            formMessage.textContent += 'Пожалуйста, введите сообщение. ';
            isValid = false;
        }

        if (!isValid) {
            formMessage.classList.remove('hidden');
        }
        return isValid;
    };

    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        if (validateForm()) {
            // В реальном проекте здесь будет AJAX-запрос на сервер
            // Для портфолио покажем кастомный попап
            successModal.classList.remove('hidden');
            successModal.classList.add('flex');
            contactForm.reset();
        }
    });

    closeSuccessModalBtn.addEventListener('click', () => {
        successModal.classList.add('hidden');
        successModal.classList.remove('flex');
    });

    // Закрытие success-modal при клике вне его
    successModal.addEventListener('click', (event) => {
        if (event.target === successModal) {
            successModal.classList.add('hidden');
            successModal.classList.remove('flex');
        }
    });
    
    // JS для Sticky CTA кнопки
    const stickyCta = document.getElementById('sticky-cta');
    const heroSectionHeight = document.getElementById('hero-section').offsetHeight;

    window.addEventListener('scroll', () => {
        if (window.pageYOffset > heroSectionHeight) {
            stickyCta.classList.add('visible');
        } else {
            stickyCta.classList.remove('visible');
        }
    });

    // JS для анимации текста в секции "Обо мне"
    const aboutImageContainer = document.getElementById('about-image-container');
    const aboutTextOverlay = document.getElementById('about-text-overlay');
    const initialTextContent = document.getElementById('about-text-content').innerHTML;

    const newTextContent = `
        <h2 class="text-4xl font-bold text-white mb-6">Опытный профессионал</h2>
        <p class="text-gray-400 text-lg leading-relaxed mb-6">
            С более чем 10-летним опытом в фотографии, я работал с известными брендами и публиковался в престижных изданиях. Мои работы отличаются уникальным стилем и вниманием к каждой детали.
        </p>
        <p class="text-gray-400 text-lg leading-relaxed">
            Я постоянно ищу новые подходы и технологии, чтобы создавать фотографии, которые не просто красивы, а являются настоящим искусством.
        </p>
    `;

    aboutImageContainer.addEventListener('mouseenter', () => {
        aboutTextOverlay.classList.add('opacity-100');
        document.getElementById('about-text-content').innerHTML = newTextContent;
    });

    aboutImageContainer.addEventListener('mouseleave', () => {
        aboutTextOverlay.classList.remove('opacity-100');
        document.getElementById('about-text-content').innerHTML = initialTextContent;
    });

    // JS для копирования email
    const copyEmailBtn = document.getElementById('copy-email-btn');
    const emailFooter = document.getElementById('email-footer');
    copyEmailBtn.addEventListener('click', () => {
        const emailText = emailFooter.textContent;
        const tempInput = document.createElement('input');
        tempInput.value = emailText;
        document.body.appendChild(tempInput);
        tempInput.select();
        document.execCommand('copy');
        document.body.removeChild(tempInput);
        
        // Простая визуальная обратная связь
        const originalIcon = copyEmailBtn.innerHTML;
        copyEmailBtn.innerHTML = '<i class="fas fa-check text-green-400"></i>';
        setTimeout(() => {
            copyEmailBtn.innerHTML = originalIcon;
        }, 2000);
    });

    // Кастомный курсор
    const customCursor = document.getElementById('custom-cursor');
    document.addEventListener('mousemove', (e) => {
        customCursor.style.left = e.clientX + 'px';
        customCursor.style.top = e.clientY + 'px';
    });
    
    document.querySelectorAll('.interactive-element').forEach(el => {
        el.addEventListener('mouseenter', () => document.body.classList.add('hover-effect'));
        el.addEventListener('mouseleave', () => document.body.classList.remove('hover-effect'));
    });
});
