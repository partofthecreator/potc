/**
 * SCRIPT.JS - Part of the Creator (POTC) Engine
 */

document.addEventListener('DOMContentLoaded', () => {
    if (typeof POTC_CONFIG === 'undefined') {
        console.error("POTC_CONFIG is missing!");
        return;
    }

    // 1. Hero
    initHeroSection();
    
    // 2. Typewriter Effect
    initTypewriter();

    // 3. Polaroid Carousel (5 platforms)
    initPolaroidCarousel();

    // 4. YouTube Cinema Player (Smart Dual Engine: Native Embed on Web, Poster Fallback on Local Disk)
    initYouTubeCinema();

    // 5. Media Grid & Countdown Timer
    initMediaGridAndCountdown();

    // 6. Live Statistics Counter
    initAutomaticRealStats();

    // 7. Scroll Reveal & Utilities
    initScrollEffects();
});

/* ==========================================================================
   1. HERO INITIALIZATION
   ========================================================================== */
function initHeroSection() {
    const tagline = document.getElementById('hero-tagline');
    if (tagline && POTC_CONFIG.creator.tagline) {
        tagline.textContent = POTC_CONFIG.creator.tagline;
    }
}

/* ==========================================================================
   2. TYPEWRITER EFFECT
   ========================================================================== */
function initTypewriter() {
    const typewriterElement = document.getElementById('typewriter-text');
    if (!typewriterElement) return;

    const texts = POTC_CONFIG.creator.typewriterTexts || ["Creation • Analysis • Community"];
    let textIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typingSpeed = 70;

    function type() {
        const currentText = texts[textIndex];
        
        if (isDeleting) {
            typewriterElement.textContent = currentText.substring(0, charIndex - 1);
            charIndex--;
            typingSpeed = 35;
        } else {
            typewriterElement.textContent = currentText.substring(0, charIndex + 1);
            charIndex++;
            typingSpeed = 70;
        }

        if (!isDeleting && charIndex === currentText.length) {
            typingSpeed = 2400;
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            textIndex = (textIndex + 1) % texts.length;
            typingSpeed = 400;
        }

        setTimeout(type, typingSpeed);
    }

    type();
}

/* ==========================================================================
   3. POLAROID CAROUSEL ENGINE (5 PLATFORMS)
   ========================================================================== */
function initPolaroidCarousel() {
    const polaroids = POTC_CONFIG.polaroids;
    if (!polaroids || polaroids.length === 0) return;

    let currentIndex = 0;
    let autoPlayTimer = null;

    const badge = document.getElementById('polaroid-badge');
    const image = document.getElementById('polaroid-image');
    const title = document.getElementById('polaroid-title');
    const desc = document.getElementById('polaroid-desc');
    const link = document.getElementById('polaroid-link');
    const btnText = document.getElementById('polaroid-btn-text');
    const dotsContainer = document.getElementById('polaroid-dots');
    const prevBtn = document.getElementById('polaroid-prev');
    const nextBtn = document.getElementById('polaroid-next');
    const polaroidCard = document.getElementById('polaroid-card');

    if (dotsContainer) {
        dotsContainer.innerHTML = '';
        polaroids.forEach((_, idx) => {
            const dot = document.createElement('div');
            dot.classList.add('dot');
            if (idx === 0) dot.classList.add('active');
            dot.addEventListener('click', () => goToSlide(idx));
            dotsContainer.appendChild(dot);
        });
    }

    function updateSlide(index) {
        currentIndex = index;
        const item = polaroids[currentIndex];

        if (polaroidCard) {
            polaroidCard.style.opacity = '0';
            polaroidCard.style.transform = 'translateY(8px) scale(0.98)';
        }

        setTimeout(() => {
            if (badge) badge.textContent = item.badge;
            if (image) {
                image.src = item.image;
                image.alt = item.title;
            }
            if (title) title.textContent = item.title;
            if (desc) desc.textContent = item.description;
            if (link) link.href = item.link;
            if (btnText) btnText.textContent = item.buttonText || "Learn More";

            if (dotsContainer) {
                const dots = dotsContainer.querySelectorAll('.dot');
                dots.forEach((d, i) => {
                    d.classList.toggle('active', i === currentIndex);
                });
            }

            if (polaroidCard) {
                polaroidCard.style.opacity = '1';
                polaroidCard.style.transform = 'translateY(0) scale(1)';
            }
        }, 180);
    }

    function goToSlide(index) {
        updateSlide(index);
        resetAutoPlay();
    }

    function nextSlide() {
        const nextIdx = (currentIndex + 1) % polaroids.length;
        goToSlide(nextIdx);
    }

    function prevSlide() {
        const prevIdx = (currentIndex - 1 + polaroids.length) % polaroids.length;
        goToSlide(prevIdx);
    }

    if (nextBtn) nextBtn.addEventListener('click', nextSlide);
    if (prevBtn) prevBtn.addEventListener('click', prevSlide);

    function startAutoPlay() {
        autoPlayTimer = setInterval(nextSlide, 5000);
    }

    function resetAutoPlay() {
        clearInterval(autoPlayTimer);
        startAutoPlay();
    }

    if (polaroidCard) {
        polaroidCard.addEventListener('mouseenter', () => clearInterval(autoPlayTimer));
        polaroidCard.addEventListener('mouseleave', startAutoPlay);
    }

    updateSlide(0);
    startAutoPlay();
}

