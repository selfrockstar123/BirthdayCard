/**
 * Birthday Companion - Premium Interactive Controller
 */

// Slide Transition State Manager
let currentStep = 1;
const activeIntervals = [];

// Elements
const slides = {
  1: document.getElementById('slide-step1'),
  2: document.getElementById('slide-step2'),
  3: document.getElementById('slide-step3'),
  4: document.getElementById('slide-step4'),
  5: document.getElementById('slide-step5'),
  6: document.getElementById('slide-step6'),
  7: document.getElementById('slide-step7'),
  8: document.getElementById('slide-step8'),
  9: document.getElementById('slide-step9')
};

// Video elements maps
const videos = {
  2: document.getElementById('vid-scene1'),
  4: document.getElementById('vid-scene3'),
  6: document.getElementById('vid-scene5'),
  7: document.getElementById('vid-scene6')
};

// Start Setup on window load
window.addEventListener('DOMContentLoaded', () => {
  initStartParticles();
  setupClickInteractions();
  setupVideoEndListeners();
});

// Helper for typewriter typing safely supporting Emojis (Surrogate Pairs)
function typeWriter(elementId, text, speed = 40, callback) {
  const element = document.getElementById(elementId);
  if (!element) return;
  element.innerHTML = "";
  element.classList.add('typing');
  
  // Segment string safely to prevent surrogate pair (multi-byte emoji) corruption
  const chars = Array.from(text);
  let i = 0;
  
  function type() {
    if (i < chars.length) {
      element.innerHTML += chars[i];
      i++;
      setTimeout(type, speed);
    } else {
      element.classList.remove('typing');
      if (callback) {
        callback();
      }
    }
  }
  type();
}

// Slide Navigation controller
function nextStep(currentStepNum) {
  // Clear any slide-specific intervals/timeouts
  clearActiveIntervals();
  
  // Pause any running videos in previous slides
  Object.values(videos).forEach(video => {
    if (video) {
      video.pause();
      video.currentTime = 0;
    }
  });

  // Calculate next step
  const nextStepNum = currentStepNum + 1;
  if (!slides[nextStepNum]) return; // Out of steps

  // Fade out old, Fade in new
  slides[currentStepNum].classList.remove('active');
  slides[nextStepNum].classList.add('active');

  currentStep = nextStepNum;
  
  // Dynamic initialization for the newly selected step
  handleStepActivation(nextStepNum);
}

// Deep triggers for specific steps when they fade into full view
function handleStepActivation(stepNum) {
  console.log(`Activated Step ${stepNum}`);

  // Dynamic Scene Status card update matching design theme
  const statusEl = document.getElementById('current-scene-status');
  if (statusEl) {
    const statusMap = {
      1: "Introduction Stage",
      2: "Scene 1: Prologue",
      3: "Scene 2: The Question",
      4: "Scene 3: Discovery",
      5: "Scene 4: Union",
      6: "Scene 5: Celebration",
      7: "Scene 6: Sweetness",
      8: "Scene 7: The Gift",
      9: "Final Celebration Active"
    };
    statusEl.textContent = statusMap[stepNum] || "Active Stage";
  }

  // Auto-play videos when entering a video step
  if (videos[stepNum]) {
    const videoElement = videos[stepNum];
    videoElement.currentTime = 0;
    
    // In order for browsers to allow sound, a user gesture was already captured on 'START' button.
    const playPromise = videoElement.play();
    if (playPromise !== undefined) {
      playPromise.catch(error => {
        console.warn("Autoplay blocked/hindered or asset missing. Showing skip button fallback.", error);
      });
    }
  }

  // Slide specific scriptings
  switch (stepNum) {
    case 3: // Scene 2 Image (Where is the Birthday Girl?)
      runScene2Intro();
      break;
      
    case 5: // Scene 4 Image (Shall we celebrate?)
      runScene4Intro();
      break;
      
    case 8: // Scene 7 Image (I have something for you)
      runScene7Intro();
      break;
      
    case 9: // Scene 8 Image (FINAL SCREEN - Messages & Canvas Fireworks)
      runFinalCelebration();
      break;
  }
}

