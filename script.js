/**
 * Awwwards-Quality Cinematic Love Website - Masterpiece Edition
 * Features: PWA, Easter Eggs, Advanced Audio Engine, Advanced Canvas Engine, Modular Architecture.
 */
"use strict";

// ==========================================
// 1. CONFIGURATION (EDIT YOUR DETAILS HERE)
// ==========================================
const CONFIG = {
    // Music (MP3 file URL)
    audioUrl: "https://cdn.pixabay.com/download/audio/2022/05/16/audio_9b6574a441.mp3?filename=romantic-piano-110034.mp3",

    // Dates for Special Modes (Format: MM-DD)
    anniversaryDate: "02-14", // Triggers Anniversary Mode
    birthdayDate: "08-25",    // Triggers Birthday Mode

    // Countdown Target Date
    countdownDate: "February 14, 2025 00:00:00",
    countdownExpiredText: "When the date arrives, our next chapter begins.",

    // Total Days Together Anniversary Start Date
    startDate: "October 24, 2021",

    // Vault Intro Configuration
    intro: {
        pin: "0000",
        rememberUnlock: false, // If true, uses localStorage. If false, uses sessionStorage.
        introMode: true, // Enable or disable the cinematic intro
        introPhotos: [
            "https://images.unsplash.com/photo-1518199266791-5375a83164ba?auto=format&fit=crop&w=600&q=80",
            "https://images.unsplash.com/photo-1529333166437-7750a6dd5a70?auto=format&fit=crop&w=600&q=80"
        ],
        skipIntroEnabled: true,
        pinPhoto: "https://images.unsplash.com/photo-1518199266791-5375a83164ba?auto=format&fit=crop&w=600&q=80",
        pinHeadline: "For Someone Who Owns My Heart",
        pinSubtitle: "A private collection of our memories",
        wrongPinMessage: "That is not our secret.",
        unlockMessage: "Unlocking our memories...",
        showPinDecorations: true
    },

    // Reflection Page (Chapter 3 pauses)
    reflectionPage: {
        paragraph: "We write our names in the quiet places of the world. In the soft light of sunset, in the pages of books we share, and in the unspoken space between hello and forever. This is where we belong.",
        photo: "https://images.unsplash.com/photo-1464746133101-a2c3f88e0dd9?auto=format&fit=crop&w=600&q=80"
    },

    // Hero Section
    hero: {
        title: "Manav & My Love",
        subtitle: "A story of two hearts becoming one."
    },

    // Interactive Journey Timeline (Supports image or video)
    timeline: [
        {
            date: "The First Day",
            title: "When we met",
            text: "The moment our eyes met, I knew there was something magical about you. It was the beginning of my favorite adventure.",
            image: "https://images.unsplash.com/photo-1518199266791-5375a83164ba?auto=format&fit=crop&w=600&q=80"
        },
        {
            date: "Our First Date",
            title: "Sparks flying",
            text: "Hours felt like minutes. We talked, we laughed, and I realized I wanted to spend all my tomorrows with you."
        },
        {
            date: "Falling Deep",
            title: "\"I love you\"",
            text: "Those three little words that changed everything. My heart has belonged to you ever since that beautiful night."
        }
    ],

    // Photo Memory Gallery
    gallery: [
        { url: "https://images.unsplash.com/photo-1518199266791-5375a83164ba?auto=format&fit=crop&w=800&q=80", caption: "Our first trip together." },
        { url: "https://images.unsplash.com/photo-1529333166437-7750a6dd5a70?auto=format&fit=crop&w=800&q=80", caption: "Sunsets and smiles." },
        { url: "https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?auto=format&fit=crop&w=800&q=80", caption: "Endless laughter." },
        { url: "https://images.unsplash.com/photo-1494774157365-9e04c6720e47?auto=format&fit=crop&w=800&q=80", caption: "Forever yours." },
        { url: "https://images.unsplash.com/photo-1511289081-d06dda19034d?auto=format&fit=crop&w=800&q=80", caption: "Holding hands." }
    ],

    // Love Letter
    loveLetter: {
        greeting: "To My Forever,",
        paragraphs: "You are the peace in my chaos and the light in my darkest days. Every morning I wake up grateful for your presence in my life. Your smile is my favorite sight, and your voice is my favorite sound.|I promise to love you, cherish you, and hold your hand through all of life's seasons.",
        signoff: "Forever yours,<br>Manav",
        letterPolaroids: [
            { url: "https://images.unsplash.com/photo-1518199266791-5375a83164ba?auto=format&fit=crop&w=400&q=80", caption: "Our first trip" },
            { url: "https://images.unsplash.com/photo-1529333166437-7750a6dd5a70?auto=format&fit=crop&w=400&q=80", caption: "Under the stars" }
        ]
    },

    // Reasons Cards
    reasons: [
        { icon: "✨", title: "Your Smile", text: "It brightens up my entire world and makes all my worries fade away instantly." },
        { icon: "❤️", title: "Your Heart", text: "The kindness and endless compassion you show to everyone around you is truly inspiring." },
        { icon: "🌟", title: "Your Strength", text: "You face challenges with such grace, making me admire you more every single day." }
    ],

    // Final Surprise
    finalMessage: {
        title: "I Love You.",
        subtitle: "More than words can say.",
        buttonText: "Click for a Surprise"
    }
};
// ==========================================