/* ==========================================================================
   4. YOUTUBE CINEMA PLAYER (DUAL ENGINE: EMBED ON HTTP/HTTPS, POSTER ON FILE://)
   ========================================================================== */
function initYouTubeCinema() {
    const ytSection = POTC_CONFIG.youtubeSection;
    if (!ytSection) return;

    const container = document.getElementById('yt-player-container');
    const titleEl = document.getElementById('yt-video-title');
    const descEl = document.getElementById('yt-video-desc');
    const tabLatest = document.getElementById('tab-latest');
    const tabPopular = document.getElementById('tab-popular');

    function renderVideo(video) {
        if (!video || !container) return;

        if (titleEl) titleEl.textContent = video.title || '';
        if (descEl) descEl.textContent = video.description || '';

        const isFileProtocol = window.location.protocol === 'file:';

        if (video.embedUrl && !isFileProtocol) {
            container.innerHTML = `
                <iframe id="yt-iframe" src="${video.embedUrl}" title="${video.title}" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>
            `;
        } else {
            let imgSrc = video.image;
            if (!imgSrc && video.id) {
                imgSrc = `https://img.youtube.com/vi/${video.id}/maxresdefault.jpg`;
            }
            if (!imgSrc) {
                imgSrc = 'youtube2.png';
            }
            const targetUrl = video.url || 'https://www.youtube.com/@PartofTheCreator';

            container.innerHTML = `
                <a href="${targetUrl}" target="_blank" rel="noopener noreferrer" class="yt-poster-wrapper" title="Watch on YouTube">
                    <img src="${imgSrc}" alt="${video.title}" class="yt-poster-img">
                    <div class="yt-play-button">
                        <svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z" fill="currentColor"/></svg>
                    </div>
                </a>
            `;
        }
    }

    if (tabLatest) {
        tabLatest.addEventListener('click', () => {
            if (tabLatest.classList.contains('active')) return;
            tabLatest.classList.add('active');
            if (tabPopular) tabPopular.classList.remove('active');
            renderVideo(ytSection.latestVideo);
        });
    }

    if (tabPopular) {
        tabPopular.addEventListener('click', () => {
            if (tabPopular.classList.contains('active')) return;
            tabPopular.classList.add('active');
            if (tabLatest) tabLatest.classList.remove('active');
            renderVideo(ytSection.mostPopular);
        });
    }

    // Default: render Latest Video
    renderVideo(ytSection.latestVideo || ytSection.mostPopular);
}

/* ==========================================================================
   5. MEDIA GRID & COUNTDOWN TIMER
   ========================================================================== */