// Clear all active tracking intervals
function clearActiveIntervals() {
  while (activeIntervals.length > 0) {
    clearInterval(activeIntervals.pop());
  }
}

// STEP 1 Welcome Particles Setup
function initStartParticles() {
  const container = document.getElementById('start-particles');
  if (!container) return;
  // Slowly create a couple of cute sparkles on startup
  for (let i = 0; i < 8; i++) {
    createSparkle(container);
  }
  setInterval(() => {
    if (currentStep === 1) {
      createSparkle(container);
    }
  }, 1200);
}

// SETUP Video Element Finished Event Listeners
function setupVideoEndListeners() {
  // Scene 1 video ends -> go to Scene 2 png
  if (videos[2]) {
    videos[2].addEventListener('ended', () => {
      nextStep(2);
    });
  }

  // Scene 3 video ends -> go to Scene 4 png
  if (videos[4]) {
    videos[4].addEventListener('ended', () => {
      nextStep(4);
    });
  }

  // Scene 5 video ends -> automatically play Scene 6 video (Step 7)
  if (videos[6]) {
    videos[6].addEventListener('ended', () => {
      nextStep(6);
    });
  }

  // Scene 6 video ends -> go to Scene 7 png
  if (videos[7]) {
    videos[7].addEventListener('ended', () => {
      nextStep(7);
    });
  }
}

// SETUP Interactive Buttons
function setupClickInteractions() {
  // START BUTTON click (Transitions to Step 2 / Video Scene 1)
  const btnStart = document.getElementById('btn-start');
  if (btnStart) {
    btnStart.addEventListener('click', () => {
      nextStep(1);
    });
  }

  // I AM HERE ❤️ click (Transitions to Step 4 / Video Scene 3)
  const btnHere = document.getElementById('btn-here');
  if (btnHere) {
    btnHere.addEventListener('click', () => {
      nextStep(3);
    });
  }

  // CUT THE CAKE 🎂 click (Transitions to Step 6 / Video Scene 5)
  const btnCutCake = document.getElementById('btn-cut-cake');
  if (btnCutCake) {
    btnCutCake.addEventListener('click', () => {
      nextStep(5);
    });
  }

  // READ 💌 click (Transitions to Step 9 / Final image + Fireworks)
  const btnRead = document.getElementById('btn-read');
  if (btnRead) {
    btnRead.addEventListener('click', () => {
      nextStep(8);
    });
  }

  // RESTART BUTTON click (Transitions back to Start screen smoothly)
  const btnRestart = document.getElementById('btn-restart-flow');
  if (btnRestart) {
    btnRestart.addEventListener('click', () => {
      // Clear active elements & intervals
      clearActiveIntervals();
      
      // Pause any running videos
      Object.values(videos).forEach(video => {
        if (video) {
          video.pause();
          video.currentTime = 0;
        }
      });

      // Remove active from any slide
      Object.values(slides).forEach(slide => {
        if (slide) slide.classList.remove('active');
      });

      // Reset any revealed messages or banners
      const msgs = ["msg-1", "msg-2", "msg-3", "msg-4"];
      msgs.forEach(id => {
        const el = document.getElementById(id);
        if (el) el.classList.remove('reveal');
      });
      const finalMsg = document.getElementById('final-birthday-message');
      if (finalMsg) finalMsg.classList.remove('reveal');

      // Go back to slide 1
      slides[1].classList.add('active');
      currentStep = 1;
      
      // Update status tag
      const statusEl = document.getElementById('current-scene-status');
      if (statusEl) statusEl.textContent = "Introduction Stage";
    });
  }
}

