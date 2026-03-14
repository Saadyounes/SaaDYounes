document.addEventListener('DOMContentLoaded', () => {

    // ==========================================
    // CUSTOM CURSOR
    // ==========================================
    const dot = document.getElementById('cursorDot');
    const ring = document.getElementById('cursorRing');
    let mouseX = 0, mouseY = 0;
    let ringX = 0, ringY = 0;
    const isMobile = window.innerWidth <= 768;

    if (!isMobile && dot && ring) {
        document.addEventListener('mousemove', e => {
            mouseX = e.clientX;
            mouseY = e.clientY;
            dot.style.left = mouseX - 4 + 'px';
            dot.style.top = mouseY - 4 + 'px';
        });

        function animateRing() {
            ringX += (mouseX - ringX) * 0.12;
            ringY += (mouseY - ringY) * 0.12;
            ring.style.left = ringX - 20 + 'px';
            ring.style.top = ringY - 20 + 'px';
            requestAnimationFrame(animateRing);
        }
        animateRing();

        document.querySelectorAll('a, button, .magnetic, .package-card, .page').forEach(el => {
            el.addEventListener('mouseenter', () => ring.classList.add('hovering'));
            el.addEventListener('mouseleave', () => ring.classList.remove('hovering'));
        });
    }

    // ==========================================
    // MAGNETIC ELEMENTS
    // ==========================================
    if (!isMobile) {
        document.querySelectorAll('.magnetic').forEach(el => {
            el.addEventListener('mousemove', e => {
                const rect = el.getBoundingClientRect();
                const x = e.clientX - rect.left - rect.width / 2;
                const y = e.clientY - rect.top - rect.height / 2;
                el.style.transform = `translate(${x * 0.2}px, ${y * 0.2}px)`;
            });
            el.addEventListener('mouseleave', () => {
                el.style.transform = '';
            });
        });
    }

    // ==========================================
    // LOADER
    // ==========================================
    const loader = document.getElementById('loader');
    window.addEventListener('load', () => {
        setTimeout(() => loader.classList.add('hidden'), 2200);
    });
    setTimeout(() => loader.classList.add('hidden'), 5000);

    // ==========================================
    // PARTICLE SYSTEM
    // ==========================================
    const canvas = document.getElementById('particles');
    if (canvas) {
        const ctx = canvas.getContext('2d');
        let particles = [];
        const particleCount = isMobile ? 30 : 60;

        function resizeCanvas() {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        }
        resizeCanvas();
        window.addEventListener('resize', resizeCanvas);

        class Particle {
            constructor() {
                this.reset();
            }
            reset() {
                this.x = Math.random() * canvas.width;
                this.y = Math.random() * canvas.height;
                this.size = Math.random() * 2 + 0.5;
                this.speedX = (Math.random() - 0.5) * 0.5;
                this.speedY = (Math.random() - 0.5) * 0.5;
                this.opacity = Math.random() * 0.4 + 0.1;
                this.pulse = Math.random() * Math.PI * 2;
            }
            update() {
                this.x += this.speedX;
                this.y += this.speedY;
                this.pulse += 0.02;
                this.currentOpacity = this.opacity * (0.6 + Math.sin(this.pulse) * 0.4);
                if (this.x < 0 || this.x > canvas.width || this.y < 0 || this.y > canvas.height) {
                    this.reset();
                }
            }
            draw() {
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(200, 164, 92, ${this.currentOpacity})`;
                ctx.fill();
            }
        }

        for (let i = 0; i < particleCount; i++) {
            particles.push(new Particle());
        }

        function drawLines() {
            for (let i = 0; i < particles.length; i++) {
                for (let j = i + 1; j < particles.length; j++) {
                    const dx = particles[i].x - particles[j].x;
                    const dy = particles[i].y - particles[j].y;
                    const dist = Math.sqrt(dx * dx + dy * dy);
                    if (dist < 120) {
                        ctx.beginPath();
                        ctx.moveTo(particles[i].x, particles[i].y);
                        ctx.lineTo(particles[j].x, particles[j].y);
                        ctx.strokeStyle = `rgba(200, 164, 92, ${0.06 * (1 - dist / 120)})`;
                        ctx.lineWidth = 0.5;
                        ctx.stroke();
                    }
                }
            }
        }

        function animateParticles() {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            particles.forEach(p => {
                p.update();
                p.draw();
            });
            drawLines();
            requestAnimationFrame(animateParticles);
        }
        animateParticles();
    }

    // ==========================================
    // NAVBAR
    // ==========================================
    const navbar = document.getElementById('navbar');
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');

    let lastScroll = 0;
    window.addEventListener('scroll', () => {
        const scrollY = window.scrollY;
        navbar.classList.toggle('scrolled', scrollY > 50);

        if (scrollY > lastScroll && scrollY > 300) {
            navbar.style.transform = 'translateY(-100%)';
        } else {
            navbar.style.transform = 'translateY(0)';
        }
        lastScroll = scrollY;
    });

    navToggle.addEventListener('click', () => {
        navToggle.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navToggle.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });

    const sections = document.querySelectorAll('section[id]');
    function updateActiveNav() {
        const scrollPos = window.scrollY + 200;
        sections.forEach(section => {
            const top = section.offsetTop;
            const height = section.offsetHeight;
            const id = section.getAttribute('id');
            const link = document.querySelector(`.nav-link[href="#${id}"]`);
            if (link) {
                link.classList.toggle('active', scrollPos >= top && scrollPos < top + height);
            }
        });
    }
    window.addEventListener('scroll', updateActiveNav);

    // ==========================================
    // HERO SLIDESHOW (with crossfade)
    // ==========================================
    const heroSlides = document.querySelectorAll('.hero-slide');
    let currentSlide = 0;

    function nextHeroSlide() {
        heroSlides[currentSlide].classList.remove('active');
        currentSlide = (currentSlide + 1) % heroSlides.length;
        heroSlides[currentSlide].classList.add('active');
    }
    setInterval(nextHeroSlide, 5000);

    // ==========================================
    // TYPED TEXT EFFECT
    // ==========================================
    const typedEl = document.getElementById('typedText');
    if (typedEl) {
        const phrases = [
            'نحول لحظاتكم إلى ذكريات خالدة',
            'تصوير زفاف احترافي',
            'كل لحظة تستحق أن تُخلّد',
            'صور تتحدث عنكم'
        ];
        let phraseIdx = 0, charIdx = 0, isDeleting = false;

        function typeWriter() {
            const current = phrases[phraseIdx];
            if (!isDeleting) {
                typedEl.textContent = current.substring(0, charIdx + 1);
                charIdx++;
                if (charIdx === current.length) {
                    setTimeout(() => { isDeleting = true; typeWriter(); }, 2000);
                    return;
                }
            } else {
                typedEl.textContent = current.substring(0, charIdx - 1);
                charIdx--;
                if (charIdx === 0) {
                    isDeleting = false;
                    phraseIdx = (phraseIdx + 1) % phrases.length;
                }
            }
            setTimeout(typeWriter, isDeleting ? 30 : 60);
        }
        setTimeout(typeWriter, 2000);
    }

    // ==========================================
    // PARALLAX ON SCROLL
    // ==========================================
    window.addEventListener('scroll', () => {
        const scrollY = window.scrollY;
        const hero = document.querySelector('.hero-content');
        if (hero && scrollY < window.innerHeight) {
            hero.style.transform = `translateY(${scrollY * 0.3}px)`;
            hero.style.opacity = 1 - scrollY / (window.innerHeight * 0.8);
        }
    });

    // ==========================================
    // BOOK FLIP
    // ==========================================
    const pages = document.querySelectorAll('.page');
    const prevBtn = document.getElementById('prevPage');
    const nextBtn = document.getElementById('nextPage');
    const currentPageEl = document.getElementById('currentPage');
    const totalPagesEl = document.getElementById('totalPages');
    const progressBar = document.getElementById('pageProgressBar');
    let currentPage = 0;
    const totalPages = pages.length;

    if (totalPagesEl) totalPagesEl.textContent = totalPages;

    function updatePageCounter() {
        if (currentPageEl) currentPageEl.textContent = currentPage + 1;
        if (prevBtn) prevBtn.disabled = currentPage === 0;
        if (nextBtn) nextBtn.disabled = currentPage >= totalPages;
        if (progressBar) {
            progressBar.style.width = ((currentPage + 1) / (totalPages + 1)) * 100 + '%';
        }
    }

    function flipForward() {
        if (currentPage >= totalPages) return;
        const page = pages[currentPage];
        page.classList.add('flipping');
        page.classList.add('flipped');
        setTimeout(() => page.classList.remove('flipping'), 1000);
        currentPage++;
        updatePageCounter();
    }

    function flipBackward() {
        if (currentPage <= 0) return;
        currentPage--;
        const page = pages[currentPage];
        page.classList.add('flipping');
        page.classList.remove('flipped');
        setTimeout(() => page.classList.remove('flipping'), 1000);
        updatePageCounter();
    }

    if (nextBtn) nextBtn.addEventListener('click', flipForward);
    if (prevBtn) prevBtn.addEventListener('click', flipBackward);

    pages.forEach(page => {
        page.addEventListener('click', () => {
            if (page.classList.contains('flipped')) flipBackward();
            else flipForward();
        });
    });

    updatePageCounter();

    // Book keyboard navigation
    document.addEventListener('keydown', e => {
        if (e.key === 'ArrowLeft') flipForward();
        if (e.key === 'ArrowRight') flipBackward();
    });

    // ==========================================
    // MOBILE GALLERY
    // ==========================================
    const mobileTrack = document.getElementById('mobileTrack');
    const mobileDots = document.getElementById('mobileDots');
    const mobileGallery = document.getElementById('mobileGallery');

    if (mobileTrack && mobileDots) {
        const slides = mobileTrack.querySelectorAll('.mobile-slide');
        let mobileIndex = 0;
        let startX = 0;
        let isDragging = false;

        slides.forEach((_, i) => {
            const dot = document.createElement('div');
            dot.classList.add('mobile-dot');
            if (i === 0) dot.classList.add('active');
            dot.addEventListener('click', () => goToSlide(i));
            mobileDots.appendChild(dot);
        });

        function goToSlide(index) {
            mobileIndex = Math.max(0, Math.min(index, slides.length - 1));
            mobileTrack.style.transform = `translateX(${mobileIndex * 100}%)`;
            mobileDots.querySelectorAll('.mobile-dot').forEach((d, i) => {
                d.classList.toggle('active', i === mobileIndex);
            });
        }

        mobileGallery.addEventListener('touchstart', e => {
            startX = e.touches[0].clientX;
            isDragging = true;
        }, { passive: true });

        mobileGallery.addEventListener('touchend', e => {
            if (!isDragging) return;
            isDragging = false;
            const diff = startX - e.changedTouches[0].clientX;
            if (Math.abs(diff) > 50) {
                if (diff > 0) goToSlide(mobileIndex + 1);
                else goToSlide(mobileIndex - 1);
            }
        }, { passive: true });

        let mobileAutoplay = setInterval(() => {
            if (mobileGallery && getComputedStyle(mobileGallery).display !== 'none') {
                goToSlide((mobileIndex + 1) % slides.length);
            }
        }, 4000);

        mobileGallery.addEventListener('touchstart', () => clearInterval(mobileAutoplay), { passive: true });
    }

    // ==========================================
    // SCROLL REVEAL (staggered)
    // ==========================================
    const revealElements = document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right, .reveal-scale');

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const delay = entry.target.getAttribute('data-delay') || 0;
                setTimeout(() => entry.target.classList.add('revealed'), parseInt(delay));
                revealObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12, rootMargin: '0px 0px -50px 0px' });

    revealElements.forEach(el => revealObserver.observe(el));

    // ==========================================
    // COUNTER ANIMATION (improved)
    // ==========================================
    const counters = document.querySelectorAll('.stat-number');

    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const el = entry.target;
                const target = parseInt(el.getAttribute('data-count'));
                const duration = 2500;
                const startTime = performance.now();

                function easeOutQuart(t) {
                    return 1 - Math.pow(1 - t, 4);
                }

                function updateCounter(currentTime) {
                    const elapsed = currentTime - startTime;
                    const progress = Math.min(elapsed / duration, 1);
                    const value = Math.floor(easeOutQuart(progress) * target);
                    el.textContent = value;
                    if (progress < 1) {
                        requestAnimationFrame(updateCounter);
                    } else {
                        el.textContent = target + '+';
                    }
                }
                requestAnimationFrame(updateCounter);
                counterObserver.unobserve(el);
            }
        });
    }, { threshold: 0.5 });

    counters.forEach(c => counterObserver.observe(c));

    // ==========================================
    // PACKAGE CARD TILT
    // ==========================================
    if (!isMobile) {
        document.querySelectorAll('.package-card').forEach(card => {
            const glow = card.querySelector('.card-glow');
            card.addEventListener('mousemove', e => {
                const rect = card.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                if (glow) {
                    glow.style.left = x - rect.width + 'px';
                    glow.style.top = y - rect.height + 'px';
                }
            });
        });
    }

    // ==========================================
    // SMOOTH SCROLL
    // ==========================================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const offset = navbar.offsetHeight;
                const top = target.getBoundingClientRect().top + window.scrollY - offset;
                window.scrollTo({ top, behavior: 'smooth' });
            }
        });
    });

    // ==========================================
    // SECTION PARALLAX LINES
    // ==========================================
    window.addEventListener('scroll', () => {
        document.querySelectorAll('.section-tag').forEach(tag => {
            const rect = tag.getBoundingClientRect();
            if (rect.top < window.innerHeight && rect.bottom > 0) {
                const progress = (window.innerHeight - rect.top) / (window.innerHeight + rect.height);
                const beforeEl = tag.style;
                beforeEl.setProperty('--line-width', Math.min(progress * 50, 30) + 'px');
            }
        });
    });

    // ==========================================
    // WEDDING MUSIC PLAYER (Web Audio API)
    // ==========================================
    const musicToggle = document.getElementById('musicToggle');
    const musicIconOff = document.getElementById('musicIconOff');
    const musicIconOn = document.getElementById('musicIconOn');

    const weddingMusic = {
        ctx: null,
        playing: false,
        masterGain: null,
        schedulerTimer: null,
        noteIndex: 0,
        nextNoteTime: 0,
        tempo: 160,

        init() {
            this.ctx = new (window.AudioContext || window.webkitAudioContext)();
            this.masterGain = this.ctx.createGain();
            this.masterGain.gain.value = 0.35;

            this.compressor = this.ctx.createDynamicsCompressor();
            this.compressor.threshold.value = -20;
            this.compressor.knee.value = 10;
            this.compressor.ratio.value = 4;
            this.compressor.attack.value = 0.003;
            this.compressor.release.value = 0.15;

            this.reverbDelay = this.ctx.createDelay();
            this.reverbDelay.delayTime.value = 0.08;
            const feedback = this.ctx.createGain();
            feedback.gain.value = 0.22;
            this.reverbDelay.connect(feedback);
            feedback.connect(this.reverbDelay);

            this.dryNode = this.ctx.createGain();
            this.dryNode.gain.value = 0.8;
            this.wetNode = this.ctx.createGain();
            this.wetNode.gain.value = 0.3;

            this.dryNode.connect(this.compressor);
            this.wetNode.connect(this.reverbDelay);
            this.reverbDelay.connect(this.compressor);
            this.compressor.connect(this.masterGain);
            this.masterGain.connect(this.ctx.destination);
        },

        synth(freq, start, dur, type, vol) {
            const o = this.ctx.createOscillator();
            const g = this.ctx.createGain();
            o.type = type;
            o.frequency.setValueAtTime(freq, start);
            g.gain.setValueAtTime(0, start);
            g.gain.linearRampToValueAtTime(vol, start + 0.008);
            g.gain.setValueAtTime(vol * 0.85, start + 0.03);
            g.gain.exponentialRampToValueAtTime(0.001, start + dur);
            o.connect(g);
            g.connect(this.dryNode);
            g.connect(this.wetNode);
            o.start(start);
            o.stop(start + dur + 0.01);
        },

        superSaw(freq, start, dur, vol) {
            const detunes = [-12, -7, 0, 7, 12];
            detunes.forEach(d => {
                const o = this.ctx.createOscillator();
                const g = this.ctx.createGain();
                o.type = 'sawtooth';
                o.frequency.setValueAtTime(freq, start);
                o.detune.value = d;
                g.gain.setValueAtTime(0, start);
                g.gain.linearRampToValueAtTime(vol / detunes.length, start + 0.01);
                g.gain.exponentialRampToValueAtTime(0.001, start + dur);
                o.connect(g);
                g.connect(this.dryNode);
                g.connect(this.wetNode);
                o.start(start);
                o.stop(start + dur + 0.01);
            });
        },

        noise(start, dur, vol, freq) {
            const bufSize = Math.max(1, Math.floor(this.ctx.sampleRate * dur));
            const buf = this.ctx.createBuffer(1, bufSize, this.ctx.sampleRate);
            const data = buf.getChannelData(0);
            for (let i = 0; i < bufSize; i++) data[i] = Math.random() * 2 - 1;
            const src = this.ctx.createBufferSource();
            src.buffer = buf;
            const bp = this.ctx.createBiquadFilter();
            bp.type = 'bandpass';
            bp.frequency.value = freq || 6000;
            bp.Q.value = 1.2;
            const g = this.ctx.createGain();
            g.gain.setValueAtTime(vol, start);
            g.gain.exponentialRampToValueAtTime(0.001, start + dur);
            src.connect(bp);
            bp.connect(g);
            g.connect(this.dryNode);
            src.start(start);
            src.stop(start + dur + 0.01);
        },

        kick(start, hard) {
            const o = this.ctx.createOscillator();
            const g = this.ctx.createGain();
            o.type = 'sine';
            const startFreq = hard ? 200 : 160;
            o.frequency.setValueAtTime(startFreq, start);
            o.frequency.exponentialRampToValueAtTime(30, start + 0.15);
            const vol = hard ? 0.35 : 0.28;
            g.gain.setValueAtTime(vol, start);
            g.gain.exponentialRampToValueAtTime(0.001, start + 0.25);
            o.connect(g);
            g.connect(this.dryNode);
            o.start(start);
            o.stop(start + 0.27);
            this.noise(start, 0.03, 0.06, 3000);
        },

        snare(start) {
            const o = this.ctx.createOscillator();
            const g = this.ctx.createGain();
            o.type = 'triangle';
            o.frequency.setValueAtTime(250, start);
            o.frequency.exponentialRampToValueAtTime(120, start + 0.05);
            g.gain.setValueAtTime(0.18, start);
            g.gain.exponentialRampToValueAtTime(0.001, start + 0.12);
            o.connect(g);
            g.connect(this.dryNode);
            o.start(start);
            o.stop(start + 0.14);
            this.noise(start, 0.1, 0.12, 7000);
        },

        hihat(start, open) {
            const dur = open ? 0.12 : 0.04;
            const vol = open ? 0.07 : 0.05;
            this.noise(start, dur, vol, 10000);
        },

        scheduleBar() {
            const beat = 60 / this.tempo;
            const half = beat / 2;
            const quarter = beat / 4;

            const scale = [
                146.83, 164.81, 174.61, 196.00, 220.00, 233.08, 261.63, 293.66,
                329.63, 349.23, 392.00, 440.00, 466.16, 523.25, 587.33
            ];

            const melodyPatterns = [
                [7,7,9,7, 10,9,7,5, 7,7,9,7, 12,10,9,7],
                [5,7,9,10, 12,10,9,7, 5,7,9,12, 14,12,10,9],
                [10,9,7,5, 7,9,10,12, 10,9,7,9, 10,12,14,12],
                [7,5,3,5, 7,9,10,12, 14,12,10,9, 7,5,7,9],
                [12,14,12,10, 9,7,9,10, 12,10,9,7, 5,7,9,10],
                [3,5,7,9, 10,12,14,12, 10,9,7,5, 3,5,7,10],
                [9,10,12,14, 12,10,9,7, 5,7,9,10, 12,14,12,10],
                [14,12,10,9, 7,5,3,5, 7,9,10,12, 14,12,10,7],
            ];

            const bassPatterns = [
                [0, 0, 3, 4],
                [0, 3, 4, 5],
                [3, 4, 0, 0],
                [4, 3, 0, 4],
            ];

            const barIndex = this.noteIndex % melodyPatterns.length;
            const mel = melodyPatterns[barIndex];
            const bass = bassPatterns[barIndex % bassPatterns.length];
            const t = this.nextNoteTime;
            const section = Math.floor(this.noteIndex / 8) % 3;

            for (let i = 0; i < 16; i++) {
                const noteTime = t + i * quarter;
                const freq = scale[mel[i]];
                this.synth(freq, noteTime, quarter * 0.7, 'square', 0.06);
                this.synth(freq, noteTime, quarter * 0.8, 'triangle', 0.05);
                if (i % 4 === 0) {
                    this.synth(freq * 2, noteTime, quarter * 0.5, 'sine', 0.025);
                }
            }

            if (section >= 1) {
                for (let i = 0; i < 4; i++) {
                    const chordTime = t + i * beat;
                    const root = scale[mel[i * 4]];
                    this.superSaw(root, chordTime, beat * 0.9, 0.05);
                }
            }

            for (let i = 0; i < 4; i++) {
                const bassTime = t + i * beat;
                const bassFreq = scale[bass[i]] / 2;
                this.synth(bassFreq, bassTime, beat * 0.6, 'sawtooth', 0.12);
                this.synth(bassFreq, bassTime, beat * 0.7, 'sine', 0.14);
                this.synth(bassFreq, bassTime + half, beat * 0.3, 'square', 0.06);
            }

            for (let i = 0; i < 4; i++) {
                const bTime = t + i * beat;
                this.kick(bTime, i === 0);
                this.snare(bTime + half);
                this.hihat(bTime, false);
                this.hihat(bTime + quarter, false);
                this.hihat(bTime + half, true);
                this.hihat(bTime + half + quarter, false);
            }

            if (barIndex % 4 === 3) {
                for (let i = 0; i < 4; i++) {
                    this.snare(t + beat * 3 + quarter * i);
                }
            }

            if (section === 2) {
                for (let i = 0; i < 8; i++) {
                    const arpTime = t + i * half;
                    const arpIdx = [0, 4, 7, 10, 12, 10, 7, 4][i];
                    this.synth(scale[arpIdx] * 2, arpTime, half * 0.6, 'sine', 0.04);
                }
            }

            this.nextNoteTime += beat * 4;
            this.noteIndex++;
        },

        scheduler() {
            while (this.nextNoteTime < this.ctx.currentTime + 0.3) {
                this.scheduleBar();
            }
        },

        play() {
            if (!this.ctx) this.init();
            if (this.ctx.state === 'suspended') this.ctx.resume();
            this.playing = true;
            this.noteIndex = 0;
            this.nextNoteTime = this.ctx.currentTime + 0.05;
            this.schedulerTimer = setInterval(() => this.scheduler(), 60);
        },

        stop() {
            this.playing = false;
            if (this.schedulerTimer) {
                clearInterval(this.schedulerTimer);
                this.schedulerTimer = null;
            }
        },

        toggle() {
            if (this.playing) this.stop();
            else this.play();
            return this.playing;
        }
    };

    if (musicToggle) {
        musicToggle.addEventListener('click', () => {
            const isPlaying = weddingMusic.toggle();
            musicToggle.classList.toggle('playing', isPlaying);
            musicIconOff.style.display = isPlaying ? 'none' : 'flex';
            musicIconOn.style.display = isPlaying ? 'flex' : 'none';
        });
    }

});
