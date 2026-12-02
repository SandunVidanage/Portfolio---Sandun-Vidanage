/* 
   ==========================================================================
   VORTEX VFX - INTERACTIVE EXPERIENCE LOGIC
   ==========================================================================
*/

// GOOGLE SHEETS DATABASE API URL
// Paste your Google Apps Script Web App URL between the quotes below:
const GOOGLE_SHEET_API_URL = 'https://script.google.com/macros/s/AKfycbzaWAhDaS4Gr2ZEbBVCn9TtOUmx4Cq27nd5Ha7omgun0DhTHCVBMtHGltYwmNjGLSXX/exec';

document.addEventListener('DOMContentLoaded', () => {
  initPreconnect();
  initSmoothScroll(); // Initialize Lenis smooth scroll
  initHeroPanelScrollAnimation(); // Premium hero scale-to-panel scroll transition
  initNavbar();
  initTiltCards();
  initFilters();
  initVideoModal();
  initHoverVideos();
  initScrollAnimations();
  initContactForm();
  initDynamicPortfolio();
  initBackToTop();
});

/* 
   --------------------------------------------------------------------------
   1. PRECONNECT AND DNS-PREFETCH FOR FASTER STREAM LOADING
   --------------------------------------------------------------------------
*/
function initPreconnect() {
  const hosts = [
    'https://drive.google.com',
    'https://lh3.googleusercontent.com',
    'https://www.youtube.com',
    'https://player.vimeo.com'
  ];
  hosts.forEach(host => {
    // Preconnect to establish TCP/TLS connection early
    const preconnect = document.createElement('link');
    preconnect.rel = 'preconnect';
    preconnect.href = host;
    preconnect.crossOrigin = 'anonymous';
    document.head.appendChild(preconnect);

    // DNS prefetch fallback
    const dnsPrefetch = document.createElement('link');
    dnsPrefetch.rel = 'dns-prefetch';
    dnsPrefetch.href = host;
    document.head.appendChild(dnsPrefetch);
  });
}

/* 
   --------------------------------------------------------------------------
   1.5. LENIS SMOOTH INERTIAL SCROLLING INTEGRATION (FRAMER TRANSITIONS)
   --------------------------------------------------------------------------
*/
function initSmoothScroll() {
  // Dynamically load Lenis library from CDN
  const script = document.createElement('script');
  script.src = 'https://cdn.jsdelivr.net/npm/@studio-freight/lenis@1.0.36/dist/lenis.min.js';
  script.onload = () => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // Elegant exponential ease-out
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1.05,
      smoothTouch: false,
    });

    // RequestAnimationFrame ticker
    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    // Bind globally for modal open/close synchronization
    window.lenis = lenis;

    // Set up click delegate for animated smooth hash-links
    bindHashLinks();
  };
  document.head.appendChild(script);
}

function bindHashLinks() {
  document.addEventListener('click', (e) => {
    const link = e.target.closest('a');
    if (!link) return;
    
    const href = link.getAttribute('href');
    if (!href) return;

    const hashIndex = href.indexOf('#');
    if (hashIndex === -1) return;
    
    const targetHash = href.substring(hashIndex);
    const targetPath = href.substring(0, hashIndex);
    
    const currentPath = window.location.pathname.split('/').pop();
    const cleanTargetPath = targetPath.split('/').pop();
    
    // Scroll if targeting current page hash (e.g. "#contact", "index.html#contact")
    if (cleanTargetPath === '' || cleanTargetPath === 'index.html' && (currentPath === '' || currentPath === 'index.html')) {
      const targetElement = document.querySelector(targetHash);
      if (targetElement) {
        e.preventDefault();
        
        // Fast but gradual scrolling (0.8s)
        if (window.lenis) {
          window.lenis.scrollTo(targetElement, {
            duration: 0.8,
            easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t))
          });
        } else {
          targetElement.scrollIntoView({ behavior: 'smooth' });
        }
        
        // Update browser URL hash history cleanly
        if (history.pushState) {
          history.pushState(null, null, targetHash);
        } else {
          window.location.hash = targetHash;
        }
      }
    }
  });
}




/* 
   --------------------------------------------------------------------------
   2. NAVBAR & MOBILE DRAWER ACTIONS
   --------------------------------------------------------------------------
*/
function initNavbar() {
  const navbar = document.getElementById('navbar');
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');
  
  // Condense navbar on page scroll
  let navTicking = false;
  window.addEventListener('scroll', () => {
    if (!navTicking) {
      window.requestAnimationFrame(() => {
        if (window.scrollY > 40) {
          navbar.classList.add('scrolled');
        } else {
          navbar.classList.remove('scrolled');
        }
        navTicking = false;
      });
      navTicking = true;
    }
  });

  // Mobile drawer panel toggle
  if (navToggle && navbar) {
    navToggle.addEventListener('click', () => {
      navbar.classList.toggle('mobile-active');
      navToggle.classList.toggle('active');
    });
    
    // Auto collapse mobile menu on link click
    const links = navLinks.querySelectorAll('a');
    links.forEach(l => {
      l.addEventListener('click', () => {
        navbar.classList.remove('mobile-active');
        navToggle.classList.remove('active');
      });
    });
  }
}