/* ==============================================
   SCENE TIMER AND DIALOGUE CONFIGURATIONS
   ============================================== */

// STEP 3: Scene 2 PNG (Dialogue timing)
function runScene2Intro() {
  const dialogueBox = document.getElementById('dialogue-box-step3');
  const btnHere = document.getElementById('btn-here');
  
  btnHere.classList.remove('show-btn');
  
  // 1. Initial typewriter message
  typeWriter("dialogue-text-step3", "Where is the Birthday Girl?", 50, () => {
    
    // 2. Wait 2 seconds, then transition to message 2
    setTimeout(() => {
      if (currentStep !== 3) return; // User might have skipped
      
      // Face dialogues smoothly
      dialogueBox.style.opacity = "0";
      dialogueBox.style.transform = "translateX(-50%) scale(0.95)";
      
      setTimeout(() => {
        if (currentStep !== 3) return;
        dialogueBox.style.opacity = "1";
        dialogueBox.style.transform = "translateX(-50%) scale(1)";
        
        typeWriter("dialogue-text-step3", "I'm waiting for someone special ❤️", 45, () => {
          
          // 3. After another 2 seconds, display the button
          setTimeout(() => {
            if (currentStep !== 3) return;
            btnHere.classList.add('show-btn');
          }, 2000);
          
        });
      }, 500);
      
    }, 2000);
  });
}

// STEP 5: Scene 4 PNG (Cake Dialogue)
function runScene4Intro() {
  const btnCutCake = document.getElementById('btn-cut-cake');
  btnCutCake.classList.remove('show-btn');
  
  typeWriter("dialogue-text-step5", "Shall we celebrate together? 🎂", 50, () => {
    setTimeout(() => {
      if (currentStep !== 5) return;
      btnCutCake.classList.add('show-btn');
    }, 2000);
  });
}

// STEP 8: Scene 7 PNG (I have something for you)
function runScene7Intro() {
  const btnRead = document.getElementById('btn-read');
  btnRead.classList.remove('show-btn');
  
  // Sparkle + Hearts loop for step 8
  const container = document.getElementById('step8-particles');
  if (container) {
    activeIntervals.push(setInterval(() => createFloatingHeart(container), 600));
    activeIntervals.push(setInterval(() => createSparkle(container), 450));
  }

  typeWriter("dialogue-text-step8", "I have something for you ❤️", 50, () => {
    setTimeout(() => {
      if (currentStep !== 8) return;
      btnRead.classList.add('show-btn');
    }, 2000);
  });
}

// STEP 9: Final Celebration slide (Scene 8 with Fireworks and staggered messages)
function runFinalCelebration() {
  const container = document.getElementById('step9-particles');
  if (container) {
    activeIntervals.push(setInterval(() => createFloatingHeart(container), 500));
    activeIntervals.push(setInterval(() => createSparkle(container), 400));
  }

  // Canvas Fireworks Launcher
  startFireworksEngine();

  // Highlight messages sequentially (one-by-one list)
  const messages = ["msg-1", "msg-2", "msg-3", "msg-4"];
  let currentIndex = 0;

  function revealNextMessage() {
    if (currentIndex < messages.length) {
      const msgElement = document.getElementById(messages[currentIndex]);
      if (msgElement) {
        msgElement.classList.add('reveal');
      }
      currentIndex++;
      setTimeout(revealNextMessage, 1800);
    } else {
      // Finally show giant glowing banner
      setTimeout(() => {
        const title = document.getElementById('final-birthday-message');
        if (title) {
          title.classList.add('reveal');
          triggerLargeFireworksShower();
        }
      }, 1000);
    }
  }

  // Trigger first typing/revealing
  setTimeout(revealNextMessage, 500);
}

/* ==============================================
   PARTICLES (HEARTS & SPARKLES) CREATION UTILS
   ============================================== */