function escapeHtml(value) {
    return String(value ?? '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

function safeStorageGet(storage, key) {
    try {
        return storage.getItem(key);
    } catch (e) {
        return null;
    }
}

function safeStorageSet(storage, key, value) {
    try {
        storage.setItem(key, value);
    } catch (e) {
        // Ignore storage restrictions (e.g. private mode or sandboxed iframes)
    }
}

function renderMultilineText(element, rawText) {
    if (!element) return;
    element.textContent = '';
    const lines = String(rawText ?? '').split(/<br\s*\/?>|\r?\n/i);
    lines.forEach((line, index) => {
        if (index > 0) element.appendChild(document.createElement('br'));
        element.appendChild(document.createTextNode(line));
    });
}


/**
 * AudioController
 * Handles background music visualization and SFX micro-interactions.
 */
class AudioController {
    constructor() {
        this.bgMusic = document.getElementById('bg-music');
        this.sfxHover = document.getElementById('sfx-hover');
        this.sfxClick = document.getElementById('sfx-click');
        this.sfxSuccess = document.getElementById('sfx-success');

        this.musicToggle = document.getElementById('music-toggle');
        this.sfxToggle = document.getElementById('sfx-toggle');
        this.volSlider = document.getElementById('volume-slider');
        this.visCanvas = document.getElementById('audio-visualizer');

        this.isSfxMuted = true; // SFX muted by default
        this.isPlaying = false;
        this.audioInit = false;

        if (this.visCanvas) {
            this.visCtx = this.visCanvas.getContext('2d');
            this.visCanvas.width = 120;
            this.visCanvas.height = 35;
        }
        if(this.bgMusic) {
            this.bgMusic.src = CONFIG.audioUrl;
        }

        // Add error listeners to prevent uncaught network errors (e.g. 403 Forbidden)
        [this.bgMusic, this.sfxHover, this.sfxClick, this.sfxSuccess].forEach(audioEl => {
            if (audioEl) {
                audioEl.addEventListener('error', () => {
                    console.warn(`Audio element (${audioEl.id}) failed to load`);
                });
            }
        });

        this.initEvents();
    }

    initEvents() {
        if (this.bgMusic && this.volSlider) this.bgMusic.volume = this.volSlider.value;

        // SFX Toggle
        if (this.sfxToggle) {
            this.sfxToggle.setAttribute('aria-pressed', String(!this.isSfxMuted));
            this.sfxToggle.addEventListener('click', () => {
                this.isSfxMuted = !this.isSfxMuted;
                this.sfxToggle.setAttribute('aria-pressed', String(!this.isSfxMuted));
                const sfxOn = this.sfxToggle.querySelector('.sfx-on');
                const sfxOff = this.sfxToggle.querySelector('.sfx-off');
                if (sfxOn) sfxOn.style.display = this.isSfxMuted ? 'none' : 'inline-block';
                if (sfxOff) sfxOff.style.display = this.isSfxMuted ? 'inline-block' : 'none';
                if (!this.isSfxMuted) this.playSfx(this.sfxClick);
            });
        }

        // Music Toggle
        if (this.musicToggle) {
            this.musicToggle.setAttribute('aria-pressed', 'false');
            this.musicToggle.addEventListener('click', () => {
                this.setupWebAudio();
                if (this.audioCtx && this.audioCtx.state === 'suspended') {
                    this.audioCtx.resume().catch(() => {});
                }

                const playIcon = this.musicToggle.querySelector('.play');
                const pauseIcon = this.musicToggle.querySelector('.pause');

                if (this.bgMusic && this.bgMusic.paused) {
                    this.bgMusic.play().then(() => {
                        this.isPlaying = true;
                        this.musicToggle.setAttribute('aria-pressed', 'true');
                        if (playIcon) playIcon.style.display = 'none';
                        if (pauseIcon) pauseIcon.style.display = 'inline-block';
                        this.drawWaveform();
                    }).catch(e => {
                        console.warn("Audio playback failed:", e);
                        this.isPlaying = false;
                        this.musicToggle.setAttribute('aria-pressed', 'false');
                        if (playIcon) playIcon.style.display = 'inline-block';
                        if (pauseIcon) pauseIcon.style.display = 'none';
                        if (this.visCtx && this.visCanvas) {
                            this.visCtx.clearRect(0, 0, this.visCanvas.width, this.visCanvas.height);
                        }
                    });
                } else if (this.bgMusic) {
                    this.bgMusic.pause();
                    this.isPlaying = false;
                    this.musicToggle.setAttribute('aria-pressed', 'false');
                    if (playIcon) playIcon.style.display = 'inline-block';
                    if (pauseIcon) pauseIcon.style.display = 'none';
                    if (this.visCtx && this.visCanvas) {
                        this.visCtx.clearRect(0, 0, this.visCanvas.width, this.visCanvas.height);
                    }
                }
            });
        }

        if (this.volSlider) {
            this.volSlider.addEventListener('input', (e) => {
                if (this.bgMusic) this.bgMusic.volume = e.target.value;
            });
        }

        // Bind SFX to interactions
        this.bindDynamicSfx(document);
    }

    bindDynamicSfx(container = document) {
        container.querySelectorAll('.hover-target:not([data-sfx-hover-bound])').forEach(el => {
            el.setAttribute('data-sfx-hover-bound', 'true');
            el.addEventListener('mouseenter', () => this.playSfx(this.sfxHover));
        });
        container.querySelectorAll('.click-target:not([data-sfx-click-bound]), button:not([data-sfx-click-bound]), .lightbox-trigger:not([data-sfx-click-bound]), .timeline-content:not([data-sfx-click-bound])').forEach(el => {
            el.setAttribute('data-sfx-click-bound', 'true');
            el.addEventListener('click', () => this.playSfx(this.sfxClick));
        });
    }

    playSfx(audioElement) {
        if(this.isSfxMuted || !audioElement) return;
        try {
            audioElement.currentTime = 0;
            audioElement.volume = 0.4;
            const playPromise = audioElement.play();
            if (playPromise !== undefined) {
                playPromise.catch(() => {}); // Ignore play blocks or network failures
            }
        } catch (e) {}
    }

    playSuccess() { this.playSfx(this.sfxSuccess); }
    playClick() { this.playSfx(this.sfxClick); }

    setupWebAudio() {
        if(this.audioInit || !this.bgMusic) return;
        try {
            this.audioCtx = new (window.AudioContext || window.webkitAudioContext)();
            this.analyser = this.audioCtx.createAnalyser();
            this.analyser.fftSize = 128;
            this.analyser.smoothingTimeConstant = 0.8;

            this.source = this.audioCtx.createMediaElementSource(this.bgMusic);
            this.source.connect(this.analyser);
            this.analyser.connect(this.audioCtx.destination);

            this.bufferLength = this.analyser.frequencyBinCount;
            this.dataArray = new Uint8Array(this.bufferLength);
            this.audioInit = true;
        } catch (err) {
            console.warn("WebAudio setup failed or blocked:", err);
            this.audioInit = false;
        }
    }

    drawWaveform() {
        if (!this.isPlaying || !this.analyser || !this.visCtx) return;
        requestAnimationFrame(() => this.drawWaveform());
        this.analyser.getByteTimeDomainData(this.dataArray);

        this.visCtx.clearRect(0, 0, this.visCanvas.width, this.visCanvas.height);
        this.visCtx.lineWidth = 2;
        this.visCtx.strokeStyle = document.documentElement.getAttribute('data-theme') === 'dark' ? '#d4af37' : '#b84462';
        this.visCtx.beginPath();

        const sliceWidth = this.visCanvas.width * 1.0 / this.bufferLength;
        let x = 0;
        for(let i = 0; i < this.bufferLength; i++) {
            const v = this.dataArray[i] / 128.0;
            const y = v * this.visCanvas.height/2;
            if(i === 0) this.visCtx.moveTo(x, y);
            else this.visCtx.lineTo(x, y);
            x += sliceWidth;
        }
        this.visCtx.lineTo(this.visCanvas.width, this.visCanvas.height/2);
        this.visCtx.stroke();
    }
}


/**
 * ParticleEngine
 * Handles high-performance canvas rendering for weather, magic, butterflies, and physics confetti.
 */
class ParticleEngine {
    constructor(isMobile, isLowEnd, prefersReducedMotion) {
        this.canvas = document.getElementById('particle-canvas');
        this.particles = [];
        this.explosions = [];
        this.butterflies = [];
        this.disabled = false;

        if (!this.canvas || prefersReducedMotion) {
            this.disabled = true;
            if (this.canvas) this.canvas.style.display = 'none';
            return;
        }
        this.ctx = this.canvas.getContext('2d', { alpha: true });
        if (!this.ctx) {
            this.disabled = true;
            this.canvas.style.display = 'none';
            return;
        }

        this.isMobile = isMobile;
        this.isLowEnd = isLowEnd;
        this.rafId = null;

        this.resize();
        window.addEventListener('resize', () => this.resize());

        this.initParticles();
        document.addEventListener('visibilitychange', () => {
            if (document.hidden) {
                if (this.rafId) {
                    cancelAnimationFrame(this.rafId);
                    this.rafId = null;
                }
            } else if (!this.disabled && !this.rafId) {
                this.render();
            }
        });
        this.render();
    }

    resize() {
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
    }

    initParticles() {
        const maxParticles = this.isLowEnd ? 15 : (this.isMobile ? 25 : 45);
        for(let i=0; i<maxParticles; i++) {
            this.particles.push(this.createAmbientParticle(true));
        }
        // Add a few butterflies
        if(!this.isLowEnd && !this.isMobile) {
            for(let i=0; i<3; i++) this.butterflies.push(this.createButterfly());
        }
    }

    createAmbientParticle(randomY = false) {
        let p = {
            x: Math.random() * this.canvas.width,
            y: randomY ? Math.random() * this.canvas.height : this.canvas.height + 50,
            size: Math.random() * (this.isMobile ? 10 : 15) + 3,
            speedY: Math.random() * 0.8 + 0.2,
            speedX: (Math.random() - 0.5) * 0.5,
            angle: Math.random() * 360,
            spin: (Math.random() - 0.5) * 2,
            opacity: Math.random() * 0.4 + 0.1,
            life: 100
        };

        const rand = Math.random();
        if(rand > 0.95) p.type = 'shooting-star';
        else if(rand > 0.7) p.type = 'firefly';
        else if(rand > 0.4) p.type = 'heart';
        else p.type = 'petal';

        if (p.type === 'shooting-star') {
            p.speedY = -(Math.random() * 10 + 10);
            p.speedX = (Math.random() - 0.5) * 15;
            p.size = Math.random() * 2 + 1;
            p.opacity = 0;
            p.x = Math.random() * this.canvas.width;
            p.y = Math.random() * (this.canvas.height / 2);
        }
        return p;
    }

    createButterfly() {
        return {
            x: Math.random() * this.canvas.width,
            y: Math.random() * this.canvas.height,
            size: Math.random() * 10 + 10,
            angle: 0,
            flap: 0,
            speed: Math.random() * 1 + 0.5,
            targetX: Math.random() * this.canvas.width,
            targetY: Math.random() * this.canvas.height
        };
    }

    createConfetti(x, y) {
        return {
            x: x, y: y,
            size: Math.random() * 15 + 5,
            speedX: (Math.random() - 0.5) * 25,
            speedY: (Math.random() - 1) * 25,
            gravity: 0.6,
            drag: 0.95,
            angle: Math.random() * 360,
            spin: (Math.random() - 0.5) * 20,
            life: 150,
            type: Math.random() > 0.4 ? 'heart' : 'shape',
            color: `hsl(${Math.random() * 60 + 330}, 90%, 65%)`
        };
    }

    triggerExplosion(x, y) {
        if (this.disabled) return;
        for(let i=0; i<80; i++) this.explosions.push(this.createConfetti(x, y));
    }

    // Called when user clicks heart
    triggerMiniBurst(x, y) {
        if (this.disabled) return;
        for(let i=0; i<10; i++) {
            let p = this.createConfetti(x, y);
            p.speedX *= 0.5; p.speedY *= 0.5;
            this.explosions.push(p);
        }
    }

    render() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        const isDark = document.documentElement.getAttribute('data-theme') === 'dark';

        // Ambient Particles
        for(let i = 0; i < this.particles.length; i++) {
            let p = this.particles[i];

            if (p.type === 'shooting-star') {
                p.x += p.speedX; p.y += p.speedY; p.life--;
                if(p.life > 70) p.opacity += 0.05; else p.opacity -= 0.02;
                if(p.life <= 0 || p.opacity <= 0) this.particles[i] = this.createAmbientParticle();
            } else {
                p.y -= p.speedY; p.x += p.speedX + Math.sin(p.angle * Math.PI / 180) * 0.5; p.angle += p.spin;
                if (p.type === 'firefly') p.opacity = Math.max(0.1, Math.min(p.opacity + Math.sin(Date.now() / 300 + p.x) * 0.01, 0.8));
                if (p.y + p.size < -50) this.particles[i] = this.createAmbientParticle();
            }

            if(p.opacity <= 0) continue;

            this.ctx.save();
            this.ctx.translate(p.x, p.y);
            this.ctx.rotate(p.angle * Math.PI / 180);
            this.ctx.globalAlpha = p.opacity;

            if (p.type === 'heart') {
                this.ctx.fillStyle = isDark ? '#b84462' : '#d65c7a';
                this.ctx.font = `${p.size}px Arial`; this.ctx.fillText('❤', 0, 0);
            } else if (p.type === 'petal') {
                this.ctx.fillStyle = isDark ? '#7e1e36' : '#9c2744';
                this.ctx.beginPath(); this.ctx.ellipse(0, 0, p.size, p.size/2, 0, 0, Math.PI*2); this.ctx.fill();
            } else if (p.type === 'firefly') {
                this.ctx.fillStyle = isDark ? '#d4af37' : '#b38b1f';
                this.ctx.shadowBlur = 10; this.ctx.shadowColor = this.ctx.fillStyle;
                this.ctx.beginPath(); this.ctx.arc(0, 0, 2, 0, Math.PI*2); this.ctx.fill();
            } else if (p.type === 'shooting-star' && isDark) {
                this.ctx.fillStyle = '#ffffff';
                this.ctx.beginPath(); this.ctx.arc(0, 0, p.size, 0, Math.PI*2); this.ctx.fill();
                this.ctx.beginPath(); this.ctx.moveTo(0, 0); this.ctx.lineTo(-p.speedX * 3, -p.speedY * 3);
                this.ctx.strokeStyle = 'rgba(255,255,255,0.2)'; this.ctx.lineWidth = p.size; this.ctx.stroke();
            }
            this.ctx.restore();
        }

        // Butterflies
        for(let i = 0; i < this.butterflies.length; i++) {
            let b = this.butterflies[i];
            const dx = b.targetX - b.x;
            const dy = b.targetY - b.y;
            const dist = Math.sqrt(dx*dx + dy*dy);

            if(dist < 50) {
                b.targetX = Math.random() * this.canvas.width;
                b.targetY = Math.random() * this.canvas.height;
            }

            if (dist > 0) {
                b.x += (dx/dist) * b.speed;
                b.y += (dy/dist) * b.speed;
            }
            b.angle = Math.atan2(dy, dx);
            b.flap += 0.2;

            this.ctx.save();
            this.ctx.translate(b.x, b.y);
            this.ctx.rotate(b.angle + Math.PI/2);
            this.ctx.globalAlpha = 0.6;
            this.ctx.fillStyle = isDark ? '#d4af37' : '#b84462';

            const wingWidth = Math.abs(Math.sin(b.flap)) * b.size;
            // Left Wing
            this.ctx.beginPath(); this.ctx.ellipse(-wingWidth/2, 0, wingWidth/2, b.size, 0, 0, Math.PI*2); this.ctx.fill();
            // Right Wing
            this.ctx.beginPath(); this.ctx.ellipse(wingWidth/2, 0, wingWidth/2, b.size, 0, 0, Math.PI*2); this.ctx.fill();

            this.ctx.restore();
        }

        // Explosions
        for(let i=this.explosions.length-1; i>=0; i--) {
            let ep = this.explosions[i];
            ep.speedX *= ep.drag; ep.speedY += ep.gravity;
            ep.x += ep.speedX; ep.y += ep.speedY; ep.angle += ep.spin; ep.life--;

            if(ep.life <= 0) {
                this.explosions.splice(i, 1);
                continue;
            }

            this.ctx.save();
            this.ctx.translate(ep.x, ep.y);
            this.ctx.rotate(ep.angle * Math.PI / 180);
            this.ctx.globalAlpha = Math.min(1, ep.life / 50);
            this.ctx.fillStyle = ep.color;

            if (ep.type === 'heart') {
                this.ctx.font = `${ep.size}px Arial`; this.ctx.fillText('❤', 0, 0);
            } else {
                this.ctx.fillRect(-ep.size/2, -ep.size/2, ep.size, ep.size/2);
            }
            this.ctx.restore();
        }

        if (document.hidden || this.disabled) {
            this.rafId = null;
            return;
        }
        this.rafId = requestAnimationFrame(() => this.render());
    }
}


/**
 * VaultIntro
 * Handles the premium PIN unlock and 3D scroll-driven intro sequence.
 */
class VaultIntro {
    constructor(onComplete) {
        this.onComplete = onComplete;
        this.pinScreen = document.getElementById('pin-screen');
        this.introScrollSpace = document.getElementById('intro-scroll-space');
        this.vaultIntro = document.getElementById('vault-intro');
        this.pinKeypad = document.getElementById('pin-keypad');
        this.pinDots = document.querySelectorAll('.pin-dots .dot');
        this.pinMessage = document.getElementById('pin-message');
        this.skipBtn = document.getElementById('skip-intro-btn');
        this.unlockSeq = document.getElementById('luxury-unlock-sequence');
        this.pinContainer = document.querySelector('.pin-container');

        this.currentPin = "";
        this.targetPin = CONFIG.intro.pin || "0000";
        this.isUnlocked = false;
        this.isValidating = false;
        this.introFinished = false;
        this.timers = [];

        // 3D Elements
        this.envelope = document.getElementById('intro-envelope');
        this.seal = document.getElementById('intro-seal');
        this.flap = document.querySelector('.env-flap');
        this.letter = document.getElementById('intro-letter');
        this.photosContainer = document.getElementById('intro-photos-container');
        this.phoneMockup = document.getElementById('intro-phone');
        this.phoneContent = document.getElementById('intro-phone-content');
        this.scrollPrompt = document.getElementById('intro-scroll-prompt');

        this.ticking = false;

        if (!CONFIG.intro.introMode || !this.vaultIntro || this.checkUnlockedState()) {
            this.finishIntro(true);
            return;
        }

        this.init();
    }

    scheduleTimer(fn, delay) {
        const id = setTimeout(fn, delay);
        this.timers.push(id);
        return id;
    }

    clearTimers() {
        this.timers.forEach((id) => clearTimeout(id));
        this.timers = [];
    }

    checkUnlockedState() {
        if (CONFIG.intro.rememberUnlock && safeStorageGet(localStorage, 'vault_unlocked')) return true;
        if (safeStorageGet(sessionStorage, 'vault_unlocked')) return true;
        return false;
    }

    setUnlockedState() {
        safeStorageSet(sessionStorage, 'vault_unlocked', 'true');
        if (CONFIG.intro.rememberUnlock) {
            safeStorageSet(localStorage, 'vault_unlocked', 'true');
        }
    }

    init() {
        document.body.style.overflow = 'hidden'; // Lock page scroll
        window.scrollTo(0, 0);

        this.injectIntroContent();

        if (this.skipBtn) {
            if (!CONFIG.intro.skipIntroEnabled) {
                this.skipBtn.style.display = 'none';
            } else {
                this.skipBtn.addEventListener('click', () => this.finishIntro(true));
            }
        }

        // Keypad Clicks
        if (this.pinKeypad) {
            this.pinKeypad.addEventListener('click', (e) => {
                const btn = e.target.closest('.keypad-btn');
                if (btn && !btn.classList.contains('empty')) {
                    if (btn.classList.contains('backspace')) {
                        this.handlePinInput('backspace');
                    } else {
                        this.handlePinInput(btn.innerText.trim());
                    }
                }
            });
        }

        // Keyboard support
        this.keydownHandler = (e) => {
            if (e.key >= '0' && e.key <= '9') this.handlePinInput(e.key);
            else if (e.key === 'Backspace') this.handlePinInput('backspace');
        };
        document.addEventListener('keydown', this.keydownHandler);
    }

    injectIntroContent() {
        let photosHTML = '';
        CONFIG.intro.introPhotos.forEach((src, index) => {
            photosHTML += `<div class="intro-photo" id="intro-photo-${index}"><img src="${escapeHtml(src)}" alt="Intro Memory"></div>`;
        });
        if (this.photosContainer) this.photosContainer.innerHTML = photosHTML;
        if (this.phoneContent && CONFIG.intro.introPhotos[0]) {
            this.phoneContent.innerHTML = `<img src="${escapeHtml(CONFIG.intro.introPhotos[0])}" alt="Phone Memory">`;
        }

        // Inject Invitation text & image details
        const headlineEl = document.getElementById('pin-card-headline');
        const subtitleEl = document.getElementById('pin-card-subtitle');
        const photoEl = document.getElementById('pin-photo');

        if (headlineEl) headlineEl.innerText = CONFIG.intro.pinHeadline || "For Someone Who Owns My Heart";
        if (subtitleEl) subtitleEl.innerText = CONFIG.intro.pinSubtitle || "A private collection of our memories";
        if (photoEl) photoEl.src = CONFIG.intro.pinPhoto || CONFIG.intro.introPhotos[0];

        // Hide polaroid decorations on request
        if (CONFIG.intro.showPinDecorations === false) {
            const decor = document.querySelector('.pin-bg-decorations');
            if (decor) decor.style.display = 'none';
        }
    }

    handlePinInput(val) {
        if (this.isUnlocked || this.isValidating) return;

        if (this.pinMessage) {
            this.pinMessage.classList.remove('error');
            this.pinMessage.innerText = "Enter PIN to unlock";
        }

        if (val === 'backspace') {
            this.currentPin = this.currentPin.slice(0, -1);
        } else if (this.currentPin.length < 4) {
            this.currentPin += val;
        }

        this.updateDots();

        if (this.currentPin.length === 4) {
            this.isValidating = true;
            this.scheduleTimer(() => this.validatePin(), 200);
        }
    }

    updateDots() {
        this.pinDots.forEach((dot, index) => {
            if (index < this.currentPin.length) dot.classList.add('filled');
            else dot.classList.remove('filled');
        });
    }

    validatePin() {
        if (this.currentPin === this.targetPin) {
            this.isValidating = false;
            this.triggerUnlockSequence();
        } else {
            if (this.pinContainer) this.pinContainer.classList.add('shake');
            if (this.pinMessage) {
                this.pinMessage.classList.add('error');
                this.pinMessage.innerText = CONFIG.intro.wrongPinMessage || "That is not our secret.";
            }

            // Allow vibration api if supported
            if (navigator.vibrate) navigator.vibrate([100, 50, 100]);

            this.scheduleTimer(() => {
                if (this.pinContainer) this.pinContainer.classList.remove('shake');
                this.currentPin = "";
                this.updateDots();
                if (this.pinMessage) {
                    this.pinMessage.classList.remove('error');
                    this.pinMessage.innerText = "Enter PIN to unlock";
                }
                this.isValidating = false;
            }, 600);
        }
    }

    triggerUnlockSequence() {
        this.isUnlocked = true;
        this.setUnlockedState();
        if (this.keydownHandler) document.removeEventListener('keydown', this.keydownHandler);

        // 1. Heart indicators glow & pulse
        const dotsContainer = document.querySelector('.pin-dots');
        if (dotsContainer) dotsContainer.style.transform = 'scale(1.1)';
        this.pinDots.forEach(d => d.style.textShadow = '0 0 15px rgba(212,175,55,1)');

        // 2. Central heart crest pulses
        const crest = document.querySelector('.heart-inner');
        if (crest) {
            crest.style.animation = 'none';
            crest.style.transform = 'scale(1.3)';
            crest.style.transition = 'transform 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
        }

        // 3. Keypad moves down slightly and fades
        if (this.pinKeypad) {
            this.pinKeypad.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            this.pinKeypad.style.transform = 'translateY(30px)';
            this.pinKeypad.style.opacity = '0';
        }

        if (this.pinMessage) this.pinMessage.style.opacity = '0';
        if (this.skipBtn) this.skipBtn.style.opacity = '0';

        // 4. Text changes to CONFIG.intro.unlockMessage
        const unlockTxt = this.unlockSeq ? this.unlockSeq.querySelector('.unlocking-text') : null;
        if (unlockTxt) {
            unlockTxt.innerText = CONFIG.intro.unlockMessage || "Unlocking our memories...";
        }

        // 5. Open unlock overlay container
        if (this.unlockSeq) {
            this.unlockSeq.style.opacity = '1';
            this.unlockSeq.style.pointerEvents = 'all';
        }

        // 6. Draw the golden line & grow wax seal
        const line = this.unlockSeq ? this.unlockSeq.querySelector('.golden-line') : null;
        const seal = this.unlockSeq ? this.unlockSeq.querySelector('.wax-seal-heart') : null;

        this.scheduleTimer(() => {
            if (unlockTxt) {
                unlockTxt.style.opacity = '1';
                unlockTxt.style.transform = 'translateY(0)';
            }
        }, 300);

        this.scheduleTimer(() => {
            if (line) line.style.width = '200px';
            if (seal) seal.style.transform = 'scale(1)';
        }, 800);

        // 7. Visual wax seal breaks
        this.scheduleTimer(() => {
            if (seal) seal.classList.add('open');
        }, 1800);

        // 8. Transition naturally into vault intro
        this.scheduleTimer(() => {
            if (this.pinScreen) {
                this.pinScreen.style.pointerEvents = 'none';
                this.pinScreen.style.opacity = '0';
                this.pinScreen.style.visibility = 'hidden';
            }

            // Allow pointer-events to pass through the vault-intro overlay so that page and sidebar are clickable
            if (this.vaultIntro) this.vaultIntro.style.pointerEvents = 'none';

            document.body.style.overflow = '';
            this.bindScrollAnimation();

            this.scheduleTimer(() => {
                if (this.pinScreen) this.pinScreen.style.display = 'none';
            }, 1000);
        }, 3200);
    }

    bindScrollAnimation() {
        this.scrollHandler = () => {
            if (!this.ticking) {
                window.requestAnimationFrame(() => {
                    this.updateScrollAnimation();
                    this.ticking = false;
                });
                this.ticking = true;
            }
        };
        window.addEventListener('scroll', this.scrollHandler, { passive: true });
        this.updateScrollAnimation(); // initial
    }

    updateScrollAnimation() {
        if (!this.vaultIntro) return;
        const scrollY = window.scrollY;
        // The scroll space is 200vh. The animation happens over the first 100vh.
        const maxScroll = window.innerHeight * 1;

        let progress = Math.min(Math.max(scrollY / maxScroll, 0), 1);

        if (progress > 0 && this.scrollPrompt) {
            this.scrollPrompt.style.opacity = '0';
        }

        // Phase 1 (0-20%): Rotate Envelope
        let envRotate = -30 + (progress * 5 * 30); // Goes to 0
        if (envRotate > 0) envRotate = 0;
        let envZ = -200 + (progress * 5 * 200);
        if (envZ > 0) envZ = 0;

        if (this.envelope) {
            this.envelope.style.transform = `rotateY(${envRotate}deg) rotateX(10deg) translateZ(${envZ}px)`;
        }

        // Phase 2 (20-40%): Seal breaks, flap opens
        let sealProgress = Math.max((progress - 0.2) * 5, 0);
        if (this.seal) {
            if (sealProgress > 0) this.seal.classList.add('broken');
            else this.seal.classList.remove('broken');
        }

        let flapRotate = Math.min(sealProgress * 180, 180);
        if (this.flap) {
            this.flap.style.transform = `rotateX(${flapRotate}deg)`;
        }

        // Phase 3 (40-70%): Letter & Photos slide up
        let extractProgress = Math.max((progress - 0.4) * 3.33, 0);
        let slideY = -(extractProgress * 150);
        if (this.letter) {
            this.letter.style.transform = `translateY(${slideY}px) translateZ(10px)`;
        }

        const photos = this.photosContainer ? this.photosContainer.querySelectorAll('.intro-photo') : [];
        photos.forEach((photo, idx) => {
            let delay = idx * 0.1;
            let pProg = Math.max((extractProgress - delay) * 1.5, 0);
            pProg = Math.min(pProg, 1);

            let pY = -50 - (pProg * 120);
            let pRotZ = (idx % 2 === 0 ? -1 : 1) * pProg * 15;

            photo.style.opacity = pProg;
            photo.style.transform = `translate(-50%, ${pY}%) rotateZ(${pRotZ}deg) translateZ(${20 + (idx * 5)}px)`;
        });

        // Phase 4 (70-100%): Phone Mockup Rotates in
        let phoneProgress = Math.max((progress - 0.7) * 3.33, 0);
        let phoneScale = 0.5 + (phoneProgress * 0.5);
        let phoneRot = 90 - (phoneProgress * 90);
        let phoneZ = -500 + (phoneProgress * 500);

        if (this.phoneMockup) {
            this.phoneMockup.style.opacity = phoneProgress;
            this.phoneMockup.style.transform = `translate(-50%, -50%) rotateY(${phoneRot}deg) translateZ(${phoneZ}px) scale(${phoneScale})`;
        }

        // End of intro fade out
        if (progress >= 1) {
            // Fade out the intro layer naturally as we scroll past 100vh
            let fadeProgress = Math.min(Math.max((scrollY - maxScroll) / (window.innerHeight * 0.5), 0), 1);
            this.vaultIntro.style.opacity = 1 - fadeProgress;

            if (fadeProgress >= 1 && !this.introFinished) {
                this.introFinished = true;
                this.finishIntro(false);
            }
        } else {
            this.vaultIntro.style.opacity = 1;
            this.introFinished = false;
        }
    }

    finishIntro(immediate) {
        this.clearTimers();
        if (this.scrollHandler) window.removeEventListener('scroll', this.scrollHandler);
        if (this.keydownHandler) document.removeEventListener('keydown', this.keydownHandler);

        document.body.style.overflow = '';

        if (this.pinScreen) {
            this.pinScreen.style.pointerEvents = 'none';
            this.pinScreen.style.visibility = 'hidden';
            this.pinScreen.style.display = 'none';
        }

        if (this.vaultIntro) {
            this.vaultIntro.setAttribute('aria-hidden', 'true');
            if (immediate) {
                this.vaultIntro.style.display = 'none';
                window.scrollTo(0, 0);
            } else {
                // Do not display: none if scrolled naturally, to avoid removing 200vh and causing a scroll jump.
                // Just disable pointer events so it doesn't interfere.
                this.vaultIntro.style.pointerEvents = 'none';
            }
        }

        if (this.onComplete) this.onComplete();
    }
}


/**
 * AppController
 * Orchestrates injection, UI interactions, scroll logic, and Easter Eggs.
 */
class AppController {
    constructor() {
        this.isMobile = window.innerWidth <= 768;
        this.isLowEnd = navigator.hardwareConcurrency ? navigator.hardwareConcurrency <= 4 : false;
        this.prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

        this.audio = new AudioController();
        this.injectData();
        this.initPWA();
        this.initTheme();
        this.initCursorAndMagnetic();
        this.initInteractiveComponents();
        this.initScrollObservers();

        // Defer heavy particle rendering until Intro finishes
        this.vaultIntro = new VaultIntro(() => {
            this.particles = new ParticleEngine(this.isMobile, this.isLowEnd, this.prefersReducedMotion);
            if (this.initEasterEggs) this.initEasterEggs();
            this.initScrollObservers();
        });
    }

    /* --- PWA Registration --- */
    initPWA() {
        if ('serviceWorker' in navigator) {
            const registerSW = () => {
                if (this._swRegistered) return;
                this._swRegistered = true;
                navigator.serviceWorker.register('./sw.js')
                    .catch(err => console.warn('PWA SW Registration failed:', err));
            };

            if (document.readyState === 'complete') {
                registerSW();
            } else {
                window.addEventListener('load', registerSW, { once: true });
            }
        }
    }

    /* --- Theme & Time of Day Logic --- */
    initTheme() {
        const themeBtn = document.getElementById('theme-toggle');
        const moonIcon = themeBtn ? themeBtn.querySelector('.moon') : null;
        const sunIcon = themeBtn ? themeBtn.querySelector('.sun') : null;
        let currentTheme = safeStorageGet(localStorage, 'theme') || 'dark';

        const applyTheme = (theme) => {
            document.documentElement.setAttribute('data-theme', theme);
            safeStorageSet(localStorage, 'theme', theme);
            if (moonIcon) moonIcon.style.display = theme === 'dark' ? 'inline-block' : 'none';
            if (sunIcon) sunIcon.style.display = theme === 'dark' ? 'none' : 'inline-block';
            if (themeBtn) themeBtn.setAttribute('aria-pressed', String(theme === 'light'));
        };
        applyTheme(currentTheme);

        if (themeBtn) {
            themeBtn.addEventListener('click', () => {
                currentTheme = currentTheme === 'dark' ? 'light' : 'dark';
                applyTheme(currentTheme);
            });
        }

        // Dynamic Time/Date logic
        const now = new Date();
        const hour = now.getHours();
        const month = String(now.getMonth() + 1).padStart(2, '0');
        const day = String(now.getDate()).padStart(2, '0');
        const dateStr = `${month}-${day}`;

        // Anniversary / Birthday Modes
        if (dateStr === CONFIG.anniversaryDate) document.body.classList.add('mode-anniversary');
        else if (dateStr === CONFIG.birthdayDate) document.body.classList.add('mode-anniversary');

        // Time of Day Aurora overrides
        if (hour >= 5 && hour < 8) document.body.classList.add('theme-sunrise');
        else if (hour >= 17 && hour < 20) document.body.classList.add('theme-sunset');
    }

    /* --- Core Data Injection --- */
    injectData() {
        document.getElementById('hero-title').innerText = CONFIG.hero.title;
        document.getElementById('hero-subtitle').innerText = CONFIG.hero.subtitle;

        // Compute Live Metadata Stats
        const start = new Date(CONFIG.startDate);
        const today = new Date();
        const diff = Math.floor((today - start) / (1000 * 60 * 60 * 24));
        const daysEl = document.getElementById('days-together-val');
        if (daysEl) daysEl.innerText = Number.isNaN(diff) ? '--' : String(Math.max(0, diff));

        // Current Time of Day Mood
        const hour = today.getHours();
        let mood = '☀️ Afternoon';
        if (hour >= 5 && hour < 12) mood = '🌅 Morning';
        else if (hour >= 12 && hour < 17) mood = '☀️ Afternoon';
        else if (hour >= 17 && hour < 20) mood = '🌇 Sunset';
        else mood = '🌙 Night';
        const moodEl = document.getElementById('mood-val');
        if (moodEl) moodEl.innerText = mood;

        // Timeline
        const timelineEl = document.getElementById('timeline-injection-point');
        let timelineHTML = '';
        CONFIG.timeline.forEach((item, index) => {
            let mediaHTML = '';
            if (item.image) mediaHTML = `<img src="${escapeHtml(item.image)}" alt="Timeline Memory" loading="lazy">`;
            else if (item.video) mediaHTML = `<video src="${escapeHtml(item.video)}" autoplay loop muted playsinline></video>`;

            // Age older memories chronologically
            const agedClass = index < (CONFIG.timeline.length / 2) ? ' aged-memory' : '';

            timelineHTML += `
            <div class="timeline-item reveal-up delay-${(index % 3) + 1}">
                <div class="timeline-dot"></div>
                <div class="timeline-content liquid-glass tilt-element hover-target${agedClass}" role="button" aria-expanded="false" tabindex="0">
                    <span class="timeline-date">${escapeHtml(item.date)}</span>
                    <h3>${escapeHtml(item.title)}</h3>
                    <p>${escapeHtml(item.text)}</p>
                    ${mediaHTML ? `<div class="timeline-media">${mediaHTML}</div>` : ''}
                </div>
            </div>`;
        });
        timelineEl.innerHTML = timelineHTML;

        // Reflection Page
        const reflectTextEl = document.getElementById('reflection-text-val');
        const reflectPhotoEl = document.getElementById('reflection-photo-val');
        if (reflectTextEl) reflectTextEl.innerText = CONFIG.reflectionPage.paragraph;
        if (reflectPhotoEl) reflectPhotoEl.src = CONFIG.reflectionPage.photo;

        // Gallery Masonry
        const galleryEl = document.getElementById('gallery-masonry');
        let galleryHTML = '';
        CONFIG.gallery.forEach((item, index) => {
            const rotationDeg = (Math.random() * 10 - 5).toFixed(1);
            // Age older memories chronologically
            const agedClass = index < (CONFIG.gallery.length / 2) ? ' aged-memory' : '';
            const safeCaption = escapeHtml(item.caption);

            galleryHTML += `
            <div class="gallery-item reveal-up delay-${(index % 3) + 1} hover-target${agedClass}" style="transform: rotate(${rotationDeg}deg);">
                <img src="${escapeHtml(item.url)}" alt="${safeCaption}" class="lightbox-trigger" data-caption="${safeCaption}" role="button" tabindex="0" aria-label="View memory: ${safeCaption}" loading="lazy">
                <div class="gallery-caption">${safeCaption}</div>
            </div>`;
        });
        galleryEl.innerHTML = galleryHTML;

        // Love Letter
        document.getElementById('letter-greeting').innerText = CONFIG.loveLetter.greeting;
        document.getElementById('typing-text-container').setAttribute('data-text', CONFIG.loveLetter.paragraphs);
        renderMultilineText(document.getElementById('letter-signoff'), CONFIG.loveLetter.signoff);

        // Reasons
        const reasonsEl = document.getElementById('reasons-grid');
        let reasonsHTML = '';
        CONFIG.reasons.forEach((reason, index) => {
            reasonsHTML += `
            <div class="reason-card liquid-glass tilt-element reveal-up delay-${(index % 3) + 1} hover-target">
                <div class="card-icon">${escapeHtml(reason.icon)}</div>
                <h3>${escapeHtml(reason.title)}</h3>
                <p>${escapeHtml(reason.text)}</p>
            </div>`;
        });
        reasonsEl.innerHTML = reasonsHTML;

        // Countdown Subtitle & Rings
        const parsedCountdownDate = new Date(CONFIG.countdownDate);
        const formattedCountdownDate = Number.isNaN(parsedCountdownDate.getTime())
            ? CONFIG.countdownDate.replace(/\s+\d{2}:\d{2}:\d{2}$/, '')
            : parsedCountdownDate.toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' });
        document.getElementById('countdown-subtitle').innerText = `Until our special day: ${formattedCountdownDate}`;

        const countdownEl = document.getElementById('countdown');
        const timeUnits = ['days', 'hours', 'minutes', 'seconds'];
        let countdownHTML = '';
        timeUnits.forEach((unit) => {
            countdownHTML += `
            <div class="time-box hover-target">
                <svg class="time-svg" viewBox="0 0 100 100">
                    <circle class="time-ring-bg" cx="50" cy="50" r="45"></circle>
                    <circle class="time-ring-fill" id="ring-${unit}" cx="50" cy="50" r="45" stroke-dasharray="283" stroke-dashoffset="0"></circle>
                </svg>
                <span class="time-val" id="${unit}">00</span>
                <span class="time-label">${unit}</span>
            </div>`;
        });
        countdownEl.innerHTML = countdownHTML;

        document.getElementById('final-title').innerText = CONFIG.finalMessage.title;
        document.getElementById('final-subtitle').innerText = CONFIG.finalMessage.subtitle;
        document.getElementById('surprise-btn').innerText = CONFIG.finalMessage.buttonText;

        // Bind SFX to dynamically injected elements
        if (this.audio) {
            this.audio.bindDynamicSfx(document);
        }
    }

    /* --- Cursor & Magnetic UI --- */
    initCursorAndMagnetic() {
        const cursorDot = document.getElementById('cursor-dot');
        const cursorRing = document.getElementById('cursor-ring');
        let mouseX = window.innerWidth / 2, mouseY = window.innerHeight / 2;
        let ringX = mouseX, ringY = mouseY;

        if (!this.isMobile && !this.prefersReducedMotion) {
            document.body.classList.add('custom-cursor-active');
            document.addEventListener('mousemove', (e) => {
                mouseX = e.clientX;
                mouseY = e.clientY;

                if(cursorDot) {
                    cursorDot.style.left = mouseX + 'px';
                    cursorDot.style.top = mouseY + 'px';
                }

                // Cursor Reactive Lighting (Liquid Glass)
                document.documentElement.style.setProperty('--mouse-x', `${(mouseX / window.innerWidth) * 100}%`);
                document.documentElement.style.setProperty('--mouse-y', `${(mouseY / window.innerHeight) * 100}%`);
            });

            const loopCursor = () => {
                ringX += (mouseX - ringX) * 0.15;
                ringY += (mouseY - ringY) * 0.15;
                if(cursorRing) {
                    cursorRing.style.left = ringX + 'px';
                    cursorRing.style.top = ringY + 'px';
                }
                requestAnimationFrame(loopCursor);
            };
            requestAnimationFrame(loopCursor);

            // Hover States (delegated so dynamically injected elements work too)
            const hoverSelector = '.hover-target, a, button, .lightbox-trigger';
            document.addEventListener('mouseover', (e) => {
                if (e.target && e.target.closest(hoverSelector)) {
                    document.body.classList.add('cursor-hover');
                }
            });
            document.addEventListener('mouseout', (e) => {
                if (e.target && e.target.closest(hoverSelector)) {
                    const nextTarget = e.relatedTarget;
                    if (!nextTarget || !nextTarget.closest || !nextTarget.closest(hoverSelector)) {
                        document.body.classList.remove('cursor-hover');
                    }
                }
            });

            // Magnetic Physics
            document.querySelectorAll('.magnetic-btn').forEach(btn => {
                btn.addEventListener('mousemove', (e) => {
                    const rect = btn.getBoundingClientRect();
                    const x = e.clientX - rect.left - rect.width/2;
                    const y = e.clientY - rect.top - rect.height/2;
                    btn.style.transform = `translate(${x * 0.3}px, ${y * 0.3}px)`;
                });
                btn.addEventListener('mouseleave', () => {
                    btn.style.transform = `translate(0px, 0px)`;
                });
            });

            // 3D Tilt
            document.querySelectorAll('.tilt-element').forEach(el => {
                el.addEventListener('mousemove', (e) => {
                    const rect = el.getBoundingClientRect();
                    const x = e.clientX - rect.left - rect.width/2;
                    const y = e.clientY - rect.top - rect.height/2;
                    el.style.transform = `perspective(1000px) rotateX(${-y/15}deg) rotateY(${x/15}deg) scale3d(1.02,1.02,1.02)`;
                });
                el.addEventListener('mouseleave', () => {
                    el.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1,1,1)`;
                    el.style.transition = 'transform 0.6s var(--ease-spring)';
                });
                el.addEventListener('mouseenter', () => el.style.transition = 'none');
            });
        }
    }

    /* --- Scroll & Observers --- */
    initScrollObservers() {
        if (this._scrollObserversInit) return;
        this._scrollObserversInit = true;

        const parallaxLayers = document.querySelectorAll('.parallax-layer');
        const timelineProgress = document.querySelector('.timeline-progress');
        const timelineLine = document.querySelector('.timeline-line');
        let scrollTicking = false;

        const onScroll = () => {
            const scrollY = window.scrollY;

            if(!this.isMobile && !this.prefersReducedMotion) {
                parallaxLayers.forEach(layer => {
                    const speed = layer.getAttribute('data-speed');
                    const yPos = -(scrollY * speed);
                    layer.style.transform = `translate3d(0, ${yPos}px, 0)`;
                });
            }

            if(timelineLine && timelineProgress) {
                const rect = timelineLine.getBoundingClientRect();
                const winH = window.innerHeight;
                if(rect.top < winH/2 && rect.bottom > 0) {
                    const amount = (winH/2) - rect.top;
                    const pct = Math.min(Math.max((amount / rect.height)*100, 0), 100);
                    timelineProgress.style.height = `${pct}%`;
                }
            }

            // Centralized chapter progress calculation from viewport center
            const centerChapter = this.getChapterAtViewportCenter();
            if (centerChapter && centerChapter !== this.currentChapter) {
                const targetSection = document.querySelector(`main .chapter[data-chapter="${centerChapter}"]`);
                const bgMood = targetSection ? targetSection.getAttribute('data-bg') : null;
                this.triggerPageFlip(bgMood, centerChapter);
            } else {
                this.updateProgressIndicator(this.currentChapter);
            }

            scrollTicking = false;
        };

        window.addEventListener('scroll', () => {
            if(!scrollTicking) {
                window.requestAnimationFrame(onScroll);
                scrollTicking = true;
            }
        }, { passive: true });

        window.addEventListener('resize', () => {
            const ch = this.getChapterAtViewportCenter();
            if (ch && ch !== this.currentChapter) {
                this.currentChapter = ch;
            }
            this.updateProgressIndicator(this.currentChapter);
        }, { passive: true });

        // Initial progress calculation
        this.currentChapter = this.getChapterAtViewportCenter();
        this.updateProgressIndicator(this.currentChapter);

        // Intersection Observer (Reveal Up)
        const revealObserver = new IntersectionObserver((entries, obs) => {
            entries.forEach(entry => {
                if(entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    obs.unobserve(entry.target);
                }
            });
        }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });
        document.querySelectorAll('.reveal-up:not(#typing-text-container)').forEach(el => revealObserver.observe(el));
    }

    getChapterAtViewportCenter() {
        const chapters = document.querySelectorAll('main .chapter');
        if (!chapters.length) return 1;

        const viewportPoint = window.innerHeight * 0.48;
        let bestChapter = 1;
        let bestDistance = Number.POSITIVE_INFINITY;

        chapters.forEach((section) => {
            const rect = section.getBoundingClientRect();
            const center = rect.top + rect.height / 2;
            const distance = Math.abs(center - viewportPoint);
            const chapter = Number(section.dataset.chapter || section.getAttribute('data-chapter'));

            if (chapter && distance < bestDistance) {
                bestDistance = distance;
                bestChapter = chapter;
            }
        });

        return bestChapter;
    }

    triggerPageFlip(bgMood, chNum) {
        const overlay = document.getElementById('page-flip-overlay');
        const overlayActive = overlay && overlay.classList.contains('flip-active');

        if (overlayActive) return;

        this.currentChapter = chNum;
        this.updateProgressIndicator(chNum);

        // Apply cinematic focus blur to viewport wrapper during active transition
        const wrapper = document.getElementById('smooth-scroll-wrapper');
        if (wrapper) wrapper.classList.add('focus-blurred');
        setTimeout(() => {
            if (wrapper) wrapper.classList.remove('focus-blurred');
        }, 300); // 300ms focus blur duration

        if (overlay) {
            overlay.classList.add('flip-active');

            if (this.audio) this.audio.playClick();

            setTimeout(() => {
                document.body.className = document.body.className.replace(/\bmood-\S+/g, '').trim().replace(/\s+/g, ' ');
                if (bgMood) document.body.classList.add(`mood-${bgMood}`);
            }, 300);

            setTimeout(() => {
                overlay.classList.remove('flip-active');
            }, 600);
        } else {
            document.body.className = document.body.className.replace(/\bmood-\S+/g, '').trim().replace(/\s+/g, ' ');
            if (bgMood) document.body.classList.add(`mood-${bgMood}`);
        }
    }

    updateProgressIndicator(chNum) {
        const chapter = Math.max(1, Math.min(7, Number(chNum) || 1));
        const line = document.getElementById('chapter-progress-line');
        if (line) {
            line.style.height = `${((chapter - 1) / 6) * 100}%`;
        }
        const nodes = document.querySelectorAll('#chapter-progress .progress-node');
        nodes.forEach(node => {
            const nodeCh = Number(node.dataset.ch || node.getAttribute('data-ch'));
            node.classList.toggle('active', nodeCh === chapter);
            node.classList.toggle('completed', nodeCh < chapter);
        });
    }

    /* --- Components (Timeline, Lightbox, Letter, Countdown) --- */
    initInteractiveComponents() {
        // Timeline Expand (with keyboard accessibility)
        document.querySelectorAll('.timeline-content').forEach(item => {
            const toggleExpand = () => {
                const parent = item.parentElement;
                const isExpanded = parent.classList.contains('active');

                document.querySelectorAll('.timeline-item').forEach(i => {
                    i.classList.remove('active');
                    i.querySelector('.timeline-content').setAttribute('aria-expanded', 'false');
                });

                if(!isExpanded) {
                    parent.classList.add('active');
                    item.setAttribute('aria-expanded', 'true');
                }
            };
            item.addEventListener('click', toggleExpand);
            item.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    toggleExpand();
                }
            });
        });

        // Lightbox (click + keyboard accessible with focus management)
        const lightbox = document.getElementById('lightbox');
        const lbImg = document.getElementById('lightbox-img');
        const lbCap = document.getElementById('lightbox-caption');
        const lbCloseBtn = document.getElementById('lightbox-close');
        let lightboxCloseTimer = null;
        let lastLightboxTrigger = null;

        const openLb = (imgEl) => {
            if (!lightbox || !lbImg || !lbCap) return;
            if (lightboxCloseTimer) {
                clearTimeout(lightboxCloseTimer);
                lightboxCloseTimer = null;
            }
            lastLightboxTrigger = imgEl;
            const caption = imgEl.getAttribute('data-caption') || imgEl.alt || '';
            lbImg.src = imgEl.src;
            lbImg.alt = caption || 'Enlarged Memory';
            lbCap.innerText = caption;
            lightbox.classList.add('active');
            lightbox.setAttribute('aria-hidden', 'false');
            document.body.style.overflow = 'hidden';
            if (lbCloseBtn) {
                requestAnimationFrame(() => lbCloseBtn.focus());
            }
        };

        document.querySelectorAll('.lightbox-trigger').forEach(img => {
            img.addEventListener('click', () => openLb(img));
            img.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    openLb(img);
                }
            });
        });

        const closeLb = () => {
            if (!lightbox) return;
            lightbox.classList.remove('active');
            lightbox.setAttribute('aria-hidden', 'true');
            document.body.style.overflow = '';
            if (lightboxCloseTimer) clearTimeout(lightboxCloseTimer);
            lightboxCloseTimer = setTimeout(() => {
                if (lbImg) {
                    lbImg.removeAttribute('src');
                    lbImg.alt = 'Enlarged Memory';
                }
                lightboxCloseTimer = null;
            }, 500);
            if (lastLightboxTrigger && typeof lastLightboxTrigger.focus === 'function') {
                lastLightboxTrigger.focus();
                lastLightboxTrigger = null;
            }
        };

        if (lbCloseBtn) lbCloseBtn.addEventListener('click', closeLb);
        if (lightbox) {
            lightbox.addEventListener('click', e => { if(e.target === lightbox) closeLb(); });
            document.addEventListener('keydown', (e) => {
                if (e.key === 'Escape' && lightbox.classList.contains('active')) {
                    closeLb();
                }
            });
            let touchSY = 0;
            lightbox.addEventListener('touchstart', e => touchSY = e.changedTouches[0].screenY, {passive: true});
            lightbox.addEventListener('touchend', e => { if (e.changedTouches[0].screenY - touchSY > 60) closeLb(); }, {passive: true});
        }

        // Typing Letter (Upgraded Luxury Desk Envelope)
        const typeContainer = document.getElementById('typing-text-container');
        const signoff = document.getElementById('letter-signoff');
        const letterDate = document.getElementById('letter-date');
        const replayBtn = document.getElementById('replay-letter-btn');
        const envelopeEl = document.getElementById('love-letter-envelope');
        const sealEl = document.getElementById('letter-seal');

        this.writingTimers = [];
        this.letterHasTyped = false;

        if (typeContainer) {
            // Set stationery date line
            if (letterDate) {
                letterDate.innerText = new Date().toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' });
            }

            // Inject configured letter polaroids dynamically
            const polaroidsContainer = document.getElementById('letter-polaroids-container');
            if (polaroidsContainer && CONFIG.loveLetter.letterPolaroids) {
                polaroidsContainer.innerHTML = '';
                CONFIG.loveLetter.letterPolaroids.forEach((item, idx) => {
                    const rotation = (idx % 2 === 0 ? -12 : 12) + (idx * 2);
                    const sideClass = idx % 2 === 0 ? 'pos-left' : 'pos-right';
                    const polaroid = document.createElement('div');
                    polaroid.className = `letter-decor-polaroid ${sideClass} reveal-up delay-${idx + 1} hover-target`;
                    polaroid.style.transform = `rotate(${rotation}deg)`;
                    const safeCaption = escapeHtml(item.caption);
                    polaroid.innerHTML = `
                        <div class="polaroid-inner">
                            <img src="${escapeHtml(item.url)}" alt="${safeCaption}" loading="lazy">
                            <div class="polaroid-caption font-heading">${safeCaption}</div>
                        </div>
                    `;
                    polaroidsContainer.appendChild(polaroid);
                });
                if (this.audio) {
                    this.audio.bindDynamicSfx(polaroidsContainer);
                }
            }

            const rawText = typeContainer.getAttribute('data-text') || (CONFIG.loveLetter && CONFIG.loveLetter.paragraphs) || '';
            const textToType = rawText.split('|');
            typeContainer.innerHTML = '';

            const clearAllTimers = () => {
                this.writingTimers.forEach(t => clearTimeout(t));
                this.writingTimers = [];
            };

            const triggerSignature = () => {
                const sigPath = document.querySelector('.sig-path');
                const sigHeart = document.querySelector('.sig-heart');
                if (sigPath) sigPath.classList.add('draw');
                if (sigHeart) sigHeart.classList.add('draw');

                const tSig = setTimeout(() => {
                    if (signoff) {
                        signoff.style.opacity = '1';
                        signoff.style.transition = 'opacity 1.5s ease';
                    }
                    if (replayBtn) {
                        replayBtn.style.opacity = '0.7';
                        replayBtn.style.pointerEvents = 'all';
                    }
                }, 2500); // Wait for signature to finish drawing
                this.writingTimers.push(tSig);
            };

            const triggerWriting = () => {
                if (this.letterHasTyped) return;
                this.letterHasTyped = true;

                typeContainer.innerHTML = '';

                if (this.prefersReducedMotion) {
                    typeContainer.innerHTML = textToType.map(p => `<p class="letter-p">${escapeHtml(p)}</p>`).join('');
                    const sigPath = document.querySelector('.sig-path');
                    const sigHeart = document.querySelector('.sig-heart');
                    if (sigPath) sigPath.classList.add('draw');
                    if (sigHeart) sigHeart.classList.add('draw');
                    if (signoff) {
                        signoff.style.opacity = '1';
                        signoff.style.transition = 'opacity 1s ease';
                    }
                    if (replayBtn) {
                        replayBtn.style.opacity = '0.7';
                        replayBtn.style.pointerEvents = 'all';
                    }
                    return;
                }

                let allPhrases = [];

                textToType.forEach((pText) => {
                    const p = document.createElement('p');
                    p.className = 'letter-p';

                    const phrases = pText.split(/(?<=[,;.!])\s+/);

                    phrases.forEach((phraseText) => {
                        const span = document.createElement('span');
                        span.className = 'ink-phrase';
                        span.innerText = phraseText + ' ';

                        const lowerText = phraseText.toLowerCase();
                        if (lowerText.includes('love') || lowerText.includes('promise') || lowerText.includes('cherish') || lowerText.includes('forever')) {
                            span.classList.add('emphasis');
                        }
                        p.appendChild(span);

                        const wordCount = phraseText.split(/\s+/).length;
                        let pause = wordCount * 180 + 300;
                        if (/[.!?]/.test(phraseText)) {
                            pause += 500;
                        }
                        allPhrases.push({ el: span, text: phraseText, delay: pause });
                    });
                    typeContainer.appendChild(p);
                });

                let currentDelay = 0;
                allPhrases.forEach((phrase, index) => {
                    const t = setTimeout(() => {
                        phrase.el.classList.add('visible');
                        if (index === allPhrases.length - 1) {
                            const tSigTrigger = setTimeout(triggerSignature, phrase.delay);
                            this.writingTimers.push(tSigTrigger);
                        }
                    }, currentDelay);
                    this.writingTimers.push(t);
                    currentDelay += phrase.delay;
                });
            };

            const resetLetterState = () => {
                clearAllTimers();
                if (envelopeEl) envelopeEl.classList.remove('unfolded');
                typeContainer.innerHTML = '';
                this.letterHasTyped = false;
                if (signoff) {
                    signoff.style.opacity = '0';
                    signoff.style.transition = 'none';
                }
                if (replayBtn) {
                    replayBtn.style.opacity = '0';
                    replayBtn.style.pointerEvents = 'none';
                }
                const sigPath = document.querySelector('.sig-path');
                const sigHeart = document.querySelector('.sig-heart');
                if (sigPath) sigPath.classList.remove('draw');
                if (sigHeart) sigHeart.classList.remove('draw');
            };

            const openLetterSequence = () => {
                if (envelopeEl) envelopeEl.classList.add('unfolded');
                const parentContainer = document.querySelector('#love-letter .letter-container');
                if (parentContainer) parentContainer.classList.add('visible');

                clearAllTimers();
                const tWrite = setTimeout(triggerWriting, 1200); // 1200ms delay after unfolding
                this.writingTimers.push(tWrite);
            };

            // Replay Actions
            if (replayBtn) {
                replayBtn.addEventListener('click', (e) => {
                    e.stopPropagation();
                    resetLetterState();
                    const tOpen = setTimeout(openLetterSequence, 800);
                    this.writingTimers.push(tOpen);
                });
            }
            if (sealEl) {
                const handleSealToggle = (e) => {
                    e.stopPropagation();
                    openLetterSequence();
                };
                sealEl.addEventListener('click', handleSealToggle);
                sealEl.addEventListener('keydown', (e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        handleSealToggle(e);
                    }
                });
            }

            // Scroll Check Fallback
            let hasTriggeredOpen = false;
            const triggerOpenViewport = () => {
                if (hasTriggeredOpen) return;
                hasTriggeredOpen = true;
                openLetterSequence();
            };

            if ('IntersectionObserver' in window) {
                const typeObserver = new IntersectionObserver((entries, obs) => {
                    if(entries[0].isIntersecting && !this.letterHasTyped) {
                        obs.unobserve(entries[0].target);
                        triggerOpenViewport();
                    }
                }, { threshold: 0.01, rootMargin: '20% 0px 20% 0px' });

                if (envelopeEl) {
                    typeObserver.observe(envelopeEl);
                }
            } else {
                triggerOpenViewport();
            }

            const checkScrollPosition = () => {
                if (hasTriggeredOpen || !envelopeEl) return;
                const rect = envelopeEl.getBoundingClientRect();
                if (rect.top < window.innerHeight + 250 && rect.bottom > -250) {
                    triggerOpenViewport();
                    window.removeEventListener('scroll', checkScrollPosition);
                }
            };
            window.addEventListener('scroll', checkScrollPosition, { passive: true });
            checkScrollPosition();

            // Hash navigation
            window.addEventListener('hashchange', () => {
                if (window.location.hash === '#love-letter') {
                    triggerOpenViewport();
                }
            });
            if (window.location.hash === '#love-letter') {
                triggerOpenViewport();
            }

            // Expose a global hook for sidebar click triggering
            window.triggerOpenLetter = triggerOpenViewport;
        }

        // SVG Countdown Rings (optimized 1-second interval with visibility handling)
        const targetTime = new Date(CONFIG.countdownDate).getTime();
        let countdownTimer = null;

        const updateCountdown = () => {
            const now = Date.now();
            const dist = targetTime - now;

            if (Number.isNaN(targetTime) || dist <= 0) {
                if (countdownTimer) {
                    clearInterval(countdownTimer);
                    countdownTimer = null;
                }
                const countdownEl = document.getElementById('countdown');
                if (countdownEl) {
                    countdownEl.innerHTML = `<p class="countdown-expired-msg font-heading" style="font-size: 1.5rem; letter-spacing: 2px; color: var(--text-primary); margin: 2rem auto; max-width: 600px; line-height: 1.6; animation: fadeIn 1.5s ease-out;">${escapeHtml(CONFIG.countdownExpiredText || "When the date arrives, our next chapter begins.")}</p>`;
                }
                const subtitle = document.getElementById('countdown-subtitle');
                if (subtitle) {
                    subtitle.innerText = "The wait is over.";
                }
                return;
            }

            const uMap = {
                'days': { val: Math.floor(dist / (1000 * 60 * 60 * 24)), max: 365 },
                'hours': { val: Math.floor((dist % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)), max: 24 },
                'minutes': { val: Math.floor((dist % (1000 * 60 * 60)) / (1000 * 60)), max: 60 },
                'seconds': { val: Math.floor((dist % (1000 * 60)) / 1000), max: 60 }
            };

            for(let key in uMap) {
                const el = document.getElementById(key);
                const ring = document.getElementById(`ring-${key}`);
                if(el) el.innerText = uMap[key].val < 10 ? '0' + uMap[key].val : uMap[key].val;
                if(ring) {
                    const pct = Math.min(1, Math.max(0, uMap[key].val / uMap[key].max));
                    ring.style.strokeDashoffset = 283 - (283 * pct);
                }
            }
        };

        // Run initial countdown update immediately
        updateCountdown();

        if (!Number.isNaN(targetTime) && targetTime > Date.now()) {
            countdownTimer = setInterval(updateCountdown, 1000);

            // Handle page visibility to pause interval in background and resume on focus
            document.addEventListener('visibilitychange', () => {
                if (document.hidden) {
                    if (countdownTimer) {
                        clearInterval(countdownTimer);
                        countdownTimer = null;
                    }
                } else if (targetTime > Date.now()) {
                    updateCountdown();
                    if (!countdownTimer) {
                        countdownTimer = setInterval(updateCountdown, 1000);
                    }
                }
            });
        }

        const surpriseBtn = document.getElementById('surprise-btn');
        const outroOverlay = document.getElementById('book-closing-outro');
        if (surpriseBtn && outroOverlay) {
            let outroActivateTimer = null;
            let outroFadeTimer = null;
            const goldHeart = outroOverlay.querySelector('.cover-gold-heart');

            const closeOutro = () => {
                if (outroActivateTimer) {
                    clearTimeout(outroActivateTimer);
                    outroActivateTimer = null;
                }
                if (outroFadeTimer) {
                    clearTimeout(outroFadeTimer);
                    outroFadeTimer = null;
                }
                outroOverlay.classList.remove('active', 'outro-fade-black');
                outroOverlay.setAttribute('aria-hidden', 'true');
                window.scrollTo({ top: 0, behavior: this.prefersReducedMotion ? 'auto' : 'smooth' });
            };

            surpriseBtn.addEventListener('click', () => {
                const rect = surpriseBtn.getBoundingClientRect();
                if (this.particles) {
                    this.particles.triggerExplosion(rect.left + rect.width/2, rect.top + rect.height/2);
                }
                this.audio.playSuccess();
                if(!this.audio.isPlaying) {
                    const musicToggle = document.getElementById('music-toggle');
                    if (musicToggle) musicToggle.click();
                }

                if (outroActivateTimer) clearTimeout(outroActivateTimer);
                if (outroFadeTimer) clearTimeout(outroFadeTimer);

                // Transition to book outro sequence
                outroActivateTimer = setTimeout(() => {
                    outroOverlay.classList.add('active');
                    outroOverlay.setAttribute('aria-hidden', 'false');
                    if (goldHeart && typeof goldHeart.focus === 'function') {
                        requestAnimationFrame(() => goldHeart.focus());
                    }
                    outroActivateTimer = null;
                }, 1000);

                // Fade elements out to total black screen after sequence concludes
                outroFadeTimer = setTimeout(() => {
                    outroOverlay.classList.add('outro-fade-black');
                    outroFadeTimer = null;
                }, 13000);
            });

            // Bind click-to-replay reset logic on the golden heart of the closed book
            if (goldHeart) {
                goldHeart.addEventListener('click', (e) => {
                    e.stopPropagation(); // Prevent duplicate trigger on overlay click
                    closeOutro();
                });
            }

            // Keyboard Escape key to close outro overlay
            document.addEventListener('keydown', (e) => {
                if (e.key === 'Escape' && outroOverlay.classList.contains('active')) {
                    closeOutro();
                }
            });

            // Click anywhere on the black outro screen after fade to black to reset/replay
            outroOverlay.addEventListener('click', () => {
                if (outroOverlay.classList.contains('outro-fade-black')) {
                    closeOutro();
                }
            });
        }

        // Interactive progress timeline clicks (with keyboard accessibility)
        const progressNodes = document.querySelectorAll('.progress-node');
        progressNodes.forEach(node => {
            node.setAttribute('role', 'button');
            node.setAttribute('tabindex', '0');
            const chName = node.querySelector('.node-label') ? node.querySelector('.node-label').innerText : '';
            node.setAttribute('aria-label', `Navigate to ${chName}`);

            const navigate = () => {
                const targetId = node.getAttribute('data-target');
                const targetEl = document.getElementById(targetId);
                if (targetEl) {
                    targetEl.scrollIntoView({
                        behavior: this.prefersReducedMotion ? 'auto' : 'smooth',
                        block: 'start'
                    });
                }

                // If target is love-letter, trigger opening immediately
                if (targetId === 'love-letter' && typeof window.triggerOpenLetter === 'function') {
                    window.triggerOpenLetter();
                }

                // Close sidebar progress menu on mobile
                const sidebar = document.getElementById('chapter-progress');
                const toggle = document.getElementById('progress-menu-toggle');
                if (window.innerWidth <= 768 && sidebar && sidebar.classList.contains('expanded')) {
                    sidebar.classList.remove('expanded');
                    if (toggle) toggle.setAttribute('aria-expanded', 'false');
                }
            };
            node.addEventListener('click', navigate);
            node.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    navigate();
                }
            });
        });

        // Collapsible Sidebar Progress Menu Logic
        const toggleBtn = document.getElementById('progress-menu-toggle');
        const progressEl = document.getElementById('chapter-progress');
        if (toggleBtn && progressEl) {
            const toggleSidebar = (e) => {
                e.stopPropagation();
                const isExpanded = progressEl.classList.contains('expanded');
                if (isExpanded) {
                    progressEl.classList.remove('expanded');
                    toggleBtn.setAttribute('aria-expanded', 'false');
                } else {
                    progressEl.classList.add('expanded');
                    toggleBtn.setAttribute('aria-expanded', 'true');
                }
            };
            toggleBtn.addEventListener('click', toggleSidebar);

            // Support touch swipe gestures on the sidebar
            let startX = 0;
            progressEl.addEventListener('touchstart', (e) => {
                startX = e.touches[0].clientX;
            }, { passive: true });

            progressEl.addEventListener('touchmove', (e) => {
                const moveX = e.touches[0].clientX;
                const diffX = moveX - startX;
                // Swipe right to close on mobile
                if (diffX > 40 && progressEl.classList.contains('expanded')) {
                    progressEl.classList.remove('expanded');
                    toggleBtn.setAttribute('aria-expanded', 'false');
                }
            }, { passive: true });

            // Keyboard Escape key to close
            document.addEventListener('keydown', (e) => {
                if (e.key === 'Escape' && progressEl.classList.contains('expanded')) {
                    progressEl.classList.remove('expanded');
                    toggleBtn.setAttribute('aria-expanded', 'false');
                    toggleBtn.focus();
                }
            });

            // Close when clicking outside on mobile
            document.addEventListener('click', (e) => {
                if (window.innerWidth <= 768 && progressEl.classList.contains('expanded') && !progressEl.contains(e.target)) {
                    progressEl.classList.remove('expanded');
                    toggleBtn.setAttribute('aria-expanded', 'false');
                }
            });
        }
    }

    /* --- Easter Eggs --- */
    initEasterEggs() {
        // Heart Click Surprises globally
        const heartContainer = document.getElementById('heart-click-container');
        document.body.addEventListener('click', (e) => {
            // Don't trigger on interactive elements to avoid overlap
            if(e.target.tagName === 'BUTTON' || e.target.closest('.timeline-item') || e.target.closest('.lightbox-trigger')) return;

            // Trigger mini burst on canvas
            if (this.particles) {
                this.particles.triggerMiniBurst(e.clientX, e.clientY);
            }

            // HTML DOM float heart
            if (!heartContainer) return;
            const heart = document.createElement('div');
            heart.innerText = '❤';
            heart.className = 'click-heart';
            heart.style.left = `${e.clientX - 10}px`;
            heart.style.top = `${e.clientY - 10}px`;
            heartContainer.appendChild(heart);
            setTimeout(() => heart.remove(), 1000);
        });

        // Konami Code for Fireworks
        const konamiCode = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];
        let konamiIndex = 0;
        document.addEventListener('keydown', (e) => {
            if (e.key === konamiCode[konamiIndex]) {
                konamiIndex++;
                if (konamiIndex === konamiCode.length) {
                    this.triggerKonamiFireworks();
                    konamiIndex = 0;
                }
            } else {
                konamiIndex = 0;
            }
        });
    }

    triggerKonamiFireworks() {
        this.audio.playSuccess();
        const heroTitle = document.getElementById('hero-title');
        if (heroTitle) heroTitle.innerText = "You found the secret!";
        // Rapid multiple explosions
        let count = 0;
        const interval = setInterval(() => {
            if (this.particles) {
                this.particles.triggerExplosion(Math.random() * window.innerWidth, Math.random() * window.innerHeight);
            }
            count++;
            if(count > 10) clearInterval(interval);
        }, 300);
    }
}


/* --- Boot sequence --- */
window.addEventListener('load', () => {
    // Init Application
    const app = new AppController();
});