function initMediaGridAndCountdown() {
    const media = POTC_CONFIG.mediaGrid;
    if (!media) return;

    const tiktokContainer = document.querySelector('.tiktok-card .vertical-media-preview');
    const igContainer = document.querySelector('.ig-card .vertical-media-preview');

    if (tiktokContainer) {
        tiktokContainer.innerHTML = `
            <blockquote class="tiktok-embed" cite="https://www.tiktok.com/@partofthecreator" data-unique-id="partofthecreator" data-embed-type="creator" style="width:100%; margin:0;">
                <section><a target="_blank" href="https://www.tiktok.com/@partofthecreator">@partofthecreator</a></section>
            </blockquote>
        `;
        if (!document.getElementById('tiktok-embed-script')) {
            const ttScript = document.createElement('script');
            ttScript.id = 'tiktok-embed-script';
            ttScript.src = 'https://www.tiktok.com/embed.js';
            ttScript.async = true;
            document.body.appendChild(ttScript);
        }
    }

    if (igContainer) {
        igContainer.innerHTML = `
            <iframe src="${media.instagramReel?.embedUrl || 'https://www.instagram.com/partofthecreator/embed'}" class="social-embed-iframe" title="Instagram Embed" frameborder="0" allowfullscreen></iframe>
        `;
    }

    if (media.nextVideoTeaser) {
        const teaser = media.nextVideoTeaser;
        const tTitle = document.getElementById('teaser-title');
        const tDesc = document.getElementById('teaser-desc');
        const tThumb = document.getElementById('teaser-thumb');
        const tBadge = document.getElementById('teaser-badge');
        const dtText = document.getElementById('release-datetime-text');

        if (tTitle && teaser.title) tTitle.textContent = teaser.title;
        if (tDesc && teaser.description) tDesc.textContent = teaser.description;
        if (tThumb && teaser.thumbnail) tThumb.src = teaser.thumbnail;
        if (tBadge && teaser.badge) tBadge.textContent = teaser.badge;
        if (dtText && teaser.releaseText) dtText.textContent = teaser.releaseText;

        if (teaser.launchDate) {
            startCountdown(teaser.launchDate);
        }
    }
}

function startCountdown(targetDateStr) {
    const daysEl = document.getElementById('cd-days');
    const hoursEl = document.getElementById('cd-hours');
    const minsEl = document.getElementById('cd-minutes');
    const secsEl = document.getElementById('cd-seconds');

    const targetDate = new Date(targetDateStr).getTime();

    function update() {
        const now = new Date().getTime();
        const difference = targetDate - now;

        if (difference <= 0) {
            if (daysEl) daysEl.textContent = "00";
            if (hoursEl) hoursEl.textContent = "00";
            if (minsEl) minsEl.textContent = "00";
            if (secsEl) secsEl.textContent = "00";
            return;
        }

        const days = Math.floor(difference / (1000 * 60 * 60 * 24));
        const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((difference % (1000 * 60)) / (1000 * 60));
        const seconds = Math.floor((difference % (1000 * 60)) / 1000);

        if (daysEl) daysEl.textContent = days < 10 ? `0${days}` : days;
        if (hoursEl) hoursEl.textContent = hours < 10 ? `0${hours}` : hours;
        if (minsEl) minsEl.textContent = minutes < 10 ? `0${minutes}` : minutes;
        if (secsEl) secsEl.textContent = seconds < 10 ? `0${seconds}` : seconds;
    }

    update();
    setInterval(update, 1000);
}

/* ==========================================================================
   6. AUTOMATIC REAL LIVE STATS COUNTER
   ========================================================================== */
function initAutomaticRealStats() {
    const stats = POTC_CONFIG.stats;
    const grid = document.getElementById('stats-grid');
    if (!stats || !grid) return;

    grid.innerHTML = '';

    stats.forEach(stat => {
        const card = document.createElement('div');
        card.className = 'stat-card';

        card.innerHTML = `
            <div class="stat-number" id="stat-val-${stat.id}">0${stat.suffix}</div>
            <div class="stat-label">${stat.label}</div>
            <div class="stat-platform">${stat.platform}</div>
        `;

        grid.appendChild(card);
    });

    let animated = false;
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !animated) {
                animated = true;
                animateNumbers();
            }
        });
    }, { threshold: 0.2 });

    observer.observe(grid);

    function animateNumbers() {
        const statCards = grid.querySelectorAll('.stat-card');
        
        statCards.forEach((card, idx) => {
            const statData = stats[idx];
            const numEl = card.querySelector('.stat-number');
            const target = statData.value;
            const suffix = statData.suffix || '';
            const duration = 1200;
            const stepTime = 25;
            const steps = duration / stepTime;
            const increment = target / steps;
            let current = 0;

            const timer = setInterval(() => {
                current += increment;
                if (current >= target) {
                    current = target;
                    clearInterval(timer);
                }
                numEl.textContent = Math.floor(current) + suffix;
            }, stepTime);
        });
    }
}

/* ==========================================================================
   7. SCROLL REVEAL & UTILITIES
   ========================================================================== */
function initScrollEffects() {
    const reveals = document.querySelectorAll('.reveal');

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, {
        threshold: 0.08,
        rootMargin: "0px 0px -40px 0px"
    });

    reveals.forEach(el => revealObserver.observe(el));

    const backToTopBtn = document.getElementById('back-to-top');
    if (backToTopBtn) {
        backToTopBtn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
}