/* 
   --------------------------------------------------------------------------
   3. 3D CARD TILT & GRADIENT SHEEN CODES
   --------------------------------------------------------------------------
*/
function initTiltCards() {
  const cards = document.querySelectorAll('.project-card');
  
  cards.forEach(card => {
    const inner = card.querySelector('.project-card-inner');
    const sheen = card.querySelector('.project-card-sheen');
    if (!inner || !sheen) return;
    
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      
      // Maximum degrees rotation
      const maxTilt = 8;
      const rotateY = ((x - centerX) / centerX) * maxTilt;
      const rotateX = -((y - centerY) / centerY) * maxTilt;
      
      // Update transformations
      inner.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.015)`;
      
      // Dynamic radial gradient sweep follow
      const sheenX = (x / rect.width) * 100;
      const sheenY = (y / rect.height) * 100;
      sheen.style.background = `radial-gradient(circle 240px at ${sheenX}% ${sheenY}%, rgba(255, 255, 255, 0.15), transparent 75%)`;
    });
    
    card.addEventListener('mouseleave', () => {
      // Smooth reset state
      inner.style.transform = 'rotateX(0deg) rotateY(0deg) scale(1)';
      sheen.style.background = `radial-gradient(circle 200px at 0% 0%, rgba(255, 255, 255, 0.08), transparent 80%)`;
    });
  });
}

/* 
   --------------------------------------------------------------------------
   4. PORTFOLIO SHOWCASE CATEGORY FILTER
   --------------------------------------------------------------------------
*/
function initFilters() {
  const buttons = document.querySelectorAll('.filter-btn');
  const cards = document.querySelectorAll('.project-card');
  
  buttons.forEach(btn => {
    btn.addEventListener('click', () => {
      // Swap active classes
      buttons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      
      const filter = btn.getAttribute('data-filter');
      
      cards.forEach(card => {
        const category = card.getAttribute('data-category');
        
        // Stagger fade animations
        card.style.transition = 'opacity 0.35s ease, transform 0.35s ease';
        card.style.opacity = '0';
        card.style.transform = 'scale(0.95) translateY(15px)';
        
        setTimeout(() => {
          if (filter === 'all' || category === filter) {
            card.style.display = 'block';
            card.offsetHeight; // trigger reflow
            card.style.opacity = '1';
            card.style.transform = 'scale(1) translateY(0)';
          } else {
            card.style.display = 'none';
          }
        }, 300);
      });
    });
  });
}

/* 
   --------------------------------------------------------------------------
   5. HTML5 VIDEO PLAYER MODAL & SCRUBBER WITH EXTERNAL EMBED FALLBACKS
   --------------------------------------------------------------------------
*/
function initVideoModal() {
  const modal = document.getElementById('videoModal');
  const closeBtn = document.getElementById('modalCloseBtn');
  if (!modal || !closeBtn) return;
  
  const modalVideo = document.getElementById('modalVideo');
  const modalIframe = document.getElementById('modalIframe');
  const playerWrapper = document.getElementById('videoPlayerWrapper');
  const cards = document.querySelectorAll('.project-card');
  const videoControls = document.getElementById('videoControls');
  
  // Audio/Video control buttons
  const playBtn = document.getElementById('playBtn');
  const muteBtn = document.getElementById('muteBtn');
  const volumeSlider = document.getElementById('volumeSlider');
  const timeDisplay = document.getElementById('timeDisplay');
  const speedSelect = document.getElementById('speedSelect');
  const fullscreenBtn = document.getElementById('fullscreenBtn');
  const videoTimeline = document.getElementById('videoTimeline');
  const timelineProgress = document.getElementById('timelineProgress');
  
  // Meta side columns
  const metaCategory = document.getElementById('modalCategory');
  const metaTitle = document.getElementById('modalTitle');
  const metaDesc = document.getElementById('modalDesc');
  const metaClient = document.getElementById('modalClient');
  const metaRole = document.getElementById('modalRole');
  const metaSoftwareTags = document.getElementById('modalSoftwareTags');

  // Create dynamic video spinner
  let videoSpinner = playerWrapper.querySelector('.video-loader');
  if (!videoSpinner) {
    videoSpinner = document.createElement('div');
    videoSpinner.className = 'video-loader';
    videoSpinner.style.cssText = `
      position: absolute;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      z-index: 5;
      display: none;
      flex-direction: column;
      align-items: center;
      gap: 12px;
      pointer-events: none;
    `;
    videoSpinner.innerHTML = `
      <div class="loader-spinner" style="border: 3px solid rgba(255, 69, 34, 0.1); border-top: 3px solid var(--accent); border-radius: 50%; width: 40px; height: 40px; margin: 0 auto; animation: spin 1s linear infinite;"></div>
      <p style="letter-spacing: 0.1em; text-transform: uppercase; font-size: 0.75rem; margin: 0; color: #a6a6aa; font-family: 'Space Grotesk', sans-serif;">Loading Stream...</p>
    `;
    playerWrapper.appendChild(videoSpinner);
  }

  function showSpinner() {
    videoSpinner.style.display = 'flex';
  }

  function hideSpinner() {
    videoSpinner.style.display = 'none';
  }

  // Bind loader hide events
  modalVideo.addEventListener('playing', hideSpinner);
  modalVideo.addEventListener('canplay', hideSpinner);
  modalIframe.addEventListener('load', hideSpinner);

  // Embed URL parser (uses privacy-enhanced youtube-nocookie.com to bypass client blocks)
  function getEmbedUrl(url) {
    let embedUrl = '';
    const ytRegex = /(?:youtube\.com\/(?:[^\/]+\/.+\/|(?:v|e(?:mbed)?)\/|.*[?&]v=)|youtu\.be\/)([^"&?\/ ]{11})/;
    const ytShortsRegex = /youtube\.com\/shorts\/([^"&?\/ ]{11})/;
    const vimeoRegex = /vimeo\.com\/(?:video\/|channels\/[^\/]+\/|groups\/[^\/]+\/forum\/videos\/|showcase\/[^\/]+\/video\/|manage\/videos\/)?([0-9]+)/;
    
    const ytMatch = url ? url.match(ytRegex) : null;
    const ytShortsMatch = url ? url.match(ytShortsRegex) : null;
    const vimeoMatch = url ? url.match(vimeoRegex) : null;
    
    if (ytShortsMatch) {
      embedUrl = `https://www.youtube-nocookie.com/embed/${ytShortsMatch[1]}?autoplay=1&rel=0`;
    } else if (ytMatch) {
      embedUrl = `https://www.youtube-nocookie.com/embed/${ytMatch[1]}?autoplay=1&rel=0`;
    } else if (vimeoMatch) {
      embedUrl = `https://player.vimeo.com/video/${vimeoMatch[1]}?autoplay=1&dnt=1`;
    }
    
    return embedUrl;
  }

  // Trigger modal overlay show
  function openModal(data) {
    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
    if (window.lenis) window.lenis.stop(); // Stop Lenis scroll when modal is open

    // Populate data values
    metaCategory.textContent = data.category || 'Portfolio';
    metaTitle.textContent = data.title || '';
    metaDesc.textContent = data.desc || '';
    metaClient.textContent = data.client || 'Personal Project';
    metaRole.textContent = data.role || 'Editor';

    // Split software tags
    metaSoftwareTags.innerHTML = '';
    if (data.software) {
      const tools = data.software.split(',');
      tools.forEach(t => {
        if (!t.trim()) return;
        const span = document.createElement('span');
        span.className = 'software-tag';
        span.textContent = t.trim();
        metaSoftwareTags.appendChild(span);
      });
    }

    // Detect external embed URL or direct video playback
    const embedUrl = getEmbedUrl(data.videoUrl);
    const isDriveUrl = data.videoUrl && data.videoUrl.includes('drive.google.com');

    // Force strict referrer policy to fix YouTube's Error 153 origin validation block
    modalIframe.setAttribute('referrerpolicy', 'strict-origin-when-cross-origin');

    if (embedUrl) {
      // External embed: Use iframe
      modalVideo.style.display = 'none';
      modalVideo.src = '';
      
      modalIframe.style.display = 'block';
      modalIframe.src = embedUrl;
      
      videoControls.style.display = 'none';
    } else if (isDriveUrl) {
      // Google Drive: Use iframe preview directly to avoid CORS/virus scan warning delays
      modalVideo.style.display = 'none';
      modalVideo.src = '';
      
      videoControls.style.display = 'none';
      modalIframe.style.display = 'block';
      
      const match = data.videoUrl.match(/drive\.google\.com\/(?:file\/d\/|open\?id=)([a-zA-Z0-9_-]+)/);
      if (match) {
        modalIframe.src = `https://drive.google.com/file/d/${match[1]}/preview`;
      } else {
        modalIframe.src = data.videoUrl;
      }
    } else {
      // Direct video: Use HTML5 tag
      modalIframe.style.display = 'none';
      modalIframe.src = '';
      
      modalVideo.style.display = 'block';
      modalVideo.src = data.videoUrl;
      
      videoControls.style.display = 'flex';
      
      // Show loading spinner only for custom HTML5 video playback
      showSpinner();
      
      // Reset muted state and load the new source
      modalVideo.muted = false;
      modalVideo.load();
      
      const playPromise = modalVideo.play();
      if (playPromise !== undefined) {
        playPromise
          .then(() => {
            updatePlayIcon(true);
          })
          .catch(err => {
            console.log('Autoplay with audio blocked. Retrying muted...', err);
            modalVideo.muted = true;
            modalVideo.play()
              .then(() => {
                updatePlayIcon(true);
              })
              .catch(e => {
                console.error('Muted autoplay failed too:', e);
                updatePlayIcon(false);
              });
          });
      } else {
        updatePlayIcon(true);
      }
    }
  }

  function closeModal() {
    modal.classList.remove('open');
    document.body.style.overflow = '';
    modalVideo.pause();
    modalVideo.src = '';
    modalIframe.src = '';
    hideSpinner();
    if (window.lenis) window.lenis.start(); // Restart Lenis scroll on modal close
  }

  // Handle Google Drive direct stream playback failures (e.g. large file size warnings)
  modalVideo.addEventListener('error', () => {
    if (modalVideo.src && (modalVideo.src.includes('drive.google.com') || modalVideo.src.includes('googleusercontent.com'))) {
      console.warn("Direct video stream failed (likely due to Google Drive file size limit). Falling back to iframe player.");
      
      const match = modalVideo.src.match(/[?&]id=([a-zA-Z0-9_-]+)/);
      if (match) {
        modalVideo.style.display = 'none';
        modalVideo.src = '';
        videoControls.style.display = 'none';
        
        modalIframe.style.display = 'block';
        modalIframe.setAttribute('referrerpolicy', 'strict-origin-when-cross-origin');
        modalIframe.src = `https://drive.google.com/file/d/${match[1]}/preview`;
      }
    }
  });

  // Expose modal function globally and bind initial triggers
  window.openVideoModal = openModal;
  bindModalTriggers();

  // Bind play showreel trigger
  const playShowreelBtn = document.getElementById('heroPlayShowreelBtn');
  if (playShowreelBtn) {
    playShowreelBtn.addEventListener('click', () => {
      openModal({
        videoUrl: 'https://drive.google.com/file/d/1HcKiNs0NsAsk3ezQ8x2w9G_ZfGNkwo4w/view?usp=sharing',
        title: 'Official Showreel',
        category: 'Showreel',
        desc: 'Official video editing and color correction showreel highlighting selected works, commercial transitions, and vfx styling.',
        client: 'Sandun Vidanage',
        role: 'Senior Video Editor',
        software: 'Premiere Pro, DaVinci Resolve'
      });
    });
  }



  closeBtn.addEventListener('click', closeModal);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });

  // Modal Video controls bindings
  function togglePlay() {
    if (modalVideo.paused) {
      modalVideo.play();
      updatePlayIcon(true);
    } else {
      modalVideo.pause();
      updatePlayIcon(false);
    }
  }

  function updatePlayIcon(isPlaying) {
    const playIcon = playBtn.querySelector('.play-icon');
    const pauseIcon = playBtn.querySelector('.pause-icon');
    if (isPlaying) {
      playIcon.style.display = 'none';
      pauseIcon.style.display = 'block';
      playerWrapper.classList.remove('paused');
    } else {
      playIcon.style.display = 'block';
      pauseIcon.style.display = 'none';
      playerWrapper.classList.add('paused');
    }
  }

  playBtn.addEventListener('click', togglePlay);
  modalVideo.addEventListener('click', togglePlay);

  // Mute volume control
  muteBtn.addEventListener('click', () => {
    modalVideo.muted = !modalVideo.muted;
    const volUp = muteBtn.querySelector('.volume-up-icon');
    const volMuted = muteBtn.querySelector('.volume-mute-icon');
    
    if (modalVideo.muted) {
      volUp.style.display = 'none';
      volMuted.style.display = 'block';
      volumeSlider.value = 0;
    } else {
      volUp.style.display = 'block';
      volMuted.style.display = 'none';
      volumeSlider.value = modalVideo.volume;
    }
  });

  // Change volume
  volumeSlider.addEventListener('input', (e) => {
    modalVideo.volume = e.target.value;
    modalVideo.muted = (e.target.value == 0);
    
    const volUp = muteBtn.querySelector('.volume-up-icon');
    const volMuted = muteBtn.querySelector('.volume-mute-icon');
    
    if (modalVideo.muted) {
      volUp.style.display = 'none';
      volMuted.style.display = 'block';
    } else {
      volUp.style.display = 'block';
      volMuted.style.display = 'none';
    }
  });

  // Format digital timers
  function formatTime(time) {
    const mins = Math.floor(time / 60);
    let secs = Math.floor(time % 60);
    if (secs < 10) secs = `0${secs}`;
    return `${mins}:${secs}`;
  }

  // Update scrubber progress bar on timeupdate
  modalVideo.addEventListener('timeupdate', () => {
    const percentage = (modalVideo.currentTime / modalVideo.duration) * 100;
    timelineProgress.style.width = `${percentage}%`;
    timeDisplay.textContent = `${formatTime(modalVideo.currentTime)} / ${formatTime(modalVideo.duration || 0)}`;
  });

  // Scrub timeline timelineProgress click
  videoTimeline.addEventListener('click', (e) => {
    const timelineWidth = videoTimeline.clientWidth;
    const clickX = e.offsetX;
    const duration = modalVideo.duration;
    modalVideo.currentTime = (clickX / timelineWidth) * duration;
  });

  // Drag timeline scrubber handler
  let isDraggingScrubber = false;
  videoTimeline.addEventListener('mousedown', () => isDraggingScrubber = true);
  window.addEventListener('mouseup', () => isDraggingScrubber = false);
  window.addEventListener('mousemove', (e) => {
    if (!isDraggingScrubber) return;
    const rect = videoTimeline.getBoundingClientRect();
    let x = e.clientX - rect.left;
    x = Math.max(0, Math.min(x, rect.width));
    modalVideo.currentTime = (x / rect.width) * modalVideo.duration;
  });

  // Change speed rates
  speedSelect.addEventListener('change', () => {
    modalVideo.playbackRate = parseFloat(speedSelect.value);
  });

  // Toggle fullscreens
  fullscreenBtn.addEventListener('click', () => {
    if (!document.fullscreenElement) {
      playerWrapper.requestFullscreen().catch(err => {
        console.log('Error opening fullscreen mode:', err);
      });
    } else {
      document.exitFullscreen();
    }
  });
}