function createFloatingHeart(container) {
  if (!container) return;
  const heart = document.createElement('div');
  heart.className = 'floating-heart';
  heart.innerHTML = ['❤️', '💖', '💝', '💕', '💗', '🍓'][Math.floor(Math.random() * 6)];
  
  const size = Math.random() * 16 + 12; // 12px to 28px
  heart.style.fontSize = `${size}px`;
  heart.style.left = `${Math.random() * 100}%`;
  
  // Random horizontal wave drift offsets
  heart.style.setProperty('--drift', `${Math.random() * 80 - 40}px`);
  heart.style.setProperty('--end-scale', `${Math.random() * 0.5 + 0.85}`);
  
  // Animation duration 4s to 7s
  const duration = Math.random() * 3 + 4;
  heart.style.animationDuration = `${duration}s`;
  
  container.appendChild(heart);
  
  setTimeout(() => {
    heart.remove();
  }, duration * 1000);
}

function createSparkle(container) {
  if (!container) return;
  const sparkle = document.createElement('div');
  sparkle.className = 'glowing-sparkle';
  sparkle.innerHTML = ['✨', '⭐', '🌟', '❄️'][Math.floor(Math.random() * 4)];
  
  const size = Math.random() * 12 + 10;
  sparkle.style.fontSize = `${size}px`;
  sparkle.style.left = `${Math.random() * 100}%`;
  sparkle.style.top = `${Math.random() * 100}%`;
  
  sparkle.style.setProperty('--dx', `${Math.random() * 30 - 15}px`);
  sparkle.style.setProperty('--dy', `${Math.random() * 30 - 15}px`);
  sparkle.style.setProperty('--sc', `${Math.random() * 0.4 + 0.9}`);
  
  const duration = Math.random() * 2 + 1.2;
  sparkle.style.animationDuration = `${duration}s`;
  
  container.appendChild(sparkle);
  
  setTimeout(() => {
    sparkle.remove();
  }, duration * 1000);
}


/* ==============================================
   HIGH-PERFORMANCE INTERACTIVE CANVAS FIREWORKS
   ============================================== */

let requestAnimId = null;

