/* ==========================================================
   MUHAMMAD NOOR UL AMIN — HUD DECK SCRIPT LOGIC
   ========================================================== */

document.addEventListener('DOMContentLoaded', () => {
  initPreloader();
  initClock();
  initCustomCursor();
  initNeuralCanvas();
  initTriggerSandbox();
  initTimeline();
  initWorkBoard();
  initRoiCalculator();
  initSystemsMatrix();
  initContactForm();
  initScrollSpy();
  initMobileNav();
});

/* ==========================================================
   1. SYSTEM PRELOADER ENGINE
   ========================================================== */
function initPreloader() {
  const preloader = document.getElementById('preloader');
  const bar = document.getElementById('preloader-bar');
  const percentText = document.getElementById('preloader-percent');
  const logScreen = document.getElementById('preloader-log');
  
  if (!preloader || !bar || !percentText || !logScreen) return;

  const logSequences = [
    { percent: 10, text: "> CONNECTING TO PORTFOLIO SERVER..." },
    { percent: 20, text: "> ESTABLISHING SECURE PROTOCOLS..." },
    { percent: 35, text: "> LOADING ASSET: noor_wattoo_portrait.png" },
    { percent: 50, text: "> LOADING PORTFOLIO DIAGNOSTICS..." },
    { percent: 62, text: "> VERIFYING HIPAA SEGMENTATION..." },
    { percent: 78, text: "> PARSING 100+ GHL ROUTING CONFIGS..." },
    { percent: 90, text: "> INITIALIZING NEURAL PARTICLE WEB ENGINE..." },
    { percent: 100, text: "> BOOT SEQUENCE COMPLETE. CONSOLE UNLOCKED." }
  ];

  let progress = 0;
  let nextLogIndex = 0;

  // Slowly increment progress bar and output terminal lines
  const interval = setInterval(() => {
    progress += Math.floor(Math.random() * 4) + 1;
    if (progress >= 100) {
      progress = 100;
      clearInterval(interval);
      setTimeout(exitPreloader, 600);
    }

    // Update progress elements
    bar.style.width = `${progress}%`;
    percentText.textContent = `${String(progress).padStart(2, '0')}%`;

    // Print logs at specific progress intervals
    if (nextLogIndex < logSequences.length && progress >= logSequences[nextLogIndex].percent) {
      const p = document.createElement('p');
      p.className = `log-line ${nextLogIndex % 2 === 0 ? 'text-cyan' : 'text-amber'}`;
      p.textContent = logSequences[nextLogIndex].text;
      logScreen.appendChild(p);
      logScreen.scrollTop = logScreen.scrollHeight;
      nextLogIndex++;
    }
  }, 45);

  function exitPreloader() {
    // Zoom/fade animation out using GSAP
    gsap.timeline()
      .to('.preloader-terminal', {
        scale: 0.9,
        opacity: 0,
        duration: 0.4,
        ease: 'power3.in'
      })
      .to(preloader, {
        opacity: 0,
        duration: 0.6,
        ease: 'power2.inOut',
        onComplete: () => {
          preloader.style.display = 'none';
          document.body.style.overflow = ''; // Unlock scroll on body
          // Trigger entry transitions for main interface elements
          gsap.from('.hud-left-panel', { x: -50, opacity: 0, duration: 1, ease: 'power3.out' });
          gsap.from('.hud-header', { y: -30, opacity: 0, duration: 0.8, ease: 'power3.out' });
          gsap.from('.active-section', { y: 30, opacity: 0, duration: 1.2, ease: 'power3.out' });
        }
      });
  }
}

/* ==========================================================
   2. HUD SYSTEM CLOCK
   ========================================================== */
function initClock() {
  const clockEl = document.getElementById('hud-clock');
  if (!clockEl) return;

  function updateTime() {
    const now = new Date();
    const hrs = String(now.getHours()).padStart(2, '0');
    const mins = String(now.getMinutes()).padStart(2, '0');
    const secs = String(now.getSeconds()).padStart(2, '0');
    clockEl.textContent = `${hrs}:${mins}:${secs} LCL // UTC${now.getTimezoneOffset() > 0 ? '-' : '+'}${Math.abs(Math.floor(now.getTimezoneOffset() / 60))}`;
  }

  setInterval(updateTime, 1000);
  updateTime();
}