/* 
   --------------------------------------------------------------------------
   6. SCROLL REVEAL ANIMATIONS (INTERSECTION OBSERVER)
   --------------------------------------------------------------------------
*/
function initScrollAnimations() {
  const elements = document.querySelectorAll('.reveal-up');
  
  // Stagger sibling elements dynamically for a waterfall reveal effect
  const parents = new Set();
  elements.forEach(el => {
    if (el.parentElement) {
      parents.add(el.parentElement);
    }
  });

  parents.forEach(parent => {
    const siblings = parent.querySelectorAll(':scope > .reveal-up');
    if (siblings.length > 1) {
      siblings.forEach((sib, index) => {
        if (!sib.style.transitionDelay) {
          sib.style.transitionDelay = `${index * 80}ms`;
        }
      });
    }
  });

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.08, // Trigger slightly earlier for responsive feel
      rootMargin: '0px 0px -50px 0px'
    });
    
    elements.forEach(el => observer.observe(el));
  } else {
    elements.forEach(el => el.classList.add('revealed'));
  }
}

/* 
   --------------------------------------------------------------------------
   7. SECURE CONTACT FORM DASHBOARD SUBMISSIONS
   --------------------------------------------------------------------------
*/
function initContactForm() {
  const form = document.getElementById('contactForm');
  const successMsg = document.getElementById('successMsg');
  const resetBtn = document.getElementById('successResetBtn');
  
  if (!form || !successMsg) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const submitBtn = form.querySelector('.submit-btn');
    const originalText = submitBtn.innerHTML;
    submitBtn.innerHTML = '<span>Compiling Secure Transmission...</span>';
    submitBtn.style.pointerEvents = 'none';

    const formData = new FormData(form);

    fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      body: formData
    })
    .then(response => response.json())
    .then(data => {
      if (data.success) {
        successMsg.classList.add('active');
        form.reset();
      } else {
        console.error("Web3Forms error:", data);
        alert(data.message || "Oops! Something went wrong. Please try again.");
      }
    })
    .catch(err => {
      console.error("Transmission error:", err);
      alert("Network error. Please check your connection and try again.");
    })
    .finally(() => {
      submitBtn.innerHTML = originalText;
      submitBtn.style.pointerEvents = 'auto';
    });
  });

  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      successMsg.classList.remove('active');
    });
  }
}

