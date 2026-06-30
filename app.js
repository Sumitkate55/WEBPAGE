document.addEventListener('DOMContentLoaded', () => {
  
  /* ==========================================================================
     1. CINEMATIC LOADING PRELOADER
     ========================================================================== */
  const loader = document.getElementById('loader');
  const progressBar = document.getElementById('loader-progress');
  const enterBtn = document.getElementById('enter-btn');
  const batteryMetric = document.getElementById('loader-battery');
  
  let loadProgress = 0;
  let batteryCharge = 94;
  
  const loadInterval = setInterval(() => {
    loadProgress += Math.floor(Math.random() * 8) + 2;
    if (loadProgress >= 100) {
      loadProgress = 100;
      clearInterval(loadInterval);
      
      // Reveal enter button
      progressBar.parentElement.style.opacity = '0';
      setTimeout(() => {
        progressBar.parentElement.style.display = 'none';
        enterBtn.classList.add('ready');
      }, 500);
    }
    progressBar.style.width = `${loadProgress}%`;
    
    // Increment battery charge metric slowly
    if (loadProgress % 20 === 0 && batteryCharge < 100) {
      batteryCharge++;
      batteryMetric.textContent = `BATT ${batteryCharge}%`;
    }
  }, 60);

  // Enter Experience Click Handler
  const ambientHum = document.getElementById('ambient-hum');
  const shutterSound = document.getElementById('shutter-sound');
  const mainNav = document.getElementById('main-nav');
  const letterboxTop = document.getElementById('letterbox-top');
  const letterboxBottom = document.getElementById('letterbox-bottom');
  
  let soundEnabled = false;
  
  enterBtn.addEventListener('click', () => {
    // Play camera shutter sound
    shutterSound.volume = 0.4;
    shutterSound.play().catch(e => console.log("Audio play blocked by browser."));
    
    // Shutter flash effect
    document.body.style.filter = 'blur(15px) brightness(2)';
    
    // Transition preloader screen
    loader.style.opacity = '0';
    setTimeout(() => {
      loader.style.display = 'none';
      
      // Open camera crop bounds (widescreen shutter reveal)
      letterboxTop.style.height = '8vh';
      letterboxBottom.style.height = '8vh';
      
      // Reveal nav
      mainNav.classList.add('visible');
      
      // Reset page filter
      document.body.style.filter = 'none';
      document.body.style.transition = 'filter 1s ease';
      
      // Enable ambient hum loop
      soundEnabled = true;
      toggleVolumeIcons();
      ambientHum.volume = 0.15;
      ambientHum.play().catch(e => console.log("Ambient hum blocked by browser."));
    }, 600);
  });

  /* ==========================================================================
     2. AUDIO CONTROL CONTROLLER
     ========================================================================== */
  const soundBtn = document.getElementById('sound-btn');
  const muteIcon = document.getElementById('volume-icon-mute');
  const playIcon = document.getElementById('volume-icon-play');
  
  soundBtn.addEventListener('click', () => {
    soundEnabled = !soundEnabled;
    toggleVolumeIcons();
    
    if (soundEnabled) {
      ambientHum.volume = 0.15;
      ambientHum.play().catch(e => console.log("Ambient play blocked."));
    } else {
      ambientHum.pause();
    }
    
    // Brief button click sound feedback
    shutterSound.currentTime = 0;
    shutterSound.volume = 0.15;
    shutterSound.play().catch(e => {});
  });
  
  function toggleVolumeIcons() {
    if (soundEnabled) {
      muteIcon.style.display = 'none';
      playIcon.style.display = 'block';
    } else {
      muteIcon.style.display = 'block';
      playIcon.style.display = 'none';
    }
  }

  /* ==========================================================================
     3. FLOATING NAV SCROLL HIGHLIGHTING & FOCAL LENGTH SIMULATOR
     ========================================================================== */
  const scenes = document.querySelectorAll('header.scene, section.scene, footer.scene');
  const navLinks = document.querySelectorAll('.nav-link');
  
  const observerOptions = {
    root: null,
    rootMargin: '-30% 0px -40% 0px', // Center of viewport trigger
    threshold: 0
  };
  
  const sceneObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('active');
          }
        });
      }
    });
  }, observerOptions);
  
  scenes.forEach(scene => {
    sceneObserver.observe(scene);
  });
  
  // Custom lens focal length simulator in viewfinder on scroll
  const heroLens = document.getElementById('hero-lens');
  const focalLengths = ['16mm', '24mm', '35mm', '50mm', '85mm'];
  
  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    // Map scroll index to viewfinder lenses
    const lensIndex = Math.min(
      Math.floor(scrollY / (window.innerHeight * 0.4)),
      focalLengths.length - 1
    );
    if (heroLens) {
      heroLens.textContent = focalLengths[lensIndex];
    }
  });

  /* ==========================================================================
     4. DIRECTORIAL PILLARS VIDEO TOGGLE
     ========================================================================== */
  const pillarCards = document.querySelectorAll('.pillar-card');
  const pillarsVideo = document.getElementById('pillars-video');
  
  pillarCards.forEach(card => {
    card.addEventListener('mouseenter', () => {
      // Clear active classes
      pillarCards.forEach(c => c.classList.remove('active'));
      // Add active state to card
      card.classList.add('active');
      
      const videoSrc = card.getAttribute('data-video');
      
      if (videoSrc) {
        // Only swap if source is different
        const currentSrc = pillarsVideo.querySelector('source').getAttribute('src');
        if (currentSrc !== videoSrc) {
          // Play click sound feedback
          shutterSound.currentTime = 0;
          shutterSound.volume = 0.1;
          shutterSound.play().catch(e => {});
          
          // Animate viewport flash
          pillarsVideo.style.filter = 'brightness(1.5) contrast(1.1)';
          
          setTimeout(() => {
            pillarsVideo.querySelector('source').setAttribute('src', videoSrc);
            pillarsVideo.load();
            pillarsVideo.play().catch(e => {});
            pillarsVideo.style.filter = 'contrast(1.05) brightness(0.92)';
          }, 150);
        }
      }
    });
  });

  /* ==========================================================================
     5. COLOR GRADING RESOLVE SIMULATOR (SLIDER)
     ========================================================================== */
  const sliderContainer = document.getElementById('grading-slider-container');
  const sliderBar = document.getElementById('slider-bar');
  const gradedImg = document.getElementById('graded-image');
  
  let isDragging = false;
  
  function updateSliderSplit(clientX) {
    const rect = sliderContainer.getBoundingClientRect();
    let x = clientX - rect.left;
    
    // Constrain within bounds
    x = Math.max(0, Math.min(rect.width, x));
    const percent = (x / rect.width) * 100;
    
    // Move divider bar
    sliderBar.style.left = `${percent}%`;
    
    // Clip graded image (reveal from right side)
    gradedImg.style.clipPath = `polygon(${percent}% 0, 100% 0, 100% 100%, ${percent}% 100%)`;
  }
  
  // Mouse Event listeners
  sliderContainer.addEventListener('mousedown', (e) => {
    isDragging = true;
    updateSliderSplit(e.clientX);
  });
  
  window.addEventListener('mouseup', () => {
    isDragging = false;
  });
  
  window.addEventListener('mousemove', (e) => {
    if (!isDragging) return;
    updateSliderSplit(e.clientX);
  });
  
  // Touch Event listeners (for mobile devices)
  sliderContainer.addEventListener('touchstart', (e) => {
    isDragging = true;
    updateSliderSplit(e.touches[0].clientX);
  });
  
  window.addEventListener('touchend', () => {
    isDragging = false;
  });
  
  window.addEventListener('touchmove', (e) => {
    if (!isDragging) return;
    updateSliderSplit(e.touches[0].clientX);
  });

  /* ==========================================================================
     6. FORMSPREE AJAX BRIEF FORM SUBMISSION
     ========================================================================== */
  const contactForm = document.getElementById('contact-form');
  const creditsRoll = document.getElementById('credits-roll');
  
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Capture user details for dynamic credits roll injection
    const directorName = document.getElementById('client-name').value;
    const projectType = document.getElementById('project-type').value || "PRODUCTION";
    
    // Play camera flash shutter sound
    shutterSound.currentTime = 0;
    shutterSound.volume = 0.5;
    shutterSound.play().catch(e => {});
    
    const formBox = contactForm.parentElement;
    const submitBtn = contactForm.querySelector('.brief-submit-btn');
    const originalBtnText = submitBtn.innerHTML;
    
    // Disable inputs and show loading state
    submitBtn.disabled = true;
    submitBtn.innerHTML = '<span>Transmitting...</span>';
    
    // Prepare FormData for Formspree
    const data = new FormData(contactForm);
    
    fetch(contactForm.action, {
      method: 'POST',
      body: data,
      headers: {
        'Accept': 'application/json'
      }
    })
    .then(response => {
      if (response.ok) {
        // Animate contact form box into a credits card
        formBox.style.transition = 'all 1s cubic-bezier(0.16, 1, 0.3, 1)';
        formBox.style.opacity = '0';
        formBox.style.transform = 'scale(0.95)';
        
        setTimeout(() => {
          formBox.innerHTML = `
            <div style="text-align: center; padding: 20px; font-family: var(--font-mono); text-transform: uppercase;">
              <h3 style="color: var(--accent); font-size: 15px; letter-spacing: 3px; margin-bottom: 20px;">// TRANSMISSION SUCCESSFUL //</h3>
              <p style="color: var(--text-primary); font-size: 12px; letter-spacing: 1.5px; line-height: 1.8;">
                TREATMENT BRIEF RECEIVED IN FORMSPREE INBOX.<br>
                PROJECT STAGE: PRE-PRODUCTION.<br>
                SAHIL GORE WILL TRANSMIT A RESPONSE TO YOUR OUTLET.
              </p>
            </div>
          `;
          formBox.style.opacity = '1';
          formBox.style.transform = 'scale(1)';
          
          // Inject new credit dynamically
          const newCredit = document.createElement('div');
          newCredit.className = 'credit-row';
          newCredit.innerHTML = `
            <div class="credit-role">${projectType}</div>
            <div class="credit-name">${directorName}</div>
          `;
          creditsRoll.appendChild(newCredit);
        }, 1000);
      } else {
        response.json().then(data => {
          if (Object.hasOwn(data, 'errors')) {
            alert('Formspree Submission Error: ' + data.errors.map(error => error.message).join(', '));
          } else {
            alert('Oops! There was a problem submitting your brief.');
          }
          submitBtn.disabled = false;
          submitBtn.innerHTML = originalBtnText;
        });
      }
    })
    .catch(error => {
      console.error('Error submitting form:', error);
      alert('Network error. Formspree could not be reached.');
      submitBtn.disabled = false;
      submitBtn.innerHTML = originalBtnText;
    });
  });
  
});