/* ==========================================================
   3. CUSTOM HUD TRAILING CURSOR
   ========================================================== */
function initCustomCursor() {
  const cursor = document.getElementById('custom-cursor');
  const ring = document.querySelector('.cursor-ring');
  const dot = document.querySelector('.cursor-dot');
  
  if (!cursor || !ring || !dot) return;

  let mouseX = window.innerWidth / 2;
  let mouseY = window.innerHeight / 2;
  let ringX = mouseX;
  let ringY = mouseY;

  // Track mouse coordinates
  window.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    
    // Instantly place inner dot
    gsap.set(dot, { left: mouseX, top: mouseY });
  });

  // Smooth trailing logic for outer ring
  gsap.ticker.add(() => {
    const dt = 1.0 - Math.pow(0.85, gsap.ticker.deltaRatio());
    ringX += (mouseX - ringX) * dt;
    ringY += (mouseY - ringY) * dt;
    
    gsap.set(ring, { left: ringX, top: ringY });
  });

  // Track interactive hover elements to scale cursor ring
  document.querySelectorAll('a, button, input, textarea, [role="button"]').forEach(el => {
    el.addEventListener('mouseenter', () => {
      document.body.classList.add('cursor-hover');
    });
    el.addEventListener('mouseleave', () => {
      document.body.classList.remove('cursor-hover');
    });
  });
}

/* ==========================================================
   4. NEURAL PARTICLE PHYSICS CANVAS
   ========================================================== */
function initNeuralCanvas() {
  const canvas = document.getElementById('neural-canvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  let width = canvas.width = window.innerWidth;
  let height = canvas.height = window.innerHeight;

  const particles = [];
  const particleCount = Math.min(65, Math.floor((width * height) / 20000));
  let mouse = { x: null, y: null, radius: 150 };

  // Track mouse coordinates for neural attraction
  window.addEventListener('mousemove', (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
  });

  window.addEventListener('mouseleave', () => {
    mouse.x = null;
    mouse.y = null;
  });

  window.addEventListener('resize', () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  });

  class Particle {
    constructor() {
      this.x = Math.random() * width;
      this.y = Math.random() * height;
      this.vx = (Math.random() - 0.5) * 0.45;
      this.vy = (Math.random() - 0.5) * 0.45;
      this.size = Math.random() * 2 + 1;
      this.color = Math.random() > 0.85 ? '#ffb800' : '#00f3ff';
    }

    update() {
      this.x += this.vx;
      this.y += this.vy;

      // Bounce boundaries
      if (this.x < 0 || this.x > width) this.vx *= -1;
      if (this.y < 0 || this.y > height) this.vy *= -1;

      // Mouse interactive pull
      if (mouse.x !== null) {
        const dx = mouse.x - this.x;
        const dy = mouse.y - this.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < mouse.radius) {
          const force = (mouse.radius - dist) / mouse.radius;
          this.x -= dx * force * 0.02;
          this.y -= dy * force * 0.02;
        }
      }
    }

    draw() {
      ctx.fillStyle = this.color;
      ctx.beginPath();
      // Draw as cyber squared dots
      ctx.fillRect(this.x - this.size/2, this.y - this.size/2, this.size, this.size);
    }
  }

  // Generate particles array
  for (let i = 0; i < particleCount; i++) {
    particles.push(new Particle());
  }

  function animate() {
    ctx.clearRect(0, 0, width, height);

    // Update and draw particles
    particles.forEach(p => {
      p.update();
      p.draw();
    });

    // Draw mesh connection lines
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < 110) {
          const opacity = (110 - dist) / 110 * 0.12;
          ctx.strokeStyle = particles[i].color === '#ffb800' ? `rgba(255, 184, 0, ${opacity})` : `rgba(0, 243, 255, ${opacity})`;
          ctx.lineWidth = 0.5;
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.stroke();
        }
      }
    }

    requestAnimationFrame(animate);
  }

  animate();
}

/* ==========================================================
   5. INTERACTIVE TRIGGER SANDBOX (Playground)
   ========================================================== */