/* 
   --------------------------------------------------------------------------
   8. HOVER VIDEO PREVIEWS FOR SUBPAGES
   --------------------------------------------------------------------------
*/
function initHoverVideos() {
  const isHoverDevice = window.matchMedia('(hover: hover)').matches;
  if (!isHoverDevice) return;
  
  const cards = document.querySelectorAll('.project-card');
  cards.forEach(card => {
    const video = card.querySelector('.hover-video');
    if (!video) return;

    card.addEventListener('mouseenter', () => {
      video.currentTime = 0;
      const playPromise = video.play();
      if (playPromise !== undefined) {
        playPromise.catch(error => {
          console.log('Video preview playback blocked:', error);
        });
      }
    });

    card.addEventListener('mouseleave', () => {
      video.pause();
      video.currentTime = 0;
    });
  });
}

/* 
   --------------------------------------------------------------------------
   9. DYNAMIC PORTFOLIO MANAGEMENT (GOOGLE SHEETS DATABASE INTEGRATION)
   --------------------------------------------------------------------------
*/

function bindModalTriggers() {
  const cards = document.querySelectorAll('.project-card:not(.upcoming-placeholder)');
  cards.forEach(card => {
    if (card.getAttribute('data-modal-bound')) return;
    card.setAttribute('data-modal-bound', 'true');
    
    card.addEventListener('click', (e) => {
      // Prevent default link navigation so clicking opens modal instead of redirecting
      e.preventDefault();
      
      if (typeof window.openVideoModal === 'function') {
        const categoryEl = card.querySelector('.badge') || card.querySelector('.project-category');
        const tags = Array.from(card.querySelectorAll('.project-tags .tag')).map(t => t.textContent).join(', ');
        const data = {
          videoUrl: card.getAttribute('data-video-url') || card.getAttribute('href'),
          title: card.getAttribute('data-title') || (card.querySelector('.project-title') ? card.querySelector('.project-title').textContent : ''),
          category: categoryEl ? categoryEl.textContent : 'Portfolio',
          desc: card.getAttribute('data-desc') || (card.querySelector('.project-summary') ? card.querySelector('.project-summary').textContent : ''),
          client: card.getAttribute('data-client') || 'Personal Project',
          role: card.getAttribute('data-role') || 'Editor',
          software: card.getAttribute('data-software') || tags
        };
        window.openVideoModal(data);
      }
    });
  });
}