function startFireworksEngine() {
  const canvas = document.getElementById('fireworks-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  
  let fireworks = [];
  let particles = [];
  
  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  
  window.addEventListener('resize', resizeCanvas);
  resizeCanvas();

  // Particle explosion representation
  class Particle {
    constructor(x, y, color) {
      this.x = x;
      this.y = y;
      this.color = color;
      this.radius = Math.random() * 2.5 + 1.2;
      const angle = Math.random() * Math.PI * 2;
      const speed = Math.random() * 5.5 + 1.5;
      this.vx = Math.cos(angle) * speed;
      this.vy = Math.sin(angle) * speed;
      this.gravity = 0.055;
      this.friction = 0.985;
      this.opacity = 1;
      this.decay = Math.random() * 0.014 + 0.008;
    }

    update() {
      this.vx *= this.friction;
      this.vy *= this.friction;
      this.vy += this.gravity;
      this.x += this.vx;
      this.y += this.vy;
      this.opacity -= this.decay;
    }

    draw() {
      ctx.save();
      ctx.globalAlpha = this.opacity;
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
      ctx.fillStyle = this.color;
      // Add neon glow
      ctx.shadowBlur = 5;
      ctx.shadowColor = this.color;
      ctx.fill();
      ctx.restore();
    }
  }

  // Rocket Launcher representation
  class Firework {
    constructor(sx, sy, tx, ty) {
      this.x = sx;
      this.y = sy;
      this.tx = tx;
      this.ty = ty;
      // Tracing distances
      this.distanceToTarget = Math.hypot(tx - sx, ty - sy);
      this.distanceTraveled = 0;
      
      const angle = Math.atan2(ty - sy, tx - sx);
      this.speed = 10;
      this.vx = Math.cos(angle) * this.speed;
      this.vy = Math.sin(angle) * this.speed;
      this.trail = [];
      this.trailLength = 4;
      // Randomized modern gradient colors (Vibrant gold, rose, sky, orchid)
      this.color = `hsl(${Math.random() * 360}, 100%, 65%)`;
    }

    update() {
      this.trail.push({ x: this.x, y: this.y });
      if (this.trail.length > this.trailLength) {
        this.trail.shift();
      }

      this.x += this.vx;
      this.y += this.vy;
      
      this.distanceTraveled = Math.hypot(this.x - this.tx, this.y - this.ty);
      
      // If close to target destination, explode
      if (this.distanceTraveled < 15 || this.y <= this.ty) {
        this.explode();
        return false;
      }
      return true;
    }

    explode() {
      const count = Math.floor(Math.random() * 30 + 50);
      for (let i = 0; i < count; i++) {
        particles.push(new Particle(this.tx, this.ty, this.color));
      }
    }

    draw() {
      ctx.save();
      ctx.beginPath();
      if (this.trail.length > 0) {
        ctx.moveTo(this.trail[0].x, this.trail[0].y);
        for (let i = 1; i < this.trail.length; i++) {
          ctx.lineTo(this.trail[i].x, this.trail[i].y);
        }
      } else {
        ctx.moveTo(this.x, this.y);
        ctx.lineTo(this.x - this.vx * 0.5, this.y - this.vy * 0.5);
      }
      ctx.strokeStyle = this.color;
      ctx.lineWidth = 1.8;
      ctx.shadowBlur = 4;
      ctx.shadowColor = this.color;
      ctx.stroke();
      ctx.restore();
    }
  }

  // Animation Loop runs at 60fps
  function loop() {
    if (currentStep !== 9) {
      cancelAnimationFrame(requestAnimId);
      return;
    }
    
    // Request next frame
    requestAnimId = requestAnimationFrame(loop);

    // Create dark trails for neon contrast
    ctx.globalCompositeOperation = 'destination-out';
    ctx.fillStyle = 'rgba(6, 3, 9, 0.22)'; // Matches base bg color
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    ctx.globalCompositeOperation = 'lighter';

    // Update & draw fireworks rockets
    for (let i = fireworks.length - 1; i >= 0; i--) {
      const active = fireworks[i].update();
      if (!active) {
        fireworks.splice(i, 1);
      } else {
        fireworks[i].draw();
      }
    }

    // Update & draw sparks particles
    for (let i = particles.length - 1; i >= 0; i--) {
      particles[i].update();
      if (particles[i].opacity <= 0) {
        particles.splice(i, 1);
      } else {
        particles[i].draw();
      }
    }
  }

  // Launch firework to destination coords
  function launchFirework(tx, ty) {
    const startX = window.innerWidth * (0.15 + Math.random() * 0.7);
    const startY = window.innerHeight + 10;
    fireworks.push(new Firework(startX, startY, tx, ty));
  }

  // Automated scheduler to shoot random rockets
  setInterval(() => {
    if (currentStep === 9) {
      const targetX = window.innerWidth * (0.15 + Math.random() * 0.7);
      const targetY = window.innerHeight * (0.12 + Math.random() * 0.45);
      launchFirework(targetX, targetY);
    }
  }, 900);

  // Expose function globally to trigger massive celebratory shower
  window.triggerLargeFireworksShower = function() {
    for (let i = 0; i < 6; i++) {
      setTimeout(() => {
        const tx = window.innerWidth * (0.2 + Math.random() * 0.6);
        const ty = window.innerHeight * (0.15 + Math.random() * 0.4);
        launchFirework(tx, ty);
      }, i * 350);
    }
  };

  // Click / TAP listener to launch customized rockets! AMAZING interactive touch
  canvas.addEventListener('click', (e) => {
    const touchX = e.clientX;
    const touchY = e.clientY;
    launchFirework(touchX, touchY);
  });

  // Start the render loop!
  loop();
}