function initTriggerSandbox() {
  const triggerBtns = document.querySelectorAll('.trigger-btn');
  const terminalScreen = document.getElementById('terminal-screen');
  const midNode1 = document.getElementById('node-mid-1');
  const midNode2 = document.getElementById('node-mid-2');
  const midNode3 = document.getElementById('node-mid-3');

  if (!terminalScreen) return;

  const sandboxLogs = {
    'meta-click': [
      { text: "[01] TRIGGER: Facebook click tracked via Meta Conversion API.", type: 'cyan' },
      { text: "[02] DISPATCHER: Fetching FBCLID profile parameter values.", type: 'cyan' },
      { text: "[03] ROUTING: Secure HTTPS POST payload sent to GHL gateway webhook.", type: 'amber' },
      { text: "[04] ACTION: Lead opportunity cards generated. Alerting sales reps.", type: 'green' }
    ],
    'form-submit': [
      { text: "[01] TRIGGER: Client landing page input validation verified.", type: 'cyan' },
      { text: "[02] PARSING: Mapping dynamic parameters to CRM database cells.", type: 'cyan' },
      { text: "[03] SYNCING: Updating GoHighLevel custom tags schema.", type: 'amber' },
      { text: "[04] ACTION: Instigating omnichannel SMS / Email outreach routers.", type: 'green' }
    ],
    'incoming-call': [
      { text: "[01] TRIGGER: Inbound phone trigger via custom Twilio GHL number.", type: 'cyan' },
      { text: "[02] DB_LOOKUP: Searching contacts directory database for caller profile.", type: 'cyan' },
      { text: "[03] IVR_ROUTING: Redirecting phone parameters to designated sales lines.", type: 'amber' },
      { text: "[04] ACTION: Dial sequence logged. Generating call summary analytics.", type: 'green' }
    ],
    'cart-abandon': [
      { text: "[01] TRIGGER: Checkout connection closed without checkout complete.", type: 'cyan' },
      { text: "[02] ANALYSIS: Estimating cart value at $230. Booking recovery tags.", type: 'cyan' },
      { text: "[03] DISPATCHER: Triggering automated webhook recovery sequence.", type: 'amber' },
      { text: "[04] ACTION: Deployed custom recovery WhatsApp flow with discount.", type: 'green' }
    ]
  };

  function runSimulatedFlow(triggerType) {
    // Clean nodes active styling
    midNode1.classList.remove('active-node');
    midNode2.classList.remove('active-node');
    midNode3.classList.remove('active-node');

    // Clean pulse svg timelines
    gsap.killTweensOf('.svg-pulse');
    gsap.set('.svg-pulse', { strokeDashoffset: 220, opacity: 0 });

    // Output logs and animate lines sequentially
    terminalScreen.innerHTML = '';
    const logs = sandboxLogs[triggerType] || [];
    let logIndex = 0;

    // Define sequential path animations
    const timeline = gsap.timeline();

    if (triggerType === 'meta-click') {
      timeline.to('#pulse-path-1', { strokeDashoffset: 0, opacity: 1, duration: 0.8, ease: 'none' })
              .call(() => { midNode1.classList.add('active-node'); printLog(logs[0]); printLog(logs[1]); })
              .to('#pulse-path-4', { strokeDashoffset: 0, opacity: 1, duration: 0.8, ease: 'none', delay: 0.3 })
              .call(() => { printLog(logs[2]); printLog(logs[3]); });
    } else if (triggerType === 'form-submit') {
      timeline.to('#pulse-path-2', { strokeDashoffset: 0, opacity: 1, duration: 0.8, ease: 'none' })
              .call(() => { midNode2.classList.add('active-node'); printLog(logs[0]); printLog(logs[1]); })
              .to('#pulse-path-5', { strokeDashoffset: 0, opacity: 1, duration: 0.8, ease: 'none', delay: 0.3 })
              .call(() => { printLog(logs[2]); printLog(logs[3]); });
    } else if (triggerType === 'incoming-call') {
      timeline.to('#pulse-path-3', { strokeDashoffset: 0, opacity: 1, duration: 0.8, ease: 'none' })
              .call(() => { midNode3.classList.add('active-node'); printLog(logs[0]); printLog(logs[1]); })
              .to('#pulse-path-6', { strokeDashoffset: 0, opacity: 1, duration: 0.8, ease: 'none', delay: 0.3 })
              .call(() => { printLog(logs[2]); printLog(logs[3]); });
    } else if (triggerType === 'cart-abandon') {
      // Multiple paths flow
      timeline.to(['#pulse-path-2', '#pulse-path-3'], { strokeDashoffset: 0, opacity: 1, duration: 0.8, ease: 'none' })
              .call(() => { midNode2.classList.add('active-node'); midNode3.classList.add('active-node'); printLog(logs[0]); printLog(logs[1]); })
              .to(['#pulse-path-5', '#pulse-path-6'], { strokeDashoffset: 0, opacity: 1, duration: 0.8, ease: 'none', delay: 0.3 })
              .call(() => { printLog(logs[2]); printLog(logs[3]); });
    }
  }

  function printLog(logItem) {
    if (!logItem) return;
    const p = document.createElement('p');
    p.className = `text-${logItem.type}`;
    p.textContent = `[${new Date().toLocaleTimeString()}] ${logItem.text}`;
    terminalScreen.appendChild(p);
    terminalScreen.scrollTop = terminalScreen.scrollHeight;
  }

  triggerBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      triggerBtns.forEach(b => b.classList.remove('active-trigger'));
      btn.classList.add('active-trigger');
      
      const trigger = btn.getAttribute('data-trigger');
      runSimulatedFlow(trigger);
    });
  });

  // Run initial default flow simulation
  setTimeout(() => {
    runSimulatedFlow('meta-click');
  }, 1000);
}