function normalizeCategory(cat) {
  if (!cat) return '';
  return String(cat).trim().toLowerCase().replace(/[-_ ]/g, '');
}

// HELPER FUNCTIONS FOR GOOGLE DRIVE MEDIA CONVERSIONS
function getDriveImageUrl(url, width = 600) {
  if (!url) return '';
  const urlStr = String(url);
  const match = urlStr.match(/drive\.google\.com\/(?:file\/d\/|open\?id=)([a-zA-Z0-9_-]+)/);
  if (match) {
    return `https://lh3.googleusercontent.com/d/${match[1]}=w${width}`;
  }
  return urlStr;
}

function getDriveVideoUrl(url) {
  if (!url) return '';
  const urlStr = String(url);
  const match = urlStr.match(/drive\.google\.com\/(?:file\/d\/|open\?id=)([a-zA-Z0-9_-]+)/);
  if (match) {
    return `https://drive.google.com/uc?id=${match[1]}`;
  }
  return urlStr;
}

function loadVimeoThumbnail(videoUrl, imgElement) {
  const vimeoRegex = /vimeo\.com\/(?:video\/|channels\/[^\/]+\/|groups\/[^\/]+\/forum\/videos\/|showcase\/[^\/]+\/video\/|manage\/videos\/)?([0-9]+)/;
  const vimeoMatch = videoUrl.match(vimeoRegex);
  if (!vimeoMatch) return;
  const id = vimeoMatch[1];
  
  const cacheKey = `vimeo_thumb_${id}`;
  const cached = localStorage.getItem(cacheKey);
  if (cached) {
    imgElement.src = cached;
    return;
  }
  
  fetch(`https://vimeo.com/api/oembed.json?url=https://vimeo.com/${id}`)
    .then(res => res.json())
    .then(data => {
      if (data.thumbnail_url) {
        const highRes = data.thumbnail_url.replace(/_[0-9]+x[0-9]+/, '_640');
        imgElement.src = highRes;
        localStorage.setItem(cacheKey, highRes);
      }
    })
    .catch(err => {
      console.warn('Failed to load Vimeo thumbnail:', err);
    });
}

const CATEGORY_FALLBACK_THUMBS = {
  'recipes': 'assets/thumb_action.png',
  'events': 'assets/thumb_event.png',
  'graphic-designs': 'assets/thumb_graphic.png',
  'reels': 'assets/thumb_fashion.png',
  'music-videos': 'assets/thumb_music_video.png',
  'documentaries': 'assets/thumb_nature.png',
  'motion-graphics': 'assets/thumb_mographics.png',
  'reviews': 'assets/thumb_cyberpunk.png',
  'podcasts': 'assets/thumb_podcast.png',
  'commercials': 'assets/thumb_commercials.png',
  'ai-videos': 'assets/thumb_cyberpunk.png'
};