/* ==========================================================
   6. MILITARY FLOW-CHART TIMELINE (Experience)
   ========================================================== */
function initTimeline() {
  const milestoneNodes = document.querySelectorAll('.flow-milestone-node');
  const progressLine = document.getElementById('timeline-flow-progress');
  const monitor = document.getElementById('timeline-hud-monitor');
  const asideYear = document.getElementById('timeline-aside-year');
  
  const roleBadge = document.getElementById('monitor-role-badge');
  const coTitle = document.getElementById('monitor-co-title');
  const metaText = document.getElementById('monitor-meta-text');
  const bulletsList = document.getElementById('monitor-bullets-list');
  const toolsRow = document.getElementById('monitor-tools-row');

  if (!milestoneNodes.length || !monitor) return;

  const experienceData = [
    {
      role: "Digital Marketing & Sales Head",
      company: "Digital Sourcers",
      meta: "2022 — 2023 // Lahore, PK",
      bullets: [
        "Ran Facebook + Google Ads end-to-end, optimizing average CPCs.",
        "Owned organic search keyword strategy, indexing, and link acquisitions.",
        "Generated <strong>$2M+ in tracked revenue within 10 months</strong>."
      ],
      tools: ["Meta Ads", "Google Ads", "SEO", "Funnels"]
    },
    {
      role: "Director Marketing & Operations",
      company: "Carbonic IT Solutions",
      meta: "2021 — 2022 // Lahore, PK",
      bullets: [
        "Architected enterprise search engine optimization campaigns, boosting client visibility.",
        "Oversaw high-budget Meta advertising spend pipelines, delivering up to 6.8x ROI.",
        "Automated administrative tasks and CRM routers, scaling operational throughput 200%."
      ],
      tools: ["Meta Business", "Zapier APIs", "Team Ops", "KPIs"]
    },
    {
      role: "Head of Digital Marketing & SEO",
      company: "Axis Solicitors Ltd",
      meta: "2020 — 2021 // London, UK / Remote",
      bullets: [
        "Drove client acquisition for UK-based immigration legal departments.",
        "Organized strict keyword schema indexing, scaling SEO traffic by 320%.",
        "Wired automated lead assignments inside custom database routers."
      ],
      tools: ["Legal Funnels", "Search Console", "Local SEO", "GHL CRM"]
    },
    {
      role: "Digital Marketing Lead",
      company: "Carbonic IT Division",
      meta: "2019 — 2021 // Lahore, PK",
      bullets: [
        "Built over 50 custom CRM pipeline logic arrays inside GoHighLevel.",
        "Synchronized email newsletter autoresponders with backend triggers.",
        "Managed small teams of layout developers and copywriters to launch conversion funnels."
      ],
      tools: ["CRM Flows", "SMS APIs", "B2B LeadGen", "CSS"]
    },
    {
      role: "Senior Paid Search Specialist",
      company: "Global Shopaholics LLC",
      meta: "2018 — 2019 // Delaware, US / Remote",
      bullets: [
        "Managed Google Shopping product feeds, negative keywords, and bidding models.",
        "Delivered <strong>$1.2M+ in Google Shopping network revenues</strong>.",
        "Analyzed conversion paths, lowering user acquisition costs by 26%."
      ],
      tools: ["Google Merchant", "Shopping Ads", "Feed Audit", "Analytics"]
    },
    {
      role: "Digital Marketer",
      company: "Chal Foundation & Consulting",
      meta: "2016 — 2018 // Lahore, PK",
      bullets: [
        "Configured early email list databases and automated delivery timers.",
        "Supervised organic social publication channels and local community engagements.",
        "Drafted direct response sales scripts for high-converting newsletter flows."
      ],
      tools: ["Social Media", "Email Copy", "CRM Admin", "Funnel Design"]
    }
  ];

  function selectMilestone(index, year) {
    // Remove active markers
    milestoneNodes.forEach(node => node.classList.remove('active-milestone'));
    
    // Set active node
    const activeNode = milestoneNodes[index];
    activeNode.classList.add('active-milestone');

    // Update watermark year
    asideYear.textContent = year;

    // Update flow line height based on index
    const totalNodes = milestoneNodes.length;
    const progressPercent = (index / (totalNodes - 1)) * 100;
    progressLine.style.height = `${progressPercent}%`;

    // Retrieve milestone data
    const data = experienceData[index];
    if (!data) return;

    // Fade out monitor, update text, fade back in
    gsap.timeline()
      .to(monitor, { opacity: 0, x: 20, duration: 0.2, ease: 'power2.in' })
      .call(() => {
        // Update text labels
        monitor.querySelector('.monitor-header').textContent = `MONITOR_INDEX_0${index + 1} // ACTIVE`;
        roleBadge.textContent = data.role;
        coTitle.textContent = data.company;
        metaText.textContent = data.meta;

        // Render bullets list
        bulletsList.innerHTML = '';
        data.bullets.forEach(bullet => {
          const li = document.createElement('li');
          li.innerHTML = bullet;
          bulletsList.appendChild(li);
        });

        // Render tech pills
        toolsRow.innerHTML = '';
        data.tools.forEach(tool => {
          const span = document.createElement('span');
          span.className = 'tech-pill font-mono';
          span.textContent = tool;
          toolsRow.appendChild(span);
        });
      })
      .to(monitor, { opacity: 1, x: 0, duration: 0.3, ease: 'power2.out' });
  }

  milestoneNodes.forEach(node => {
    node.addEventListener('click', () => {
      const idx = parseInt(node.getAttribute('data-index'));
      const year = node.getAttribute('data-year');
      selectMilestone(idx, year);
    });
  });
}