function resolveThumbnail(item, imgElement, category) {
  const defaultThumb = CATEGORY_FALLBACK_THUMBS[category.toLowerCase()] || 'assets/thumb_event.png';

  if (item.thumbnail && item.thumbnail.trim()) {
    imgElement.src = getDriveImageUrl(item.thumbnail, 600);
    return;
  }
  
  const videoUrl = item.videoUrl;
  if (!videoUrl) {
    imgElement.src = defaultThumb;
    return;
  }
  
  const isDrive = videoUrl.includes('drive.google.com');
  const isYt = /youtube\.com|youtu\.be/.test(videoUrl);
  const isVimeo = videoUrl.includes('vimeo.com');
  
  if (isDrive) {
    // Replace <img> with paused <video> element to draw full frame at a calculated seek time (avoiding black intros)
    const directVideoUrl = getDriveVideoUrl(videoUrl);
    if (directVideoUrl) {
      const parent = imgElement.parentElement;
      const video = document.createElement('video');
      video.className = imgElement.className;
      video.preload = 'metadata';
      video.muted = true;
      video.playsInline = true;
      video.style.objectFit = 'cover';
      video.style.width = '100%';
      video.style.height = '100%';
      
      // Set source
      video.src = directVideoUrl;
      
      // Dynamically seek to skip black frames (minimum 3 seconds, up to 10 seconds or 15% of duration)
      video.addEventListener('loadedmetadata', () => {
        const seekTime = Math.max(3, Math.min(10, video.duration * 0.15 || 5));
        video.currentTime = seekTime;
      });
      
      video.addEventListener('error', () => {
        console.warn('Paused video thumbnail failed, falling back to Drive image api:', videoUrl);
        const fallbackImg = document.createElement('img');
        fallbackImg.className = imgElement.className;
        fallbackImg.loading = 'lazy';
        
        const match = videoUrl.match(/drive\.google\.com\/(?:file\/d\/|open\?id=)([a-zA-Z0-9_-]+)/);
        fallbackImg.src = match ? `https://lh3.googleusercontent.com/d/${match[1]}=w600` : defaultThumb;
        
        if (video.parentElement) {
          video.parentElement.replaceChild(fallbackImg, video);
        }
      });
      
      parent.replaceChild(video, imgElement);
    } else {
      imgElement.src = defaultThumb;
    }
  } else if (isYt) {
    const ytRegex = /(?:youtube\.com\/(?:[^\/]+\/.+\/|(?:v|e(?:mbed)?)\/|.*[?&]v=)|youtu\.be\/)([^"&?\/ ]{11})/;
    const ytShortsRegex = /youtube\.com\/shorts\/([^"&?\/ ]{11})/;
    const ytMatch = videoUrl.match(ytRegex);
    const ytShortsMatch = videoUrl.match(ytShortsRegex);
    const id = ytShortsMatch ? ytShortsMatch[1] : (ytMatch ? ytMatch[1] : null);
    if (id) {
      imgElement.src = `https://img.youtube.com/vi/${id}/hqdefault.jpg`;
    } else {
      imgElement.src = defaultThumb;
    }
  } else if (isVimeo) {
    imgElement.src = defaultThumb;
    loadVimeoThumbnail(videoUrl, imgElement);
  } else if (videoUrl.endsWith('.mp4') || videoUrl.includes('.mp4?')) {
    // Replace <img> with paused <video> element to draw full frame at a calculated seek time (avoiding black intros)
    const parent = imgElement.parentElement;
    const video = document.createElement('video');
    video.className = imgElement.className;
    video.preload = 'metadata';
    video.muted = true;
    video.playsInline = true;
    video.style.objectFit = 'cover';
    video.style.width = '100%';
    video.style.height = '100%';
    
    // Set source
    video.src = videoUrl;
    
    // Dynamically seek to skip black frames
    video.addEventListener('loadedmetadata', () => {
      const seekTime = Math.max(3, Math.min(10, video.duration * 0.15 || 5));
      video.currentTime = seekTime;
    });
    
    video.addEventListener('error', () => {
      const fallbackImg = document.createElement('img');
      fallbackImg.className = imgElement.className;
      fallbackImg.loading = 'lazy';
      fallbackImg.src = defaultThumb;
      if (video.parentElement) {
        video.parentElement.replaceChild(fallbackImg, video);
      }
    });
    
    parent.replaceChild(video, imgElement);
  } else {
    imgElement.src = defaultThumb;
  }
}

function initDynamicPortfolio() {
  if (!GOOGLE_SHEET_API_URL) return;

  const grid = document.getElementById('portfolio-grid');
  const hasCollages = document.querySelector('.banner-card');
  if (!grid && !hasCollages) return; // Only run if portfolio grid or banner collages exist

  // If there's a portfolio grid, extract the category from the page filename
  let category = '';
  let originalHTML = '';
  if (grid) {
    const pageName = window.location.pathname.split('/').pop().replace('.html', '');
    if (pageName !== 'index' && pageName !== '') {
      category = pageName;
      originalHTML = grid.innerHTML;
    }
  }

  // Try loading from localStorage first (Stale-While-Revalidate pattern)
  const cacheKey = 'vortex_portfolio_cache_v2';
  const cachedRaw = localStorage.getItem(cacheKey);
  let hasRenderedFromCache = false;

  if (cachedRaw) {
    try {
      const data = JSON.parse(cachedRaw);
      if (grid && category) {
        const items = data.filter(item => item.category && normalizeCategory(item.category) === normalizeCategory(category));
        if (items.length > 0) {
          renderGridItems(grid, items, category);
          hasRenderedFromCache = true;
        }
      }
      initCategoryCollages(data);
    } catch (e) {
      console.warn('Failed to parse portfolio cache:', e);
    }
  }

  // Show static fallback HTML instantly while fetching database in the background

  // Fetch fresh data in background
  fetch(GOOGLE_SHEET_API_URL)
    .then(response => {
      if (!response.ok) throw new Error('Network response not ok');
      return response.json();
    })
    .then(data => {
      // Save fresh data to cache
      localStorage.setItem(cacheKey, JSON.stringify(data));

      if (grid && category) {
        // Filter category items
        const items = data.filter(item => item.category && normalizeCategory(item.category) === normalizeCategory(category));

        if (items.length === 0) {
          // If the database has 0 entries for this category, display original hardcoded HTML
          grid.innerHTML = originalHTML;
          bindModalTriggers();
          initHoverVideos();
          initScrollAnimations();
        } else {
          // If we already rendered from cache, we only re-render if the items have actually changed
          if (hasRenderedFromCache) {
            const currentDataIds = Array.from(grid.querySelectorAll('.project-card:not(.upcoming-placeholder)'))
              .map(card => card.getAttribute('data-id') + '-' + card.getAttribute('data-title'));
            const newDataIds = items.map(item => (item.id || '') + '-' + item.title);

            const isSame = JSON.stringify(currentDataIds) === JSON.stringify(newDataIds);
            if (!isSame) {
              renderGridItems(grid, items, category);
            }
          } else {
            renderGridItems(grid, items, category);
          }
        }
      }

      // Populate banner collages (currently just Reels for testing)
      initCategoryCollages(data);
    })
    .catch(error => {
      console.error('Error loading database:', error);
      
      // If we didn't render from cache and have a grid, show offline warning and fallback
      if (grid && category && !hasRenderedFromCache) {
        grid.innerHTML = `
          <div style="grid-column: 1 / -1; text-align: center; padding: 40px 20px; border: 1px dashed var(--border-color); border-radius: 12px; background: rgba(255, 255, 255, 0.02);">
            <p style="color: var(--accent); font-weight: 600; margin-bottom: 8px;">Database Offline</p>
            <p style="color: var(--text-muted); font-size: 0.9rem; margin-bottom: 20px;">Displaying cached local portfolio.</p>
          </div>
        `;
        
        setTimeout(() => {
          grid.innerHTML = originalHTML;
          bindModalTriggers();
          initHoverVideos();
        }, 1500);
      }
    });
}

function initCategoryCollages(data) {
  if (!data || !Array.isArray(data)) return;

  const banners = document.querySelectorAll('.banner-card');
  if (banners.length === 0) return;

  banners.forEach(banner => {
    const href = banner.getAttribute('href');
    if (!href) return;

    // Extract category name from filename (e.g. reels.html -> reels)
    const category = href.split('/').pop().replace('.html', '');
    if (category === 'index' || category === '') return;

    // Filter category items
    let categoryItems = data.filter(item => item.category && normalizeCategory(item.category) === normalizeCategory(category));

    // Fallback collage items for graphic designs if database returns empty
    if (categoryItems.length === 0 && normalizeCategory(category) === 'graphicdesigns') {
      categoryItems = [
        { title: 'BirelART Racing Poster', thumbnail: 'https://drive.google.com/file/d/1KTpPJxbB60KOPVQyMBiA3sM6aV1btL6k' },
        { title: 'Flyer 4 Poster', thumbnail: 'https://drive.google.com/file/d/1BlmUgCpYw9ameu2TmPSnJ6qujnmUum3J' },
        { title: 'Post 4 Campaign Art', thumbnail: 'https://drive.google.com/file/d/1cIzzSBRcNNnHORC3C51p5TX5ua7_Vi2E' },
        { title: 'New Concept Layout', thumbnail: 'https://drive.google.com/file/d/1xa7eZcfCNRIpoFeaj0FvhbdLo2Y4vg0f' },
        { title: 'Post 5 Branding Concept', thumbnail: 'https://drive.google.com/file/d/1-HFOJoOEnSvp3UJgknS-puuSEHiXMDwJ' }
      ];
    }

    // If there are 0 database items for this category, retain or restore static background cover
    if (categoryItems.length === 0) {
      const oldBg = banner.querySelector('.banner-bg');
      if (oldBg) oldBg.style.display = 'block';
      const oldOverlay = banner.querySelector('.banner-overlay');
      if (oldOverlay) oldOverlay.style.display = 'block';
      
      const collageContainer = banner.querySelector('.banner-collage');
      if (collageContainer) collageContainer.remove();
      const collageOverlay = banner.querySelector('.banner-collage-overlay');
      if (collageOverlay) collageOverlay.remove();
      return;
    }

    // Extract up to 5 thumbnails from the category items
    const collageItems = [];
    for (const item of categoryItems) {
      const thumbUrl = item.thumbnail && item.thumbnail.trim()
        ? getDriveImageUrl(item.thumbnail, 300)
        : (item.videoUrl ? getDriveImageUrl(item.videoUrl, 300) : '');
      
      if (thumbUrl) {
        collageItems.push({
          title: item.title,
          thumbnail: thumbUrl
        });
      }
      if (collageItems.length >= 5) break;
    }

    // Fallback duplicates if we have less than 5 thumbnails but at least 1
    const originalLength = collageItems.length;
    if (originalLength < 5 && originalLength > 0) {
      while (collageItems.length < 5) {
        collageItems.push(collageItems[collageItems.length % originalLength]);
      }
    }

    if (collageItems.length === 0) return;

    // Initialize collage grid container
    let collageContainer = banner.querySelector('.banner-collage');
    if (!collageContainer) {
      collageContainer = document.createElement('div');
      collageContainer.className = 'banner-collage';
      
      const overlay = document.createElement('div');
      overlay.className = 'banner-collage-overlay';
      
      // Hide standard static background image & overlay
      const oldBg = banner.querySelector('.banner-bg');
      if (oldBg) oldBg.style.display = 'none';
      const oldOverlay = banner.querySelector('.banner-overlay');
      if (oldOverlay) oldOverlay.style.display = 'none';
      
      // Prepend to card
      banner.insertBefore(collageContainer, banner.firstChild);
      banner.insertBefore(overlay, banner.querySelector('.banner-content'));
    }

    // Populate images
    collageContainer.innerHTML = collageItems.map((item, idx) => `
      <div class="collage-item">
        <img src="${item.thumbnail}" alt="${item.title} Thumbnail" loading="lazy" data-idx="${idx}">
      </div>
    `).join('');

    // Safe error handling: If images fail to load (e.g. CORS / Google Drive restrictions), revert to static cover
    let failedImages = 0;
    const imgs = collageContainer.querySelectorAll('img');
    imgs.forEach(img => {
      img.addEventListener('error', () => {
        failedImages++;
        if (failedImages >= 2) {
          const oldBg = banner.querySelector('.banner-bg');
          if (oldBg) oldBg.style.display = 'block';
          const oldOverlay = banner.querySelector('.banner-overlay');
          if (oldOverlay) oldOverlay.style.display = 'block';
          collageContainer.remove();
          const collageOverlay = banner.querySelector('.banner-collage-overlay');
          if (collageOverlay) collageOverlay.remove();
        } else {
          img.src = CATEGORY_FALLBACK_THUMBS[category.toLowerCase()] || 'assets/thumb_event.png';
        }
      });
    });
  });
}

function renderGridItems(grid, items, category) {
  grid.innerHTML = ''; // Clear loading spinner

  items.forEach(item => {
    // Normalize format strings (e.g. "format 9:16", "9:16", "9-16" -> "format-9-16")
    let cardFormat = 'format-16-9'; // Default
    if (category && (category.toLowerCase() === 'reels' || category.toLowerCase() === 'events')) {
      cardFormat = 'format-9-16';
    } else if (category && category.toLowerCase() === 'graphic-designs') {
      cardFormat = 'format-1-1';
    }
    
    if (item.format) {
      const fmt = item.format.toLowerCase();
      if (fmt.includes('9') && fmt.includes('16')) {
        cardFormat = 'format-9-16';
      } else if (fmt.includes('1') && fmt.includes('1')) {
        cardFormat = 'format-1-1';
      } else if (fmt.includes('16') && fmt.includes('9')) {
        cardFormat = 'format-16-9';
      }
    }
    
    // Parse duration. Google sheets might convert durations like 01:05 to ISO datetime string, decimals, or numeric strings.
    let duration = item.duration;
    if (duration !== undefined && duration !== null && duration !== '') {
      if (typeof duration === 'number') {
        duration = Number(duration).toFixed(2).replace('.', ':');
      } else if (typeof duration === 'string') {
        if (duration.includes('T') && duration.includes('Z')) {
          const timePart = duration.split('T')[1].split('.')[0]; // e.g. "19:45:28"
          const parts = timePart.split(':');
          if (parts.length >= 3) {
            if (['00', '12', '19', '18', '11', '05', '06'].includes(parts[0])) {
              duration = `${parts[1]}:${parts[2]}`;
            } else {
              duration = `${parts[0]}:${parts[1]}`;
            }
          }
        } else if (!duration.includes(':') && !isNaN(Number(duration))) {
          duration = Number(duration).toFixed(2).replace('.', ':');
        }
      }
    } else {
      duration = '00:00';
    }
    
    // Parse badges (comma separated, fallback to category)
    const badgeList = item.badges ? item.badges.split(',') : [category];
    const primaryBadge = badgeList[0].trim();
    
    // Parse software tags
    const tagList = item.software ? item.software.split(',') : [];
    const tagsHTML = tagList.map(tag => `<span class="tag">${tag.trim()}</span>`).join('');

    const card = document.createElement('a');
    card.href = item.videoUrl;
    card.target = '_blank';
    card.rel = 'noopener noreferrer';
    card.className = `project-card ${cardFormat} reveal-up`;
    card.setAttribute('data-category', item.category);
    card.setAttribute('data-id', item.id || `project-${Math.random().toString(36).substr(2, 9)}`);
    card.setAttribute('data-video-url', item.videoUrl);
    card.setAttribute('data-title', item.title);
    card.setAttribute('data-desc', item.desc || item.summary || '');
    card.setAttribute('data-client', item.client || 'Personal Project');
    card.setAttribute('data-role', item.role || 'Editor');
    card.setAttribute('data-software', item.software || '');

    // Parse thumbnail and hover video URLs to support Google Drive direct links
    const hoverSrc = getDriveVideoUrl(item.hoverVideoUrl);

    card.innerHTML = `
      <div class="media-container" aria-label="Project Preview: ${item.title}">
          <img src="" alt="${item.title} Thumbnail" class="thumbnail" loading="lazy">
          ${hoverSrc ? `<video class="hover-video" src="${hoverSrc}" loop muted playsinline></video>` : ''}
          <div class="card-overlay">
              <div class="play-indicator" aria-hidden="true">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                      <polygon points="5 3 19 12 5 21 5 3"></polygon>
                  </svg>
              </div>
              <div class="card-meta-quick">
                  <span class="badge">${primaryBadge}</span>
                  <span class="duration">${duration}</span>
              </div>
          </div>
      </div>
      <div class="project-info">
          <div>
              <h3 class="project-title">${item.title}</h3>
              <p class="project-summary">${item.summary || ''}</p>
          </div>
          <div class="project-tags">
              ${tagsHTML}
          </div>
      </div>
    `;

    // Resolve thumbnail dynamically (extract frame or use fallback covers)
    const imgElement = card.querySelector('.thumbnail');
    resolveThumbnail(item, imgElement, category);

    grid.appendChild(card);
  });

  // Append upcoming placeholder card (always vertical 9:16)
  const placeholderFormat = 'format-9-16';
  const categoryDisplayName = category.replace('-', ' ').replace(/\b\w/g, c => c.toUpperCase());

  const placeholder1 = document.createElement('div');
  placeholder1.className = `project-card ${placeholderFormat} upcoming-placeholder reveal-up`;
  placeholder1.innerHTML = `
      <div class="media-container" aria-label="Upcoming Project Placeholder">
          <div class="placeholder-glow-content">
              <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" class="placeholder-icon">
                  <polygon points="23 7 16 12 23 17 23 7"></polygon>
                  <rect x="1" y="5" width="15" height="14" rx="2" ry="2"></rect>
              </svg>
              <p>More ${categoryDisplayName} Coming Soon</p>
          </div>
      </div>
      <div class="project-info">
          <div>
              <h3 class="project-title">Future Edit</h3>
              <p class="project-summary">Upcoming projects and custom edits showcase.</p>
          </div>
      </div>
  `;
  grid.appendChild(placeholder1);

  // Re-bind actions on new elements
  bindModalTriggers();
  initHoverVideos();
  initScrollAnimations();
}

/* 
   --------------------------------------------------------------------------
   8. PREMIUM HERO SCALE-TO-PANEL SCROLL TRANSITION
   --------------------------------------------------------------------------
*/
function initHeroPanelScrollAnimation() {
  const hero = document.getElementById('hero');
  const heroContent = document.querySelector('.hero .hero-content');
  const scrollIndicator = document.getElementById('scrollIndicator');
  
  if (!hero) return;
  
  // Wrap hero dynamically to establish sticky tracking space
  const wrapper = document.createElement('div');
  wrapper.className = 'hero-container';
  wrapper.style.position = 'relative';
  wrapper.style.height = '100vh';
  wrapper.style.background = '#000000';
  wrapper.style.overflow = 'visible';
  
  hero.parentNode.insertBefore(wrapper, hero);
  wrapper.appendChild(hero);
  
  // Configure sticky styling on the hero panel
  hero.style.position = 'sticky';
  hero.style.top = '0';
  hero.style.height = '100vh';
  hero.style.zIndex = '2';
  hero.style.transformOrigin = 'center center';
  hero.style.willChange = 'transform, border-radius, box-shadow, border';
  
  // Scroll event listener
  let heroTicking = false;
  window.addEventListener('scroll', () => {
    if (!heroTicking) {
      window.requestAnimationFrame(() => {
        const scrollY = window.scrollY;
        const range = 650; // Transition finishes over 650px of scroll
        let progress = scrollY / range;
        if (progress > 1) progress = 1;
        if (progress < 0) progress = 0;
        
        // Performance guard: hide hero completely when scrolled past range
        if (progress >= 1) {
          hero.style.visibility = 'hidden';
        } else {
          hero.style.visibility = 'visible';
        }
        
        // Scale down from 1 to 0.92
        const scale = 1 - (progress * 0.08);
        // Smooth border-radius from 0 to 28px
        const borderRadius = progress * 28;
        // Fade out text content
        const contentOpacity = 1 - (progress * 1.6);
        const safeOpacity = contentOpacity < 0 ? 0 : contentOpacity;
        
        // Apply visual styling
        hero.style.transform = `scale(${scale})`;
        hero.style.borderRadius = `${borderRadius}px`;
        
        if (heroContent) {
          heroContent.style.opacity = safeOpacity;
          heroContent.style.transform = `translateY(${progress * 55}px)`; // Parallax drop
        }
        
        if (scrollIndicator) {
          scrollIndicator.style.opacity = safeOpacity;
        }
        
        // Add sleek border and dark shadow as the card scales down
        if (progress > 0.02) {
          hero.style.boxShadow = `0 30px 70px rgba(0, 0, 0, ${progress * 0.95})`;
          hero.style.border = `1px solid rgba(255, 255, 255, ${progress * 0.12})`;
        } else {
          hero.style.boxShadow = 'none';
          hero.style.border = 'none';
        }
        heroTicking = false;
      });
      heroTicking = true;
    }
  });
}

function initBackToTop() {
  const btn = document.createElement('button');
  btn.className = 'back-to-top';
  btn.setAttribute('aria-label', 'Back to top');
  btn.innerHTML = `
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
      <polyline points="18 15 12 9 6 15"></polyline>
    </svg>
  `;
  document.body.appendChild(btn);

  let topTicking = false;
  window.addEventListener('scroll', () => {
    if (!topTicking) {
      window.requestAnimationFrame(() => {
        if (window.scrollY > 400) {
          btn.classList.add('visible');
        } else {
          btn.classList.remove('visible');
        }
        topTicking = false;
      });
      topTicking = true;
    }
  });

  btn.addEventListener('click', () => {
    if (window.lenis) {
      window.lenis.scrollTo(0);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  });
}