/* ==========================================================
   7. PORTFOLIO DECK SELECTOR (Works)
   ========================================================= */
function initWorkBoard() {
  const selectBtns = document.querySelectorAll('.work-select-btn');
  const boardImage = document.getElementById('board-image');
  const boardCategory = document.getElementById('board-category');
  const boardHighlight = document.getElementById('board-highlight');
  const boardTitle = document.getElementById('board-title');
  const boardDesc = document.getElementById('board-desc');
  const boardCard = document.getElementById('work-hud-board');

  if (!selectBtns.length || !boardCard) return;

  const projectsData = [
    {
      category: "GHL CRM BUILD",
      highlight: "$739K Opportunity Value",
      title: "Full Pipeline Command Center",
      desc: "Comprehensive GoHighLevel CRM setup showcasing 2,628 active pipeline leads and a total opportunity value of $739.24K. Wired all form submissions, trigger nodes, and SMS notifications.",
      img: "assets/ghl-dashboard.png"
    },
    {
      category: "AI CHAT RESEPONDER",
      highlight: "88% Automation Rate",
      title: "Cognitive Chatbot Integration",
      desc: "Custom-trained AI chatbot parameter console that handles client responses. Tracks qualification questions, lead scoring tags, and appointments booking completely inside GoHighLevel.",
      img: "assets/ai-chatbot.png"
    },
    {
      category: "OMNICHANNEL ROUTER",
      highlight: "<2s Response Time",
      title: "Omnichannel Message Router",
      desc: "Active visual representation of a complex messaging workflow router. Handles email, text, WhatsApp, and voicemail drops based on customer behavior triggers in real-time.",
      img: "assets/process-workflow.png"
    },
    {
      category: "PAID MEDIA PPC",
      highlight: "1446% ROI Generated",
      title: "Google PPC Spends Console",
      desc: "Deep analytics view tracking Google Ads paid search channels. Displays conversion rates, keyword optimization metrics, and cost per click performance for active lead-gen funnels.",
      img: "assets/google-ads.png"
    },
    {
      category: "LANDING PAGE DECK",
      highlight: "26% Conversion Rate",
      title: "High-Converting Funnel Layouts",
      desc: "Sleek and responsive custom funnel landing page layouts built to pre-qualify and guide users toward conversion. Fully optimized for mobile load speed (LCP) and visual hierarchy.",
      img: "assets/funnel-design.png"
    }
  ];

  function swapProject(index) {
    selectBtns.forEach(btn => btn.classList.remove('active-work-btn'));
    const activeBtn = selectBtns[index];
    activeBtn.classList.add('active-work-btn');

    const data = projectsData[index];
    if (!data) return;

    // GSAP swap animation
    gsap.timeline()
      .to(boardCard, { opacity: 0, scale: 0.98, duration: 0.2, ease: 'power2.in' })
      .call(() => {
        boardImage.src = data.img;
        boardImage.alt = data.title;
        boardCategory.textContent = data.category;
        boardHighlight.textContent = data.highlight;
        boardTitle.textContent = data.title;
        boardDesc.textContent = data.desc;
      })
      .to(boardCard, { opacity: 1, scale: 1, duration: 0.35, ease: 'power2.out' });
  }

  selectBtns.forEach((btn, idx) => {
    btn.addEventListener('click', () => {
      swapProject(idx);
    });
  });
}

/* ==========================================================
   8. CAMPAIGN ROI CALCULATOR MODULATOR
   ========================================================== */
function initRoiCalculator() {
  const spendSlider = document.getElementById('spend-slider');
  const cpcSlider = document.getElementById('cpc-slider');
  const convSlider = document.getElementById('conv-slider');

  const spendVal = document.getElementById('spend-val');
  const cpcVal = document.getElementById('cpc-val');
  const convVal = document.getElementById('conv-val');

  const impressionsTxt = document.getElementById('impressions-text');
  const clicksTxt = document.getElementById('clicks-text');
  const leadsTxt = document.getElementById('leads-text');

  const roiCpl = document.getElementById('roi-cpl');
  const roiLeads = document.getElementById('roi-leads');

  if (!spendSlider || !cpcSlider || !convSlider) return;

  function recalculate() {
    const spend = parseFloat(spendSlider.value);
    const cpc = parseFloat(cpcSlider.value);
    const convRate = parseFloat(convSlider.value);

    // Math conversions formulas
    const clicks = Math.round(spend / cpc);
    const leads = Math.round(clicks * (convRate / 100));
    const cpl = leads > 0 ? (spend / leads).toFixed(2) : 0;
    const impressions = Math.round(clicks * 75); // Assume average CTR of 1.33%

    // Update slider readouts
    spendVal.textContent = `$${spend.toLocaleString()}`;
    cpcVal.textContent = `$${cpc.toFixed(2)}`;
    convVal.textContent = `${convRate.toFixed(1)}%`;

    // Update funnel counts
    clicksTxt.textContent = clicks.toLocaleString();
    leadsTxt.textContent = leads.toLocaleString();
    impressionsTxt.textContent = formatImpressions(impressions);

    // Update bottom stats
    roiCpl.textContent = `$${cpl}`;
    roiLeads.textContent = leads.toLocaleString();

    // Scale funnel segments dynamically based on conversion success rate
    const scaleFactor = 0.5 + (convRate / 15) * 0.5;
    gsap.to('.roi-svg-funnel polygon:nth-child(3)', {
      scale: scaleFactor,
      transformOrigin: '50% 50%',
      duration: 0.25
    });
  }

  function formatImpressions(num) {
    if (num >= 1000000) return `${(num / 1000000).toFixed(1)}M`;
    if (num >= 1000) return `${(num / 1000).toFixed(0)}K`;
    return num.toString();
  }

  [spendSlider, cpcSlider, convSlider].forEach(slider => {
    slider.addEventListener('input', recalculate);
  });

  // Calculate default values initially
  recalculate();
}

/* ==========================================================
   9. SYSTEMS MATRIX GLOW HOVER TRACKER
   ========================================================== */
function initSystemsMatrix() {
  const cards = document.querySelectorAll('.matrix-card');
  
  cards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      
      card.style.setProperty('--mouse-x', `${x}px`);
      card.style.setProperty('--mouse-y', `${y}px`);
    });
  });
}

/* ==========================================================
   10. CONTACT FORM TRANMISSION SEQUENCE
   ========================================================== */
function initContactForm() {
  const form = document.getElementById('contact-form');
  const successCard = document.getElementById('contact-success-card');
  const resetBtn = document.getElementById('success-reset-btn');

  if (!form || !successCard) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    // Collect variables
    const name = document.getElementById('contact-name').value;
    const email = document.getElementById('contact-email').value;

    // Simulate cyber socket handshake transmission
    gsap.timeline()
      .to(form, { opacity: 0.3, pointerEvents: 'none', duration: 0.2 })
      .call(() => {
        // Log transmission statuses
        console.log(`Sending message from ${name} (${email})`);
      })
      .delay(1)
      .call(() => {
        gsap.to(form, { display: 'none', duration: 0.2 });
        successCard.style.display = 'flex';
        gsap.from(successCard, { opacity: 0, scale: 0.95, duration: 0.4, ease: 'power3.out' });
      });
  });

  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      form.reset();
      successCard.style.display = 'none';
      form.style.display = 'flex';
      gsap.to(form, { opacity: 1, pointerEvents: 'all', duration: 0.3 });
    });
  }
}

/* ==========================================================
   11. HUD SCROLL SPY & INTERSECTION OBSERVER
   ========================================================== */
function initScrollSpy() {
  const workspace = document.querySelector('.hud-workspace');
  const sections = document.querySelectorAll('.hud-section');
  const navLinks = document.querySelectorAll('.hud-nav-link');
  const sidebarIndicator = document.querySelector('.status-text');

  if (!workspace || !sections.length) return;

  // Options for intersection detector
  const options = {
    root: workspace,
    rootMargin: '0px',
    threshold: 0.4
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        // Set active class on active scrolling section
        sections.forEach(s => s.classList.remove('active-section'));
        entry.target.classList.add('active-section');

        const sectionId = entry.target.getAttribute('id');
        
        // Highlight active nav tag
        navLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${sectionId}`) {
            link.classList.add('active');
          }
        });

        // Update status readout in header
        if (sidebarIndicator) {
          sidebarIndicator.textContent = `STATUS: SYSTEM_NAV // VIEWING_${sectionId.toUpperCase()}`;
        }
      }
    });
  }, options);

  sections.forEach(section => observer.observe(section));

  // Connect nav drawer click links
  navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const targetId = link.getAttribute('href').substring(1);
      const targetSection = document.getElementById(targetId);
      
      if (targetSection) {
        // Scroll workspace to starting offset of section
        workspace.scrollTo({
          top: targetSection.offsetTop - workspace.offsetTop,
          behavior: 'smooth'
        });

        // Close mobile nav menu drawer if open
        const nav = document.getElementById('hud-nav');
        if (nav) nav.classList.remove('open');
      }
    });
  });
}

/* ==========================================================
   12. MOBILE NAVIGATION DRAWER
   ========================================================== */
function initMobileNav() {
  const menuBtn = document.getElementById('hud-menu-btn');
  const nav = document.getElementById('hud-nav');

  if (!menuBtn || !nav) return;

  menuBtn.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('open');
    menuBtn.setAttribute('aria-expanded', isOpen);
  });
}
