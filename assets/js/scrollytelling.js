// Scrollytelling JavaScript for Microarchitecture Page

class MicroarchitectureScrollyTelling {
  constructor() {
    this.currentSection = 0;
    this.sections = [];
    this.visualContainer = document.getElementById('main-visual');
    this.zoomContainer = document.getElementById('zoom-container');
    this.isInitialized = false;
    this.isFullyLoaded = false;
    this.activeAnimations = new Map(); // Track active animations
    this.sectionStates = new Map(); // Track section states
    this.isTransitioning = false; // Prevent overlapping transitions
    this.lastDirection = 'forward'; // Track scroll direction
    this.lastTransition = null; // Track last transition for smooth panning
    this.loadingStages = [];
    this.currentLoadingStage = 0;
    this.animationQueue = []; // Serial animation queue
    this.processingQueue = false; // Queue processing flag
    
    this.init();
  }

  init() {
    // Wait for DOM to be fully loaded
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', () => this.setup());
    } else {
      this.setup();
    }
  }

  async setup() {
    try {
      // Show loading screen
      this.showLoadingScreen();
      
      // Serial initialization stages
      await this.initializeStage1(); // GSAP and DOM setup
      await this.initializeStage2(); // SVG loading
      await this.initializeStage3(); // Layout stabilization
      await this.initializeStage4(); // Scroll triggers (disabled initially)
      await this.initializeStage5(); // Final setup and enable interactions
      
      // Hide loading screen and enable page
      await this.hideLoadingScreen();
      
      this.isInitialized = true;
      this.isFullyLoaded = true;
      console.log('Microarchitecture ScrollyTelling fully initialized');
      console.log(`isFullyLoaded: ${this.isFullyLoaded}, sections found: ${this.sections.length}`);
      
      // Debug scroll area setup
      console.log('Document height:', document.body.scrollHeight);
      console.log('Viewport height:', window.innerHeight);
      console.log('Scroll content:', document.querySelector('.scroll-content'));
      
      // Force ScrollTrigger refresh after everything is loaded
      setTimeout(() => {
        console.log('Final ScrollTrigger refresh...');
        ScrollTrigger.refresh();
        console.log('All triggers after final refresh:', ScrollTrigger.getAll());
      }, 1000);
      
      // Manually activate first section to test
      if (this.sections.length > 0) {
        console.log('Manually activating first section for testing');
        this.activateSection(0);
      }
      
    } catch (error) {
      console.error('Failed to initialize ScrollyTelling:', error);
      this.showErrorScreen();
    }
  }

  showLoadingScreen() {
    const loadingHTML = `
      <div id="scrolly-loading" style="
        position: fixed;
        top: 0;
        left: 0;
        width: 100vw;
        height: 100vh;
        background: linear-gradient(135deg, #0a0a0a 0%, #1a1a2e 50%, #16213e 100%);
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        z-index: 9999;
        color: #00d4ff;
        font-family: monospace;
      ">
        <div style="font-size: 1.5rem; margin-bottom: 2rem;">Loading Microarchitecture Experience</div>
        <div id="loading-progress" style="
          width: 300px;
          height: 4px;
          background: rgba(0, 212, 255, 0.2);
          border-radius: 2px;
          overflow: hidden;
        ">
          <div id="loading-bar" style="
            width: 0%;
            height: 100%;
            background: #00d4ff;
            transition: width 0.3s ease;
          "></div>
        </div>
        <div id="loading-stage" style="font-size: 0.9rem; margin-top: 1rem; opacity: 0.7;">
          Initializing...
        </div>
      </div>
    `;
    document.body.insertAdjacentHTML('beforeend', loadingHTML);
  }

  updateLoadingProgress(stage, progress, message) {
    const progressBar = document.getElementById('loading-bar');
    const stageText = document.getElementById('loading-stage');
    
    if (progressBar) {
      const totalProgress = ((stage - 1) * 20) + (progress * 20);
      progressBar.style.width = `${Math.min(totalProgress, 100)}%`;
    }
    
    if (stageText) {
      stageText.textContent = message;
    }
  }

  async initializeStage1() {
    this.updateLoadingProgress(1, 0, 'Setting up GSAP...');
    
    // IMMEDIATELY lock motherboard position before any GSAP operations
    await this.ensureMotherboardLock();
    
    // Add window resize handler to recalculate exact position
    window.addEventListener('resize', async () => {
      console.log('Window resized, reapplying motherboard lock');
      await this.ensureMotherboardLock();
    });
    
    // Debug: Add manual scroll listener
    window.addEventListener('scroll', () => {
      console.log(`Manual scroll detected: ${window.scrollY}px`);
    });
    
    // Register GSAP ScrollTrigger plugin
    gsap.registerPlugin(ScrollTrigger);
    
    // Initialize sections
    this.sections = document.querySelectorAll('.story-section');
    console.log(`Found ${this.sections.length} story sections:`, this.sections);
    
    // Disable all scroll triggers initially
    ScrollTrigger.disable();
    
    this.updateLoadingProgress(1, 1, 'GSAP setup complete with absolute positioning');
    await this.delay(200);
  }

  async initializeStage2() {
    this.updateLoadingProgress(2, 0, 'Loading SVG graphics...');
    
    // Create SVG graphics with progress tracking
    await this.createSVGGraphics();
    
    this.updateLoadingProgress(2, 1, 'SVG graphics loaded');
    await this.delay(300);
  }

  async initializeStage3() {
    this.updateLoadingProgress(3, 0, 'Applying absolute positioning...');
    
    // Use our new absolute positioning instead of old stabilization
    await this.ensureMotherboardLock();
    await this.delay(300); // Give it time to apply
    
    this.updateLoadingProgress(3, 1, 'Absolute positioning applied');
    await this.delay(200);
  }

  async initializeStage4() {
    this.updateLoadingProgress(4, 0, 'Setting up scroll triggers...');
    
    // Setup scroll triggers but keep them disabled
    this.setupScrollTriggers();
    
    // Setup interactive zooming capabilities
    this.setupInteractiveZooming();
    
    // Setup resize handler
    window.addEventListener('resize', () => this.handleResize());
    
    this.updateLoadingProgress(4, 1, 'Scroll triggers ready');
    await this.delay(200);
  }

  async initializeStage5() {
    this.updateLoadingProgress(5, 0, 'Adding scroll handlers...');
    
    // Add global scroll throttling
    this.setupScrollThrottling();
    
    this.updateLoadingProgress(5, 0.3, 'Enabling scroll triggers...');
    
    // Enable scroll triggers
    ScrollTrigger.enable();
    console.log('ScrollTrigger enabled');
    
    // Add a simple test trigger that fires early
    ScrollTrigger.create({
      trigger: ".scroll-content",
      start: "top 90%",
      end: "top 10%",
      markers: true,
      id: "test-trigger",
      onEnter: () => console.log("Test trigger: ENTERED scroll content area"),
      onLeave: () => console.log("Test trigger: LEFT scroll content area"),
      onUpdate: (self) => {
        if (Math.floor(self.progress * 10) % 2 === 0) { // Reduce logging
          console.log(`Test trigger progress: ${self.progress}`);
        }
      }
    });
    
    this.updateLoadingProgress(5, 0.6, 'Refreshing triggers...');
    
    // Refresh scroll triggers to ensure proper positioning
    ScrollTrigger.refresh();
    console.log('ScrollTrigger refreshed');
    
    // Log all active triggers
    console.log('All ScrollTriggers:', ScrollTrigger.getAll());
    
    // Backup approach: Create triggers based on scroll percentages
    this.createScrollBasedTriggers();
    
    this.updateLoadingProgress(5, 0.8, 'Final verification...');
    
    // Final stability check
    await this.performFinalStabilityCheck();
    
    this.updateLoadingProgress(5, 1, 'Ready!');
    await this.delay(300);
  }

  async performFinalStabilityCheck() {
    const motherboard = document.getElementById('motherboard-svg');
    if (!motherboard) {
      throw new Error('Motherboard lost during initialization');
    }

    // Take a snapshot of current position
    const initialRect = motherboard.getBoundingClientRect();
    
    // Wait a bit and check if position changed
    await this.delay(200);
    
    const finalRect = motherboard.getBoundingClientRect();
    
    // Check if position is stable (within 1px tolerance)
    const positionStable = (
      Math.abs(initialRect.x - finalRect.x) < 1 &&
      Math.abs(initialRect.y - finalRect.y) < 1 &&
      Math.abs(initialRect.width - finalRect.width) < 1 &&
      Math.abs(initialRect.height - finalRect.height) < 1
    );

    if (!positionStable) {
      console.warn('Motherboard position not stable, applying emergency lock');
      // Emergency position lock
      motherboard.style.cssText += `
        position: static !important;
        transform: none !important;
        margin: auto !important;
      `;
      await this.delay(100);
    } else {
      console.log('Motherboard position verified stable');
    }
  }

  async stabilizeLayout() {
    // OLD STABILIZATION DISABLED - Using ensureMotherboardLock() instead
    console.log('Old stabilizeLayout disabled, using absolute positioning instead');
    return;
    
    this.updateLoadingProgress(3, 0.4, 'Locking motherboard position...');
    
    // Apply multiple rounds of position locking with verification
    for (let round = 0; round < 5; round++) {
      // Force multiple reflows to ensure stable positioning
      motherboard.offsetHeight;
      motherboard.offsetWidth;
      
      // Aggressive position locking
      motherboard.style.cssText = `
        position: static !important;
        top: auto !important;
        left: auto !important;
        right: auto !important;
        bottom: auto !important;
        transform: none !important;
        margin: auto !important;
        display: block !important;
      `;
      
      // Set attributes to prevent any changes
      motherboard.setAttribute('data-position-locked', 'true');
      motherboard.setAttribute('data-no-reset', 'true');
      
      await this.delay(100);
      
      // Verify position hasn't changed
      if (round > 0) {
        const computedStyle = window.getComputedStyle(motherboard);
        console.log(`Round ${round} - Position: ${computedStyle.position}, Transform: ${computedStyle.transform}`);
      }
    }
    
    this.updateLoadingProgress(3, 0.6, 'Stabilizing container...');
    
    // Force container layout completion with multiple rounds
    if (this.zoomContainer) {
      for (let i = 0; i < 3; i++) {
        this.zoomContainer.offsetHeight;
        this.zoomContainer.offsetWidth;
        await this.delay(50);
      }
    }
    
    this.updateLoadingProgress(3, 0.8, 'Verifying stability...');
    
    // Final verification that motherboard is properly positioned
    const finalComputedStyle = window.getComputedStyle(motherboard);
    const containerRect = this.zoomContainer.getBoundingClientRect();
    const motherboardRect = motherboard.getBoundingClientRect();
    
    console.log('Final positioning verification:');
    console.log('Container:', containerRect);
    console.log('Motherboard:', motherboardRect);
    console.log('Computed style:', {
      position: finalComputedStyle.position,
      transform: finalComputedStyle.transform,
      margin: finalComputedStyle.margin
    });
    
    this.updateLoadingProgress(3, 1, 'Layout verified and stable');
    await this.delay(200);
  }

  // Helper to wait for an element to exist
  waitForElement(selector, timeout = 5000) {
    return new Promise((resolve) => {
      const element = document.querySelector(selector);
      if (element) {
        resolve(element);
        return;
      }

      const observer = new MutationObserver((mutations, obs) => {
        const element = document.querySelector(selector);
        if (element) {
          obs.disconnect();
          resolve(element);
        }
      });

      observer.observe(document, {
        childList: true,
        subtree: true
      });

      setTimeout(() => {
        observer.disconnect();
        resolve(null);
      }, timeout);
    });
  }

  async hideLoadingScreen() {
    const loadingScreen = document.getElementById('scrolly-loading');
    if (loadingScreen) {
      // Final position safety check before removing loading screen
      await this.ensureMotherboardLock();
      
      loadingScreen.style.opacity = '0';
      loadingScreen.style.transition = 'opacity 0.5s ease-out';
      setTimeout(() => {
        loadingScreen.remove();
        
        // Additional safety check after loading screen is completely gone
        setTimeout(async () => {
          await this.ensureMotherboardLock();
          console.log('Final position safety check completed after loading screen removal');
        }, 100);
      }, 500);
    }
  }

  showErrorScreen() {
    const loadingScreen = document.getElementById('scrolly-loading');
    if (loadingScreen) {
      loadingScreen.innerHTML = `
        <div style="text-align: center;">
          <div style="font-size: 1.5rem; color: #ff6b6b; margin-bottom: 1rem;">Loading Failed</div>
          <div style="font-size: 1rem; opacity: 0.8;">Please refresh the page to try again</div>
        </div>
      `;
    }
  }

  delay(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  // Serial animation queue to prevent race conditions
  queueAnimation(animationFunction) {
    return new Promise((resolve) => {
      this.animationQueue.push({ fn: animationFunction, resolve });
      this.processAnimationQueue();
    });
  }

  async processAnimationQueue() {
    if (this.processingQueue || this.animationQueue.length === 0) {
      return;
    }

    this.processingQueue = true;

    while (this.animationQueue.length > 0) {
      const { fn, resolve } = this.animationQueue.shift();
      try {
        await fn();
        resolve();
      } catch (error) {
        console.error('Animation queue error:', error);
        resolve(); // Continue processing even if one fails
      }
      
      // Small delay between animations to prevent overlap
      await this.delay(50);
    }

    this.processingQueue = false;
  }

  setupScrollThrottling() {
    let scrollTimeout;
    let isScrolling = false;
    let lastScrollTop = 0;

    window.addEventListener('scroll', () => {
      const currentScrollTop = window.pageYOffset || document.documentElement.scrollTop;
      
      // Detect scroll to top
      if (currentScrollTop === 0 && lastScrollTop > 100) {
        this.resetToTop();
      }
      
      lastScrollTop = currentScrollTop;

      if (!isScrolling) {
        // Start of scroll
        isScrolling = true;
        document.body.classList.add('scrolling');
      }

      // Clear existing timeout
      clearTimeout(scrollTimeout);

      // Set new timeout for end of scroll
      scrollTimeout = setTimeout(() => {
        isScrolling = false;
        document.body.classList.remove('scrolling');
        
        // Refresh ScrollTrigger after scroll ends
        if (ScrollTrigger) {
          ScrollTrigger.refresh();
        }
      }, 150);
    }, { passive: true });
  }

  resetToTop() {
    try {
      console.log('Resetting to top');
      
      // Kill all animations
      this.killAllAnimations();
      
      // Reset all section states
      this.sectionStates.clear();
      this.currentSection = 0;
      this.isTransitioning = false;
      
      // Reset all graphics to initial state
      const allGraphics = this.zoomContainer.querySelectorAll('.svg-graphic');
      allGraphics.forEach(graphic => {
        // Don't reset the motherboard on initial load to preserve CSS positioning
        if (graphic.id !== 'motherboard-svg') {
          this.resetGraphicState(graphic);
          gsap.set(graphic, { opacity: 0 });
        } else {
          // Just ensure motherboard is visible, don't reset positioning
          gsap.set(graphic, { opacity: 1 });
        }
      });
      
      // Clear any stuck filters or transforms on specific elements
      gsap.set(".svg-graphic", { clearProps: "filter" });
      // Don't clear transforms as they're needed for positioning
      
    } catch (error) {
      console.error('Error resetting to top:', error);
    }
  }

  async createSVGGraphics() {
    // Clear existing content
    this.zoomContainer.innerHTML = '<div class="loading">Loading graphics...</div>';
    
    // SVG files to load
    const svgFiles = [
      { file: '/assets/images/motherboard.svg', id: 'motherboard-svg' },
      { file: '/assets/images/cpu-die.svg', id: 'cpu-svg' },
      { file: '/assets/images/core-execution-animated.svg', id: 'execution-animated-svg' },
      { file: '/assets/images/pipeline-execution-flow.svg', id: 'pipeline-flow-svg' },
      { file: '/assets/images/cache-flow-animated.svg', id: 'cache-flow-animated-svg' },
      { file: '/assets/images/code-execution-flow.svg', id: 'code-flow-svg' },
      { file: '/assets/images/memory-hierarchy.svg', id: 'memory-svg' }
    ];
    
    try {
      // Load all SVG files
      const svgPromises = svgFiles.map(({ file, id }) => this.loadSVG(file, id));
      await Promise.all(svgPromises);
      
      // Remove loading indicator
      const loading = this.zoomContainer.querySelector('.loading');
      if (loading) loading.remove();
      
      console.log('All SVG graphics loaded successfully');
      
      // Set initial graphics state - hide all except motherboard
      this.initializeGraphicsState();
    } catch (error) {
      console.error('Error loading SVG graphics:', error);
      this.zoomContainer.innerHTML = '<div class="loading">Error loading graphics</div>';
    }
  }

  async loadSVG(svgPath, targetId) {
    try {
      const response = await fetch(svgPath);
      if (!response.ok) {
        throw new Error(`Failed to load ${svgPath}: ${response.status}`);
      }
      
      const svgText = await response.text();
      const parser = new DOMParser();
      const svgDoc = parser.parseFromString(svgText, 'image/svg+xml');
      const svgElement = svgDoc.documentElement;
      
      // Ensure the SVG has the correct ID and classes
      if (targetId) {
        svgElement.setAttribute('id', targetId);
        
        // Add appropriate CSS classes based on the SVG ID
        svgElement.classList.add('svg-graphic');
        
        // Add specific graphic class based on ID
        if (targetId === 'motherboard-svg') {
          svgElement.classList.add('motherboard-graphic');
        } else if (targetId === 'cpu-svg') {
          svgElement.classList.add('cpu-graphic');
        } else if (targetId.includes('execution') || targetId.includes('pipeline') || targetId.includes('cache') || targetId.includes('code-flow') || targetId.includes('memory')) {
          svgElement.classList.add('core-graphic');
        }
      }
      
      // Add to container
      this.zoomContainer.appendChild(svgElement);
      
      // Force stable positioning after load - especially for motherboard
      if (targetId === 'motherboard-svg') {
        // Aggressive positioning lock for motherboard
        const lockPosition = () => {
          svgElement.style.position = 'static';
          svgElement.style.top = 'auto';
          svgElement.style.left = 'auto';
          svgElement.style.right = 'auto';
          svgElement.style.bottom = 'auto';
          svgElement.style.transform = 'none';
          svgElement.style.margin = 'auto';
        };
        
        // Apply immediately and periodically to override any interference
        lockPosition();
        setTimeout(lockPosition, 10);
        setTimeout(lockPosition, 50);
        setTimeout(lockPosition, 100);
        setTimeout(lockPosition, 200);
        
        // Also prevent GSAP from interfering
        svgElement.setAttribute('data-no-reset', 'true');
      }
      
      return svgElement;
    } catch (error) {
      console.error(`Error loading SVG ${svgPath}:`, error);
      throw error;
    }
  }



  setupScrollTriggers() {
    console.log(`Setting up scroll triggers for ${this.sections.length} sections`);
    
    // Setup scroll triggers for each section
    this.sections.forEach((section, index) => {
      const rect = section.getBoundingClientRect();
      const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
      
      console.log(`Section ${index}:`, {
        element: section,
        rect: rect,
        absoluteTop: rect.top + scrollTop,
        height: rect.height,
        dataSection: section.getAttribute('data-section')
      });
      
      const trigger = ScrollTrigger.create({
        trigger: section,
        start: "top 80%",
        end: "bottom 20%",
        markers: true, // Add markers for debugging
        id: `section-${index}`,
        onEnter: () => {
          console.log(`ScrollTrigger: Entered section ${index} (data-section: ${section.getAttribute('data-section')})`);
          if (this.isFullyLoaded) {
            this.activateSection(index);
          } else {
            console.log('Not fully loaded yet, skipping activation');
          }
        },
        onEnterBack: () => {
          console.log(`ScrollTrigger: Entered back section ${index}`);
          if (this.isFullyLoaded) {
            this.activateSection(index);
          } else {
            console.log('Not fully loaded yet, skipping activation');
          }
        },
        onLeave: () => {
          console.log(`ScrollTrigger: Left section ${index}`);
          if (this.isFullyLoaded) {
            this.deactivateSection(index);
          }
        },
        onLeaveBack: () => {
          console.log(`ScrollTrigger: Left back section ${index}`);
          if (this.isFullyLoaded) {
            this.deactivateSection(index);
          }
        }
      });
      
      console.log(`Created ScrollTrigger for section ${index}:`, trigger);
    });

    // Handle visual transitions
    this.setupVisualTransitions();
  }

  setupVisualTransitions() {
    const transitions = [
      // Introduction: Motherboard overview
      { 
        section: 0, 
        graphic: 'motherboard-svg', 
        scale: 1, 
        opacity: 1,
        animation: 'fadeIn',
        layers: []
      },
      
      // Zoom into CPU package
      { 
        section: 1, 
        graphic: 'motherboard-svg', 
        scale: 1.8, 
        opacity: 1,
        animation: 'zoomToPackage',
        layers: [],
        viewBox: '150 100 500 400'
      },
      
      // CPU die detail
      { 
        section: 2, 
        graphic: 'cpu-svg', 
        scale: 1, 
        opacity: 1,
        animation: 'transitionToDie',
        layers: []
      },
      
      // Zoom into P-Core
      { 
        section: 3, 
        graphic: 'cpu-svg', 
        scale: 2.2, 
        opacity: 1,
        animation: 'zoomToCore',
        layers: [],
        viewBox: '60 60 280 280'
      },
      
      // Core architecture with execution animation
      { 
        section: 4, 
        graphic: 'execution-animated-svg', 
        scale: 1, 
        opacity: 1,
        animation: 'revealCoreArchitecture',
        layers: ['base-core'],
        executeAnimation: true
      },
      
      // Frontend pipeline overview
      { 
        section: 5, 
        graphic: 'execution-animated-svg', 
        scale: 1.5, 
        opacity: 1,
        animation: 'showFrontendOverview',
        layers: ['frontend-detail'],
        viewBox: '50 60 1000 280',
        executeAnimation: 'frontendOverview',
        panTransition: true
      },

      // Stage 1: Instruction Fetch
      { 
        section: 6, 
        graphic: 'execution-animated-svg', 
        scale: 1.5, 
        opacity: 1,
        animation: 'panToFetch',
        layers: ['frontend-detail', 'fetch-highlight'],
        viewBox: '20 60 400 280',
        executeAnimation: 'instructionFetch',
        panTransition: true
      },

      // Stage 2: Predecode
      { 
        section: 7, 
        graphic: 'execution-animated-svg', 
        scale: 1.5, 
        opacity: 1,
        animation: 'panToPredecode',
        layers: ['frontend-detail', 'predecode-highlight'],
        viewBox: '200 60 400 280',
        executeAnimation: 'predecode',
        panTransition: true
      },

      // Stage 3: Instruction Decode
      { 
        section: 8, 
        graphic: 'execution-animated-svg', 
        scale: 1.5, 
        opacity: 1,
        animation: 'panToDecode',
        layers: ['frontend-detail', 'decode-highlight'],
        viewBox: '400 60 400 280',
        executeAnimation: 'instructionDecode',
        panTransition: true
      },

      // Stage 4: μop Generation
      { 
        section: 9, 
        graphic: 'execution-animated-svg', 
        scale: 1.5, 
        opacity: 1,
        animation: 'panToUopGen',
        layers: ['frontend-detail', 'uop-highlight'],
        viewBox: '620 60 400 280',
        executeAnimation: 'uopGeneration',
        panTransition: true
      },

      // Register Renaming
      { 
        section: 10, 
        graphic: 'execution-animated-svg', 
        scale: 1.1, 
        opacity: 1,
        animation: 'showRegisterRenaming',
        layers: ['backend-detail', 'renaming-highlight'],
        viewBox: '30 300 1340 200',
        executeAnimation: 'registerRenaming'
      },
      
      // Backend execution units
      { 
        section: 11, 
        graphic: 'execution-animated-svg', 
        scale: 1.3, 
        opacity: 1,
        animation: 'zoomToBackend',
        layers: ['backend-detail', 'execution-flow', 'execution-highlights'],
        viewBox: '50 280 1340 380',
        executeAnimation: 'backend'
      },
      
      // Pipeline flow visualization
      { 
        section: 12, 
        graphic: 'pipeline-flow-svg', 
        scale: 1, 
        opacity: 1,
        animation: 'showPipelineFlow',
        layers: ['pipeline-instructions', 'flow-paths'],
        executeAnimation: 'pipelineFlow'
      },
      
      // Memory hierarchy overview
      { 
        section: 13, 
        graphic: 'execution-animated-svg', 
        scale: 1.2, 
        opacity: 1,
        animation: 'zoomToMemory',
        layers: ['memory-detail', 'cache-flow'],
        viewBox: '50 620 1340 320',
        executeAnimation: 'memory'
      },
      
      // TLB and page walking
      { 
        section: 14, 
        graphic: 'cache-flow-animated-svg', 
        scale: 1, 
        opacity: 1,
        animation: 'showTLBBehavior',
        layers: ['tlb-detail', 'page-walk-flow'],
        executeAnimation: 'tlbMisses'
      },
      
      // Cache coherency
      { 
        section: 15, 
        graphic: 'cache-flow-animated-svg', 
        scale: 1, 
        opacity: 1,
        animation: 'showCacheCoherency',
        layers: ['coherency-detail', 'mesi-states'],
        executeAnimation: 'cacheCoherency'
      },
      
      // Performance analysis
      { 
        section: 16, 
        graphic: 'execution-animated-svg', 
        scale: 1, 
        opacity: 1,
        animation: 'showPerformanceOverlay',
        layers: ['performance-overlay', 'execution-highlights'],
        executeAnimation: 'performanceCounters'
      }
    ];

    transitions.forEach(transition => {
      const sectionElement = this.sections[transition.section];
      if (sectionElement) {
        ScrollTrigger.create({
          trigger: sectionElement,
          start: "top 75%",
          end: "bottom 25%",
          onEnter: () => this.safeExecuteTransition(transition, 'forward'),
          onEnterBack: () => this.safeExecuteTransition(transition, 'backward'),
          onLeave: () => this.cleanupSection(transition.section),
          onLeaveBack: () => this.cleanupSection(transition.section),
          invalidateOnRefresh: true,
          refreshPriority: -1
        });
      }
    });
  }

  safeExecuteTransition(transition, direction) {
    // Block ALL transitions until fully loaded
    if (!this.isFullyLoaded) {
      console.log('Blocking transition - not fully loaded yet');
      return;
    }
    
    // Prevent overlapping transitions
    if (this.isTransitioning) {
      console.log('Blocking transition - already transitioning');
      return;
    }

    // Skip if already in this section
    if (this.currentSection === transition.section && this.lastDirection === direction) {
      return;
    }

    console.log(`Queueing transition to section ${transition.section}`);
    this.isTransitioning = true;
    this.lastDirection = direction;
    this.currentSection = transition.section;
    
    // Queue the transition to ensure serial execution
    this.queueAnimation(async () => {
      await this.executeAnimatedTransition(transition, direction);
    });
  }

  async executeAnimatedTransition(transition, direction = 'forward') {
    try {
      // Always verify motherboard lock before any transition
      this.ensureMotherboardLock();
      
      // Skip transitions for motherboard on initial load to prevent race conditions
      if (transition.graphic === 'motherboard-svg' && transition.section === 0 && !this.isInitialized) {
        console.log('Skipping initial motherboard transition to prevent race condition');
        this.isTransitioning = false;
        return;
      }
      
      // Kill all existing animations first
      this.killAllAnimations();

      // Hide all graphics first
      const allGraphics = this.zoomContainer.querySelectorAll('.svg-graphic');
      allGraphics.forEach(graphic => {
        if (graphic.id !== transition.graphic) {
          gsap.to(graphic, { opacity: 0, duration: 0.3 });
        }
      });

      // Show and animate the target graphic
      const targetGraphic = this.zoomContainer.querySelector(`#${transition.graphic}`);
      if (!targetGraphic) {
        console.warn(`Target graphic ${transition.graphic} not found`);
        return;
      }

      // Handle pan transitions differently than zoom transitions
      if (transition.panTransition && this.lastTransition && this.lastTransition.panTransition) {
        // This is a pan transition - don't reset graphic state, just pan smoothly
        this.executePanTransition(targetGraphic, transition);
      } else {
        // Regular transition - reset and zoom
        this.resetGraphicState(targetGraphic);

        // Base graphic animation with better defaults
        gsap.to(targetGraphic, { 
          opacity: transition.opacity || 1, 
          scale: Math.min(transition.scale || 1, 2), // Cap maximum scale
          duration: 1.0,
          ease: "power2.inOut",
          onComplete: () => {
            // Ensure the graphic is fully visible after transition
            if (targetGraphic.style.opacity !== "1") {
              targetGraphic.style.opacity = "1";
            }
          }
        });

        // Apply viewBox changes for zooming with validation
        if (transition.viewBox && this.isValidViewBox(transition.viewBox)) {
          const viewBoxAnimation = gsap.to(targetGraphic, {
            attr: { viewBox: transition.viewBox },
            duration: 1.2,
            ease: "power2.inOut",
            onComplete: () => {
              // Validate the viewBox was applied correctly
              const currentViewBox = targetGraphic.getAttribute('viewBox');
              if (!currentViewBox || currentViewBox === 'null') {
                console.warn('ViewBox not applied correctly, resetting');
                targetGraphic.removeAttribute('viewBox');
              }
            }
          });
        }
      }

      // Reveal layers progressively with error handling
      if (transition.layers && transition.layers.length > 0) {
        setTimeout(() => {
          this.revealLayers(targetGraphic, transition.layers);
        }, 200);
      }

      // Execute specific animations with delay to ensure DOM is ready
      if (transition.executeAnimation) {
        setTimeout(() => {
          this.executeSpecificAnimation(targetGraphic, transition.executeAnimation);
        }, 500);
      }

      // Mark section as initialized
      this.sectionStates.set(transition.section, { 
        initialized: true, 
        graphic: transition.graphic,
        direction: direction
      });

      // Store last transition for pan detection
      this.lastTransition = transition;

      // Reset transition flag
      setTimeout(() => {
        this.isTransitioning = false;
      }, 100);

    } catch (error) {
      console.error('Error in executeAnimatedTransition:', error);
      this.isTransitioning = false;
      // Fallback: just show the target graphic
      const targetGraphic = this.zoomContainer.querySelector(`#${transition.graphic}`);
      if (targetGraphic) {
        targetGraphic.style.opacity = "1";
      }
    }
  }

  executePanTransition(targetGraphic, transition) {
    try {
      // Ensure the graphic is visible and at the correct scale
      gsap.set(targetGraphic, { opacity: transition.opacity || 1 });
      
      // Only animate the viewBox for smooth panning
      if (transition.viewBox && this.isValidViewBox(transition.viewBox)) {
        gsap.to(targetGraphic, {
          attr: { viewBox: transition.viewBox },
          duration: 0.8, // Faster pan transition
          ease: "power2.inOut"
        });
      }

      // Reveal layers immediately since we're just panning
      if (transition.layers && transition.layers.length > 0) {
        setTimeout(() => {
          this.revealLayers(targetGraphic, transition.layers);
        }, 100);
      }

      // Execute animation immediately since no major transition needed
      if (transition.executeAnimation) {
        setTimeout(() => {
          this.executeSpecificAnimation(targetGraphic, transition.executeAnimation);
        }, 200);
      }

    } catch (error) {
      console.error('Error in executePanTransition:', error);
    }
  }

  killAllAnimations() {
    try {
      // Kill GSAP animations only on SVG graphics, not everything
      const allGraphics = this.zoomContainer?.querySelectorAll('.svg-graphic') || [];
      allGraphics.forEach(graphic => {
        // Don't kill animations on protected elements
        if (graphic.getAttribute('data-no-reset') !== 'true') {
          gsap.killTweensOf(graphic);
        }
      });
      
      // Kill stored animations
      this.activeAnimations.forEach((animation, key) => {
        if (animation && animation.kill) {
          animation.kill();
        }
      });
      this.activeAnimations.clear();

      // Kill all ScrollTrigger-based animations (but not the main ScrollTriggers)
      const scrollTriggers = ScrollTrigger.getAll();
      scrollTriggers.forEach(trigger => {
        if (trigger.animation && trigger.animation !== trigger) {
          trigger.animation.kill();
        }
      });

    } catch (error) {
      console.error('Error killing animations:', error);
    }
  }

  cleanupSection(sectionIndex) {
    try {
      // Remove section state
      this.sectionStates.delete(sectionIndex);
      
      // Kill animations for this section
      const animationKey = `section-${sectionIndex}`;
      const animation = this.activeAnimations.get(animationKey);
      if (animation && animation.kill) {
        animation.kill();
        this.activeAnimations.delete(animationKey);
      }

      // Reset any section-specific graphics state
      const allGraphics = this.zoomContainer.querySelectorAll('.svg-graphic');
      allGraphics.forEach(graphic => {
        // Reset any filters that might be stuck
        gsap.set(graphic, {
          filter: 'none'
          // Don't clear transforms as they may be needed for positioning
        });
      });

    } catch (error) {
      console.error('Error cleaning up section:', error);
    }
  }

  isValidViewBox(viewBoxString) {
    if (!viewBoxString || typeof viewBoxString !== 'string') return false;
    const parts = viewBoxString.split(' ');
    if (parts.length !== 4) return false;
    return parts.every(part => !isNaN(parseFloat(part)) && isFinite(part));
  }

  resetGraphicState(graphic) {
    try {
      // Skip reset for elements marked as no-reset (like motherboard)
      if (graphic.getAttribute('data-no-reset') === 'true') {
        console.log('Skipping reset for protected graphic:', graphic.id);
        return;
      }
      
      // Reset only GSAP-specific transforms, preserve CSS positioning
      gsap.set(graphic, { 
        scale: 1,
        rotation: 0,
        x: 0,
        y: 0
        // Don't clear all transforms as this breaks CSS positioning
      });

      // Reset viewBox to original if it exists
      const originalViewBox = graphic.getAttribute('data-original-viewbox');
      if (originalViewBox) {
        graphic.setAttribute('viewBox', originalViewBox);
      } else {
        // Store original viewBox for future resets
        const viewBox = graphic.getAttribute('viewBox');
        if (viewBox) {
          graphic.setAttribute('data-original-viewbox', viewBox);
        }
      }

      // Reset any custom styles that might interfere
      graphic.style.transform = '';
      graphic.style.transformOrigin = 'center center';
      
    } catch (error) {
      console.error('Error resetting graphic state:', error);
    }
  }

  revealLayers(graphic, layers) {
    try {
      // Hide all layers first, but only if they exist
      const allLayers = graphic.querySelectorAll('g[class*="-detail"], g[class*="-flow"], g[class*="-highlights"], g[class*="-overlay"]');
      allLayers.forEach(layer => {
        if (layer) {
          gsap.set(layer, { opacity: 0 });
        }
      });

      // Reveal specified layers with stagger
      layers.forEach((layerClass, index) => {
        const layer = graphic.querySelector(`.${layerClass}`);
        if (layer) {
          gsap.to(layer, {
            opacity: 1,
            duration: 0.8,
            delay: index * 0.2, // Reduced delay for smoother progression
            ease: "power2.out",
            onComplete: () => {
              // Ensure layer is visible
              layer.style.opacity = "1";
            }
          });
        } else {
          console.warn(`Layer ${layerClass} not found in graphic`);
        }
      });
    } catch (error) {
      console.error('Error in revealLayers:', error);
    }
  }

  executeSpecificAnimation(graphic, animationType) {
    try {
      if (!graphic) {
        console.warn('No graphic provided for animation:', animationType);
        return;
      }

      switch (animationType) {
        case 'frontendOverview':
          this.animateFrontendOverview(graphic);
          break;
        case 'instructionFetch':
          this.animateInstructionFetch(graphic);
          break;
        case 'predecode':
          this.animatePredecode(graphic);
          break;
        case 'instructionDecode':
          this.animateInstructionDecode(graphic);
          break;
        case 'uopGeneration':
          this.animateUopGeneration(graphic);
          break;
        case 'registerRenaming':
          this.animateRegisterRenaming(graphic);
          break;
        case 'frontend':
          this.animateFrontendPipeline(graphic);
          break;
        case 'scrollDrivenFrontend':
          this.setupScrollDrivenFrontend(graphic);
          break;
        case 'backend':
          this.animateBackendExecution(graphic);
          break;
        case 'pipelineFlow':
          this.animatePipelineFlow(graphic);
          break;
        case 'memory':
          this.animateMemoryHierarchy(graphic);
          break;
        case 'tlbMisses':
          this.animateTLBMisses(graphic);
          break;
        case 'cacheCoherency':
          this.animateCacheCoherency(graphic);
          break;
        case 'detailedCacheMiss':
          this.animateDetailedCacheMiss(graphic);
          break;
        case 'performanceCounters':
          this.animatePerformanceCounters(graphic);
          break;
        default:
          console.warn('Unknown animation type:', animationType);
      }
    } catch (error) {
      console.error(`Error executing animation ${animationType}:`, error);
    }
  }

  // Individual frontend stage animations
  animateFrontendOverview(graphic) {
    try {
      // Show the complete frontend pipeline with overview
      const frontendPipeline = graphic.querySelector('.frontend-detail');
      if (frontendPipeline) {
        gsap.from(frontendPipeline.children, {
          opacity: 0,
          y: 20,
          duration: 0.8,
          stagger: 0.2,
          ease: "power2.out"
        });
      }

      // Highlight all 4 stages
      const stages = ['fetch-unit', 'predecode-unit', 'decode-unit', 'uop-unit'];
      stages.forEach((stage, index) => {
        const stageElement = graphic.querySelector(`.${stage}`);
        if (stageElement) {
          gsap.to(stageElement, {
            filter: 'brightness(1.2)',
            duration: 0.3,
            delay: index * 0.15,
            yoyo: true,
            repeat: 1
          });
        }
      });

    } catch (error) {
      console.error('Error in animateFrontendOverview:', error);
    }
  }

  animateInstructionFetch(graphic) {
    try {
      // Clear any existing animations for this stage
      const existingAnimations = this.activeAnimations.get('instructionFetch');
      if (existingAnimations) {
        existingAnimations.forEach(anim => anim.kill());
      }
      
      const animations = [];
      
      // Focus on fetch unit
      const fetchUnit = graphic.querySelector('.fetch-unit');
      if (fetchUnit) {
        const anim = gsap.to(fetchUnit, {
          filter: 'brightness(1.4) drop-shadow(0 0 10px #00ffff)',
          duration: 0.5
        });
        animations.push(anim);
      }

      // Show fetch buffer filling
      const fetchBuffer = graphic.querySelector('.fetch-buffer');
      if (fetchBuffer) {
        const anim = gsap.from(fetchBuffer, {
          scale: 0,
          opacity: 0,
          duration: 0.6,
          ease: "back.out(1.7)"
        });
        animations.push(anim);
      }

      // Animate I-Cache access
      const iCache = graphic.querySelector('.i-cache');
      if (iCache) {
        const anim = gsap.to(iCache, {
          filter: 'brightness(1.3)',
          duration: 0.4,
          yoyo: true,
          repeat: 3
        });
        animations.push(anim);
      }

      // Show raw bytes being fetched
      const rawBytes = graphic.querySelector('.raw-bytes-display');
      if (rawBytes) {
        const anim = gsap.to(rawBytes, {
          opacity: 1,
          duration: 0.5,
          onComplete: () => {
            if (rawBytes) rawBytes.textContent = "48 8B 40 08 85 C0 74 05 39 F0";
          }
        });
        animations.push(anim);
      }

      // Store animations for cleanup
      this.activeAnimations.set('instructionFetch', animations);

    } catch (error) {
      console.error('Error in animateInstructionFetch:', error);
    }
  }

  animatePredecode(graphic) {
    try {
      // Focus on predecode unit
      const predecodeUnit = graphic.querySelector('.predecode-unit');
      if (predecodeUnit) {
        gsap.to(predecodeUnit, {
          filter: 'brightness(1.4) drop-shadow(0 0 10px #ffff00)',
          duration: 0.5
        });
      }

      // Show complex predecode logic
      const predecodeLogic = graphic.querySelector('.predecode-logic');
      if (predecodeLogic) {
        gsap.to(predecodeLogic, {
          opacity: 1,
          duration: 0.8,
          onComplete: () => {
            // Show instruction boundaries being determined
            const boundaries = graphic.querySelectorAll('.instruction-boundary');
            boundaries.forEach((boundary, index) => {
              gsap.to(boundary, {
                opacity: 1,
                duration: 0.3,
                delay: index * 0.1
              });
            });
          }
        });
      }

      // Display predecode analysis
      const analysisText = graphic.querySelector('.predecode-analysis');
      if (analysisText) {
        gsap.to(analysisText, {
          opacity: 1,
          duration: 0.6,
          onComplete: () => {
            if (analysisText) {
              analysisText.textContent = "4-byte: REX.W + ModR/M\n2-byte: simple opcodes\n2-byte: conditional jump";
            }
          }
        });
      }

    } catch (error) {
      console.error('Error in animatePredecode:', error);
    }
  }

  animateInstructionDecode(graphic) {
    try {
      // Focus on decode units
      const decodeUnits = graphic.querySelectorAll('.decode-unit');
      decodeUnits.forEach((unit, index) => {
        gsap.to(unit, {
          filter: 'brightness(1.4) drop-shadow(0 0 10px #ff8800)',
          duration: 0.5,
          delay: index * 0.1
        });
      });

      // Show 6-wide decode capability
      const decodeSlots = graphic.querySelectorAll('.decode-slot');
      decodeSlots.forEach((slot, index) => {
        if (index < 4) { // We have 4 instructions
          gsap.to(slot, {
            opacity: 1,
            backgroundColor: '#ff8800',
            duration: 0.4,
            delay: index * 0.15
          });
        }
      });

      // Show instruction → μop mapping
      const mappings = [
        { instruction: "mov rax, [rax+8]", uops: "1 LOAD μop" },
        { instruction: "test eax, eax", uops: "1 ALU μop" },
        { instruction: "je +5", uops: "1 BRANCH μop" },
        { instruction: "cmp eax, esi", uops: "1 ALU μop" }
      ];

      const mappingDisplay = graphic.querySelector('.decode-mappings');
      if (mappingDisplay) {
        gsap.to(mappingDisplay, {
          opacity: 1,
          duration: 0.8,
          onComplete: () => {
            mappings.forEach((mapping, index) => {
              setTimeout(() => {
                const mappingElement = graphic.querySelector(`.mapping-${index}`);
                if (mappingElement) {
                  mappingElement.innerHTML = `<strong>${mapping.instruction}</strong> → ${mapping.uops}`;
                  gsap.from(mappingElement, { x: -20, opacity: 0, duration: 0.4 });
                }
              }, index * 200);
            });
          }
        });
      }

    } catch (error) {
      console.error('Error in animateInstructionDecode:', error);
    }
  }

  animateUopGeneration(graphic) {
    try {
      // Focus on μop generation unit
      const uopUnit = graphic.querySelector('.uop-unit');
      if (uopUnit) {
        gsap.to(uopUnit, {
          filter: 'brightness(1.4) drop-shadow(0 0 10px #ff00ff)',
          duration: 0.5
        });
      }

      // Show μop queue filling
      const uopQueue = graphic.querySelector('.uop-queue');
      if (uopQueue) {
        gsap.from(uopQueue.children, {
          scale: 0,
          rotation: 180,
          opacity: 0,
          duration: 0.6,
          stagger: 0.1,
          ease: "back.out(1.7)"
        });
      }

      // Show port assignments
      const portAssignments = [
        { uop: "LOAD [rax+8]", port: "Port 2/3" },
        { uop: "ALU_TEST", port: "Port 0/1/5/6" },
        { uop: "BRANCH", port: "Port 6" },
        { uop: "ALU_CMP", port: "Port 0/1/5/6" }
      ];

      const portDisplay = graphic.querySelector('.port-assignments');
      if (portDisplay) {
        gsap.to(portDisplay, {
          opacity: 1,
          duration: 0.8,
          onComplete: () => {
            portAssignments.forEach((assignment, index) => {
              setTimeout(() => {
                const assignmentElement = graphic.querySelector(`.port-assignment-${index}`);
                if (assignmentElement) {
                  assignmentElement.innerHTML = `<strong>${assignment.uop}</strong> → ${assignment.port}`;
                  gsap.from(assignmentElement, { 
                    y: 10, 
                    opacity: 0, 
                    duration: 0.4,
                    ease: "power2.out"
                  });
                }
              }, index * 150);
            });
          }
        });
      }

      // Show μop delivery rate
      const deliveryRate = graphic.querySelector('.uop-delivery-rate');
      if (deliveryRate) {
        gsap.to(deliveryRate, {
          opacity: 1,
          duration: 0.6,
          delay: 1,
          onComplete: () => {
            if (deliveryRate) deliveryRate.textContent = "8 μops/cycle → Backend";
          }
        });
      }

    } catch (error) {
      console.error('Error in animateUopGeneration:', error);
    }
  }

  animateRegisterRenaming(graphic) {
    try {
      // Focus on register renaming unit
      const renamingUnit = graphic.querySelector('.renaming-unit');
      if (renamingUnit) {
        gsap.to(renamingUnit, {
          filter: 'brightness(1.4) drop-shadow(0 0 10px #00ff00)',
          duration: 0.5
        });
      }

      // Show RAT (Register Alias Table)
      const rat = graphic.querySelector('.register-alias-table');
      if (rat) {
        gsap.from(rat, {
          scale: 0.8,
          opacity: 0,
          duration: 0.8,
          ease: "power2.out"
        });
      }

      // Animate register renaming process
      const renamingSteps = [
        { logical: "RAX", physical: "P45", iteration: "1" },
        { logical: "RAX", physical: "P72", iteration: "2" },
        { logical: "RAX", physical: "P103", iteration: "3" }
      ];

      const renamingDisplay = graphic.querySelector('.renaming-steps');
      if (renamingDisplay) {
        gsap.to(renamingDisplay, {
          opacity: 1,
          duration: 0.6,
          onComplete: () => {
            renamingSteps.forEach((step, index) => {
              setTimeout(() => {
                const stepElement = graphic.querySelector(`.renaming-step-${index}`);
                if (stepElement) {
                  stepElement.innerHTML = `Loop ${step.iteration}: <strong>${step.logical}</strong> → <strong>${step.physical}</strong>`;
                  gsap.from(stepElement, { 
                    x: -30, 
                    opacity: 0, 
                    duration: 0.5,
                    ease: "power2.out"
                  });
                }
              }, index * 300);
            });
          }
        });
      }

      // Show physical register file
      const physicalRegs = graphic.querySelector('.physical-register-file');
      if (physicalRegs) {
        gsap.to(physicalRegs, {
          opacity: 1,
          duration: 0.8,
          delay: 0.5,
          onComplete: () => {
            const regElements = physicalRegs.querySelectorAll('.physical-register');
            regElements.forEach((reg, index) => {
              if (index < 6) { // Show some registers as occupied
                gsap.to(reg, {
                  fill: '#00ff00',
                  duration: 0.3,
                  delay: index * 0.05
                });
              }
            });
          }
        });
      }

    } catch (error) {
      console.error('Error in animateRegisterRenaming:', error);
    }
  }

  animateTLBMisses(graphic) {
    try {
      // Focus on TLB units
      const tlbUnits = graphic.querySelectorAll('.tlb-unit');
      tlbUnits.forEach(unit => {
        gsap.to(unit, {
          filter: 'brightness(1.4) drop-shadow(0 0 10px #ff4444)',
          duration: 0.5
        });
      });

      // Animate page walk process
      const pageWalk = graphic.querySelector('.page-walk-animation');
      if (pageWalk) {
        gsap.fromTo(pageWalk, 
          { strokeDashoffset: 100 },
          { strokeDashoffset: 0, duration: 2, ease: "none" }
        );
      }

    } catch (error) {
      console.error('Error in animateTLBMisses:', error);
    }
  }

  animateCacheCoherency(graphic) {
    try {
      // Show MESI state transitions
      const mesiStates = graphic.querySelectorAll('.mesi-state');
      mesiStates.forEach((state, index) => {
        gsap.to(state, {
          opacity: 1,
          scale: 1.1,
          duration: 0.4,
          delay: index * 0.2,
          yoyo: true,
          repeat: 1
        });
      });

    } catch (error) {
      console.error('Error in animateCacheCoherency:', error);
    }
  }

  animateFrontendPipeline(graphic) {
    try {
      // Create a timeline for the complete instruction transformation
      const timeline = gsap.timeline({ repeat: -1, repeatDelay: 2 });
      
      // Step 1: Show data blocks
      timeline.to(graphic.querySelectorAll('.data-block'), {
        opacity: 1,
        duration: 0.5
      })
      
      // Step 2: Raw bytes flow from fetch
      .to(graphic.querySelector('.raw-progress'), {
        width: "100%",
        duration: 1,
        ease: "power2.out"
      })
      .to(graphic.querySelector('.fetch-data'), {
        duration: 0.1,
        onComplete: () => {
          const element = graphic.querySelector('.fetch-data');
          if (element) element.textContent = "16 bytes fetched";
        }
      }, "-=0.5")
      
      // Step 3: Flow to predecode + predecode processing
      .to(graphic.querySelector('.fetch-to-predecode'), {
        opacity: 1,
        strokeDashoffset: 0,
        duration: 0.8,
        ease: "none"
      }, "+=0.3")
      .to(graphic.querySelector('.predecode-progress'), {
        width: "100%",
        duration: 1.2,
        ease: "power2.out"
      }, "-=0.4")
      .to(graphic.querySelector('.predecode-data'), {
        duration: 0.1,
        onComplete: () => {
          const element = graphic.querySelector('.predecode-data');
          if (element) element.textContent = "4 inst boundaries";
        }
      }, "-=0.6")
      
      // Step 4: Flow to decode + x86-64 instruction decode
      .to(graphic.querySelector('.predecode-to-decode'), {
        opacity: 1,
        strokeDashoffset: 0,
        duration: 0.8,
        ease: "none"
      }, "+=0.2")
      .to(graphic.querySelector('.decode-progress'), {
        width: "100%",
        duration: 1.5,
        ease: "power2.out"
      }, "-=0.4")
      .to(graphic.querySelector('.decode-data'), {
        duration: 0.1,
        onComplete: () => {
          const element = graphic.querySelector('.decode-data');
          if (element) element.textContent = "MOV RAX,[RAX+8]";
        }
      }, "-=0.8")
      
      // Step 5: Flow to μop generation
      .to(graphic.querySelector('.decode-to-uop'), {
        opacity: 1,
        strokeDashoffset: 0,
        duration: 0.8,
        ease: "none"
      }, "+=0.2")
      .to(graphic.querySelector('.uop-progress'), {
        width: "100%",
        duration: 1.8,
        ease: "power2.out"
      }, "-=0.4")
      .to(graphic.querySelector('.uop-data'), {
        duration: 0.1,
        onComplete: () => {
          const element = graphic.querySelector('.uop-data');
          if (element) element.textContent = "LOAD μop ready";
        }
      }, "-=1.2")
      
      // Step 6: Show detailed examples
      .to(graphic.querySelector('.instruction-examples'), {
        opacity: 1,
        duration: 1,
        ease: "power2.out"
      }, "+=0.5")
      
      // Step 7: Reset for next cycle
      .to([graphic.querySelectorAll('.data-progress'), graphic.querySelectorAll('.flow-path')], {
        width: 0,
        opacity: 0,
        duration: 0.5
      }, "+=2")
      .to(graphic.querySelector('.instruction-examples'), {
        opacity: 0,
        duration: 0.5
      }, "-=0.3");

      // Branch predictor animation (independent)
      gsap.to(graphic.querySelector('.bp-confidence'), {
        duration: 3,
        repeat: -1,
        yoyo: true,
        ease: "power2.inOut",
        onRepeat: () => {
          const confidences = ["99.2%", "98.7%", "99.5%", "97.8%"];
          const element = graphic.querySelector('.bp-confidence');
          if (element) {
            element.textContent = `Confidence: ${confidences[Math.floor(Math.random() * confidences.length)]}`;
          }
        }
      });

    } catch (error) {
      console.error('Error in animateFrontendPipeline:', error);
    }
  }

  animateBackendExecution(graphic) {
    // Animate reservation station updates
    const rsElements = graphic.querySelectorAll('[class*="rs-status"], [class*="rs-waiting"]');
    rsElements.forEach(element => {
      gsap.to(element, {
        duration: 2,
        repeat: -1,
        yoyo: true,
        ease: "power2.inOut",
        onRepeat: () => {
          // Update reservation station numbers
          if (element.classList.contains('int-rs-status')) {
            element.textContent = `Ready: ${Math.floor(Math.random() * 5)}`;
          }
        }
      });
    });

    // Animate execution unit status
    const executionUnits = graphic.querySelectorAll('[class*="-status"]');
    executionUnits.forEach(unit => {
      gsap.to(unit, {
        duration: 3,
        repeat: -1,
        ease: "power2.inOut",
        onRepeat: () => {
          const states = ['BUSY', 'IDLE', 'LOAD', 'STORE'];
          unit.textContent = states[Math.floor(Math.random() * states.length)];
        }
      });
    });
  }

  animatePipelineFlow(graphic) {
    // Animate instruction bubbles moving through pipeline
    const instructions = graphic.querySelectorAll('[class*="instruction-"]');
    instructions.forEach((inst, index) => {
      gsap.fromTo(inst, 
        { x: -200, opacity: 0 },
        { 
          x: index * 220,
          opacity: 1,
          duration: 2,
          delay: index * 0.8,
          ease: "power2.out"
        }
      );
    });

    // Animate flow paths
    const flowPaths = graphic.querySelectorAll('.flow-paths path');
    flowPaths.forEach((path, index) => {
      gsap.fromTo(path,
        { strokeDasharray: "10,10", strokeDashoffset: 20 },
        {
          strokeDashoffset: 0,
          duration: 1.5,
          delay: index * 0.2,
          repeat: -1,
          ease: "none"
        }
      );
    });
  }

  animateExecutionUnits(graphic) {
    // Animate progress bars
    const progressBars = graphic.querySelectorAll('[class*="-progress"]');
    progressBars.forEach(bar => {
      gsap.fromTo(bar,
        { width: 0 },
        {
          width: "100%",
          duration: 3,
          repeat: -1,
          yoyo: true,
          ease: "power2.inOut"
        }
      );
    });

    // Update cycle counters
    const cycleCounters = graphic.querySelectorAll('[class*="-cycles"]');
    let currentCycle = 1247;
    setInterval(() => {
      currentCycle += Math.floor(Math.random() * 3) + 1;
      cycleCounters.forEach(counter => {
        if (counter.classList.contains('timeline-cycle')) {
          counter.textContent = currentCycle.toLocaleString();
        }
      });
    }, 500);
  }

  animateMemoryHierarchy(graphic) {
    // Animate cache miss flows
    const cachePaths = graphic.querySelectorAll('.cache-flow path');
    cachePaths.forEach((path, index) => {
      gsap.fromTo(path,
        { strokeDasharray: "5,5", strokeDashoffset: 10 },
        {
          strokeDashoffset: 0,
          duration: 2,
          delay: index * 0.8,
          repeat: -1,
          ease: "none"
        }
      );
    });

    // Update hit rates dynamically
    const hitRates = graphic.querySelectorAll('[class*="hit-rate"]');
    setInterval(() => {
      hitRates.forEach(rate => {
        if (rate.classList.contains('l1d-hit-rate')) {
          const newRate = (82 + Math.random() * 6).toFixed(1);
          rate.textContent = `Hit: ${newRate}%`;
        }
      });
    }, 2000);
  }

  animateCacheMiss(graphic) {
    // Animate cache miss indicator
    const missIndicator = graphic.querySelector('.cache-miss-indicator');
    if (missIndicator) {
      gsap.to(missIndicator, {
        opacity: 1,
        scale: 1.5,
        duration: 0.3,
        repeat: -1,
        yoyo: true,
        ease: "power2.inOut"
      });
    }

    // Animate memory access progress
    const memoryProgress = graphic.querySelector('.memory-access-progress');
    if (memoryProgress) {
      gsap.fromTo(memoryProgress,
        { width: 0 },
        {
          width: "100%",
          duration: 4,
          repeat: -1,
          ease: "power2.out"
        }
      );
    }
  }

  animatePerformanceCounters(graphic) {
    try {
      // Clear any existing interval for this graphic
      if (graphic.performanceInterval) {
        clearInterval(graphic.performanceInterval);
      }

      // Animate performance counters
      const counters = {
        cycle: graphic.querySelector('.cycle-counter'),
        ipc: graphic.querySelector('.ipc-counter'),
        robUsage: graphic.querySelector('.rob-usage'),
        cacheMisses: graphic.querySelector('.cache-misses'),
        instructions: graphic.querySelector('.inst-counter')
      };

      // Check if any counters exist
      const hasCounters = Object.values(counters).some(counter => counter !== null);
      if (!hasCounters) {
        console.log('No performance counters found in graphic');
        return;
      }

      let stats = {
        cycle: 1247,
        ipc: 2.34,
        robUsage: 101,
        cacheMisses: 47,
        instructions: 2913
      };

      graphic.performanceInterval = setInterval(() => {
        // Check if graphic is still in DOM
        if (!document.contains(graphic)) {
          clearInterval(graphic.performanceInterval);
          return;
        }

        stats.cycle += Math.floor(Math.random() * 4) + 1;
        stats.ipc = (1.8 + Math.random() * 1.5).toFixed(2);
        stats.robUsage = Math.max(10, Math.min(224, stats.robUsage + Math.floor(Math.random() * 10) - 4));
        stats.cacheMisses += Math.floor(Math.random() * 3);
        stats.instructions += Math.floor(Math.random() * 6) + 2;

        if (counters.cycle) counters.cycle.textContent = stats.cycle.toLocaleString();
        if (counters.ipc) counters.ipc.textContent = stats.ipc;
        if (counters.robUsage) counters.robUsage.textContent = `${stats.robUsage}/224`;
        if (counters.cacheMisses) counters.cacheMisses.textContent = stats.cacheMisses;
        if (counters.instructions) counters.instructions.textContent = stats.instructions.toLocaleString();
      }, 800);

    } catch (error) {
      console.error('Error in animatePerformanceCounters:', error);
    }
  }

  animateDetailedCacheMiss(graphic) {
    // Sequence the cache miss animation step by step
    const timeline = gsap.timeline();
    
    // Step 1: CPU initiates load
    timeline.to(graphic.querySelector('.load-progress'), {
      width: "30%",
      duration: 0.5,
      ease: "power2.out"
    })
    
    // Step 2: L1 cache miss
    .to(graphic.querySelector('.l1-miss-indicator'), {
      opacity: 1,
      scale: 1.2,
      duration: 0.3
    }, "+=0.2")
    .to(graphic.querySelector('.miss-label'), {
      opacity: 1,
      duration: 0.3
    }, "-=0.1")
    
    // Step 3: Request flows to L2
    .to(graphic.querySelector('.cpu-to-l1-request'), {
      strokeDasharray: "10,10",
      strokeDashoffset: 0,
      duration: 0.8,
      ease: "none"
    }, "+=0.2")
    .to(graphic.querySelector('.l1-to-l2-request'), {
      strokeDasharray: "10,10", 
      strokeDashoffset: 0,
      duration: 1.2,
      ease: "none"
    }, "-=0.4")
    
    // Step 4: L2 search process
    .to(graphic.querySelector('.l2-search-progress'), {
      width: "100%",
      duration: 2,
      ease: "power2.out"
    })
    .to(graphic.querySelector('.l2-search-status'), {
      duration: 0.1,
      onComplete: () => {
        graphic.querySelector('.l2-search-status').textContent = "Found in way 4!";
      }
    }, "-=0.5")
    
    // Step 5: L2 hit and data preparation
    .to(graphic.querySelector('.l2-hit-line'), {
      opacity: 1,
      duration: 0.4
    })
    .to(graphic.querySelector('.l2-hit-text'), {
      opacity: 1,
      duration: 0.4
    }, "-=0.2")
    
    // Step 6: Data transfer back
    .to(graphic.querySelector('.l2-transfer-progress'), {
      width: "100%",
      duration: 1.5,
      ease: "power2.out"
    })
    .to(graphic.querySelector('.l2-to-l1-data'), {
      opacity: 1,
      strokeDashoffset: 0,
      duration: 1,
      ease: "none"
    }, "-=0.8")
    .to(graphic.querySelector('.l1-to-cpu-data'), {
      opacity: 1,
      strokeDashoffset: 0,
      duration: 0.8,
      ease: "none"
    }, "-=0.4")
    
    // Step 7: Complete the load
    .to(graphic.querySelector('.load-progress'), {
      width: "100%",
      fill: "#2ecc71",
      duration: 0.5
    })
    .to(graphic.querySelector('.load-status'), {
      duration: 0.1,
      onComplete: () => {
        graphic.querySelector('.load-status').textContent = "Data loaded successfully!";
        graphic.querySelector('.load-status').style.fill = "#2ecc71";
      }
    });

    // Animate TLB interaction simultaneously
    gsap.to(graphic.querySelector('.tlb-hit-bar'), {
      width: "100%",
      duration: 0.3,
      delay: 0.1
    });

    // Show optimization hints after delay
    gsap.to(graphic.querySelector('.optimization-hint'), {
      opacity: 1,
      duration: 0.8,
      delay: 6
    });

    // Animate cycle counter
    let cycleCount = 1247;
    const cycleInterval = setInterval(() => {
      cycleCount++;
      const cycleElement = graphic.querySelector('.cycle-counter');
      if (cycleElement) {
        cycleElement.textContent = cycleCount.toLocaleString();
      }
      
      // Update execution phase
      const phaseElement = graphic.querySelector('.execution-phase');
      if (phaseElement && cycleCount < 1260) {
        const phases = ['L1 Check', 'L2 Request', 'L2 Search', 'Data Transfer', 'Complete'];
        const phaseIndex = Math.min(Math.floor((cycleCount - 1247) / 3), phases.length - 1);
        phaseElement.textContent = phases[phaseIndex];
      }
      
      if (cycleCount > 1265) clearInterval(cycleInterval);
    }, 200);

    // Dynamic hit rate updates
    setTimeout(() => {
      const l1HitRate = graphic.querySelector('.l1-hit-rate');
      const l2HitRate = graphic.querySelector('.l2-hit-rate');
      
      setInterval(() => {
        if (l1HitRate) {
          const rate = (74 + Math.random() * 3).toFixed(1);
          l1HitRate.textContent = `Hit Rate: ${rate}%`;
        }
        if (l2HitRate) {
          const rate = (44 + Math.random() * 4).toFixed(1);
          l2HitRate.textContent = `Hit Rate: ${rate}%`;
        }
      }, 2000);
    }, 3000);
  }

  setupInteractiveZooming() {
    // Add click handlers for zoom regions
    const zoomTargets = this.zoomContainer.querySelectorAll('[data-zoom]');
    zoomTargets.forEach(target => {
      target.addEventListener('click', (e) => {
        const zoomType = target.getAttribute('data-zoom');
        this.focusOnComponent(zoomType, target);
      });

      // Add hover effects
      target.addEventListener('mouseenter', () => {
        gsap.to(target, {
          opacity: 0.2,
          duration: 0.3
        });
      });

      target.addEventListener('mouseleave', () => {
        gsap.to(target, {
          opacity: 0,
          duration: 0.3
        });
      });
    });
  }

  focusOnComponent(zoomType, element) {
    const bbox = element.getBBox();
    const parentSVG = element.closest('svg');
    
    if (parentSVG) {
      // Smooth zoom to the component
      gsap.to(parentSVG, {
        attr: { 
          viewBox: `${bbox.x - 50} ${bbox.y - 50} ${bbox.width + 100} ${bbox.height + 100}` 
        },
        duration: 1.5,
        ease: "power2.inOut"
      });

      // Highlight the component
      gsap.to(element, {
        stroke: "#ffd700",
        strokeWidth: 3,
        duration: 0.5,
        yoyo: true,
        repeat: 2
      });
    }
  }

  activateSection(index) {
    const section = this.sections[index];
    const contentPanel = section.querySelector('.content-panel');
    
    if (contentPanel) {
      contentPanel.classList.add('active');
    }
    
    // Get the section data attribute
    const sectionData = section.getAttribute('data-section');
    if (sectionData) {
      const sectionIndex = parseInt(sectionData, 10);
      
      // Show appropriate graphic based on section
      this.switchToGraphic(sectionIndex);
    }
    
    this.currentSection = index;
    console.log(`Activated section ${index} (data-section: ${sectionData})`);
  }

  deactivateSection(index) {
    const section = this.sections[index];
    const contentPanel = section.querySelector('.content-panel');
    
    if (contentPanel) {
      contentPanel.classList.remove('active');
    }
  }

  handleResize() {
    // Refresh ScrollTrigger on resize
    ScrollTrigger.refresh();
  }

  cleanup() {
    // Clean up intervals and animations
    const allGraphics = this.zoomContainer?.querySelectorAll('.svg-graphic') || [];
    allGraphics.forEach(graphic => {
      if (graphic.performanceInterval) {
        clearInterval(graphic.performanceInterval);
        graphic.performanceInterval = null;
      }
    });

    // Kill all GSAP animations
    gsap.killTweensOf("*");
    
    // Clear ScrollTrigger instances
    ScrollTrigger.getAll().forEach(trigger => trigger.kill());
  }

  setupScrollDrivenFrontend(graphic) {
    try {
      // Clear any existing scroll-driven animations
      const existingTriggers = ScrollTrigger.getAll().filter(trigger => 
        trigger.vars && trigger.vars.id && trigger.vars.id.startsWith('frontend-')
      );
      existingTriggers.forEach(trigger => trigger.kill());

      // Find the section element for this animation
      const frontendSection = this.sections[5]; // Frontend section
      if (!frontendSection) return;

      // Create a single, robust scroll animation
      const mainTrigger = ScrollTrigger.create({
        id: 'frontend-main',
        trigger: frontendSection,
        start: "top 80%",
        end: "bottom 20%",
        scrub: 0.5, // Reduced scrub value for smoother animation
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          // Throttle updates to prevent overwhelming the browser
          if (self.progress !== self.lastProgress) {
            requestAnimationFrame(() => {
              this.updatePipelineProgress(graphic, self.progress);
            });
            self.lastProgress = self.progress;
          }
        },
        onLeave: () => {
          // Clean up when leaving section
          this.resetPipelineProgress(graphic);
        },
        onEnterBack: () => {
          // Reset when coming back
          this.resetPipelineProgress(graphic);
        }
      });

      // Store trigger for cleanup
      this.activeAnimations.set('scrollDrivenFrontend', [mainTrigger]);

    } catch (error) {
      console.error('Error in setupScrollDrivenFrontend:', error);
    }
  }

  resetPipelineProgress(graphic) {
    try {
      // Reset all progress elements
      const progressBars = ['.raw-progress', '.predecode-progress', '.decode-progress', '.uop-progress'];
      progressBars.forEach(selector => {
        const bar = graphic.querySelector(selector);
        if (bar) {
          gsap.set(bar, { width: "0%" });
        }
      });

      // Reset data displays
      const dataElements = ['.fetch-data', '.predecode-data', '.decode-data', '.uop-data'];
      dataElements.forEach(selector => {
        const element = graphic.querySelector(selector);
        if (element) {
          element.textContent = "";
          gsap.set(element, { opacity: 0 });
        }
      });

      // Reset data packet
      const dataPacket = graphic.querySelector('.data-packet');
      if (dataPacket) {
        gsap.set(dataPacket, { opacity: 0 });
      }

    } catch (error) {
      console.error('Error in resetPipelineProgress:', error);
    }
  }

  animatePipelineStage(graphic, stage, direction) {
    try {
      // Reset all data displays first
      this.resetStageData(graphic);
      
      switch (stage) {
        case 'fetch':
          // Show raw bytes being fetched - start with empty state
          const fetchData = graphic.querySelector('.fetch-data');
          if (fetchData) {
            fetchData.textContent = "Fetching...";
            gsap.to(fetchData, { opacity: 1, duration: 0.3 });
          }
          break;

        case 'predecode':
          // Show predecode processing - intermediate state
          const preDecodeData = graphic.querySelector('.predecode-data');
          if (preDecodeData) {
            preDecodeData.textContent = "Analyzing boundaries...";
            gsap.to(preDecodeData, { opacity: 1, duration: 0.3 });
          }
          break;

        case 'decode':
          // Show decode processing - intermediate state
          const decodeData = graphic.querySelector('.decode-data');
          if (decodeData) {
            decodeData.textContent = "Decoding x86-64...";
            gsap.to(decodeData, { opacity: 1, duration: 0.3 });
          }
          break;

        case 'uop':
          // Show μop processing - intermediate state
          const uopData = graphic.querySelector('.uop-data');
          if (uopData) {
            uopData.textContent = "Generating μops...";
            gsap.to(uopData, { opacity: 1, duration: 0.3 });
          }
          break;
      }

    } catch (error) {
      console.error('Error in animatePipelineStage:', error);
    }
  }

  resetStageData(graphic) {
    // Clear all stage data displays
    const dataElements = ['.fetch-data', '.predecode-data', '.decode-data', '.uop-data'];
    dataElements.forEach(selector => {
      const element = graphic.querySelector(selector);
      if (element) {
        element.textContent = "";
        gsap.set(element, { opacity: 0 });
      }
    });
    
    // Reset progress bars
    const progressBars = ['.raw-progress', '.predecode-progress', '.decode-progress', '.uop-progress'];
    progressBars.forEach(selector => {
      const bar = graphic.querySelector(selector);
      if (bar) {
        gsap.set(bar, { width: "0%" });
      }
    });
  }

  updatePipelineProgress(graphic, progress) {
    try {
      // Define the stages and their data transformations
      const stages = [
        { 
          name: 'fetch',
          range: [0, 0.25],
          position: { x: 190, y: 180 },
          inputData: "",
          processingData: "Fetching bytes from I-Cache...",
          outputData: "Raw: 0x488B4008",
          progressSelector: '.raw-progress',
          dataSelector: '.fetch-data'
        },
        { 
          name: 'predecode',
          range: [0.25, 0.5],
          position: { x: 390, y: 180 },
          inputData: "Raw: 0x488B4008",
          processingData: "Finding instruction boundaries...",
          outputData: "Boundary: 4-byte instruction",
          progressSelector: '.predecode-progress',
          dataSelector: '.predecode-data'
        },
        { 
          name: 'decode',
          range: [0.5, 0.75],
          position: { x: 600, y: 180 },
          inputData: "4-byte instruction",
          processingData: "Decoding x86-64 opcodes...",
          outputData: "MOV RAX, [RAX+8]",
          progressSelector: '.decode-progress',
          dataSelector: '.decode-data'
        },
        { 
          name: 'uop',
          range: [0.75, 1.0],
          position: { x: 820, y: 180 },
          inputData: "MOV RAX, [RAX+8]",
          processingData: "Generating micro-operations...",
          outputData: "LOAD_μop → Port 2/3",
          progressSelector: '.uop-progress',
          dataSelector: '.uop-data'
        }
      ];

      // Find current stage based on progress
      let currentStage = null;
      let stageProgress = 0;

      for (let i = 0; i < stages.length; i++) {
        const stage = stages[i];
        if (progress >= stage.range[0] && progress <= stage.range[1]) {
          currentStage = stage;
          stageProgress = (progress - stage.range[0]) / (stage.range[1] - stage.range[0]);
          break;
        }
      }

      if (currentStage) {
        // Update the data content based on stage progress
        const dataElement = graphic.querySelector(currentStage.dataSelector);
        const progressBar = graphic.querySelector(currentStage.progressSelector);
        
        if (dataElement) {
          let displayText = "";
          if (stageProgress < 0.3) {
            displayText = currentStage.inputData;
          } else if (stageProgress < 0.8) {
            displayText = currentStage.processingData;
          } else {
            displayText = currentStage.outputData;
          }
          
          if (dataElement.textContent !== displayText) {
            dataElement.textContent = displayText;
            gsap.to(dataElement, { opacity: 1, duration: 0.2 });
          }
        }

        // Update progress bar to show stage completion
        if (progressBar) {
          gsap.to(progressBar, { 
            width: `${stageProgress * 100}%`, 
            duration: 0.1,
            ease: "none"
          });
        }

        // Show connections between stages
        this.updateStageConnections(graphic, progress);
      }

      // Move the data packet
      this.updateDataPacketPosition(graphic, progress, stages);

    } catch (error) {
      console.error('Error in updatePipelineProgress:', error);
    }
  }

  updateStageConnections(graphic, progress) {
    const connections = [
      { selector: '.fetch-to-predecode', threshold: 0.25 },
      { selector: '.predecode-to-decode', threshold: 0.5 },
      { selector: '.decode-to-uop', threshold: 0.75 }
    ];

    connections.forEach(conn => {
      const element = graphic.querySelector(conn.selector);
      if (element) {
        const opacity = progress >= conn.threshold ? 1 : 0;
        gsap.to(element, { opacity, duration: 0.3 });
      }
    });
  }

  updateDataPacketPosition(graphic, progress, stages) {
    let dataPacket = graphic.querySelector('.data-packet');
    if (!dataPacket) {
      dataPacket = this.createDataPacket(graphic);
    }
    
    if (dataPacket && progress > 0) {
      // Find current stage for positioning
      let currentStage = stages[0];
      for (let i = 0; i < stages.length; i++) {
        if (progress >= stages[i].range[0]) {
          currentStage = stages[i];
        }
      }

      // Calculate position within current stage
      const stageProgress = Math.min(
        (progress - currentStage.range[0]) / (currentStage.range[1] - currentStage.range[0]),
        1
      );

      // Position the packet at the current stage with slight animation
      gsap.to(dataPacket, {
        attr: { 
          cx: currentStage.position.x, 
          cy: currentStage.position.y - (stageProgress * 10) // Slight vertical movement to show processing
        },
        opacity: 1,
        duration: 0.2,
        ease: "power2.out"
      });
    } else if (dataPacket) {
      gsap.set(dataPacket, { opacity: 0 });
    }
  }

  createDataPacket(graphic) {
    try {
      // Create a visual data packet that moves through the pipeline
      const packet = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
      packet.setAttribute('class', 'data-packet');
      packet.setAttribute('r', '6');
      packet.setAttribute('fill', '#ffd700');
      packet.setAttribute('stroke', '#fff');
      packet.setAttribute('stroke-width', '2');
      packet.setAttribute('opacity', '0');
      packet.setAttribute('cx', '0');
      packet.setAttribute('cy', '0');
      
      // Add it to the instruction flow group
      const flowGroup = graphic.querySelector('.instruction-flow');
      if (flowGroup) {
        flowGroup.appendChild(packet);
        return packet;
      }
      
      return null;
    } catch (error) {
      console.error('Error creating data packet:', error);
      return null;
    }
  }

  async ensureMotherboardLock() {
    try {
      // Wait for elements to be available
      let container = null;
      let motherboard = null;
      let attempts = 0;
      const maxAttempts = 20;
      
      while ((!container || !motherboard) && attempts < maxAttempts) {
        container = document.getElementById('graphics-container') || 
                   document.querySelector('#graphics-container') ||
                   document.querySelector('.graphics-container') ||
                   document.getElementById('zoom-container') ||
                   document.querySelector('#zoom-container') ||
                   document.querySelector('.zoom-container');
        
        motherboard = document.querySelector('#motherboard-svg') ||
                     document.querySelector('svg#motherboard-svg') ||
                     document.querySelector('.motherboard-svg') ||
                     document.querySelector('svg.motherboard-graphic') ||
                     document.querySelector('svg[class*="motherboard"]') ||
                     document.querySelector('.svg-graphic');
        
        if (!container || !motherboard) {
          await new Promise(resolve => setTimeout(resolve, 100));
          attempts++;
        }
      }
      
      if (container && motherboard) {
        // Get current viewport dimensions
        const viewportWidth = window.innerWidth;
        const viewportHeight = window.innerHeight;
        
        console.log(`Viewport: ${viewportWidth}x${viewportHeight}`);
        
        // Completely reset container - no flexbox, pure positioning
        container.style.cssText = `
          position: relative !important;
          top: 0 !important;
          left: 0 !important;
          width: 100% !important;
          height: 100vh !important;
          overflow: hidden !important;
          z-index: 1 !important;
          display: block !important;
          margin: 0 !important;
          padding: 0 !important;
        `;
        
        // Calculate exact motherboard size and center position
        const maxSize = Math.min(viewportWidth * 0.8, viewportHeight * 0.8);
        const exactLeft = (viewportWidth - maxSize) / 2;
        const exactTop = (viewportHeight - maxSize) / 2;
        
        console.log(`Calculated position: ${exactLeft}px, ${exactTop}px (size: ${maxSize}px)`);
        
        // Force motherboard to exact absolute position within container
        motherboard.style.cssText = `
          position: absolute !important;
          left: ${exactLeft}px !important;
          top: ${exactTop}px !important;
          width: ${maxSize}px !important;
          height: ${maxSize}px !important;
          transform: none !important;
          margin: 0 !important;
          padding: 0 !important;
          object-fit: contain !important;
          z-index: 2 !important;
        `;
        
        // Force immediate layout calculation
        container.offsetHeight; // Force reflow
        motherboard.offsetHeight; // Force reflow
        
        // Verify position immediately
        const verification = motherboard.getBoundingClientRect();
        console.log(`Immediate verification: left=${verification.left}, top=${verification.top}`);
        
        // Set protection flags
        motherboard.setAttribute('data-position-locked', 'true');
        container.setAttribute('data-position-locked', 'true');
        
        // Store exact position for monitoring
        this.lockedPosition = { left: exactLeft, top: exactTop, width: maxSize, height: maxSize };
        
        // Override GSAP and start position monitoring
        this.overrideGSAPForProtectedElements();
        this.startPositionMonitoring();
        
        console.log(`Motherboard locked to exact position: ${exactLeft}px, ${exactTop}px (${maxSize}px)`);
      } else {
        console.warn('Could not find container or motherboard for position lock');
        
        // Debug: Show what elements are available
        console.log('Available containers:', document.querySelectorAll('[id*="graphics"], [class*="graphics"], [id*="zoom"], [class*="zoom"]'));
        console.log('Available motherboards:', document.querySelectorAll('[class*="motherboard"], [id*="motherboard"], svg'));
        console.log('All SVGs:', document.querySelectorAll('svg'));
      }
    } catch (error) {
      console.error('Error enforcing motherboard lock:', error);
    }
  }

  overrideGSAPForProtectedElements() {
    if (this.gsapOverrideActive) return;
    this.gsapOverrideActive = true;

    // Store original GSAP methods
    const originalSet = gsap.set;
    const originalTo = gsap.to;

    // Override GSAP set to protect locked elements
    gsap.set = (targets, vars) => {
      const elements = gsap.utils.toArray(targets);
      const filteredElements = elements.filter(el => {
        if (el && el.getAttribute && el.getAttribute('data-position-locked') === 'true') {
          console.log('GSAP set blocked on position-locked element:', el.className);
          return false;
        }
        return true;
      });
      
      if (filteredElements.length > 0) {
        return originalSet.call(gsap, filteredElements, vars);
      }
    };

    // Override GSAP to to protect locked elements
    gsap.to = (targets, vars) => {
      const elements = gsap.utils.toArray(targets);
      const filteredElements = elements.filter(el => {
        if (el && el.getAttribute && el.getAttribute('data-position-locked') === 'true') {
          console.log('GSAP to blocked on position-locked element:', el.className);
          return false;
        }
        return true;
      });
      
      if (filteredElements.length > 0) {
        return originalTo.call(gsap, filteredElements, vars);
      }
      // Return dummy timeline for consistency
      return gsap.timeline();
    };

    console.log('GSAP protection activated for position-locked elements');
  }

  startPositionMonitoring() {
    if (this.positionMonitor) return; // Already monitoring
    
    this.positionMonitor = setInterval(() => {
      const motherboard = document.querySelector('.motherboard-svg');
      const container = document.getElementById('graphics-container');
      
      if (motherboard && container && this.lockedPosition) {
        const currentRect = motherboard.getBoundingClientRect();
        const expectedLeft = this.lockedPosition.left;
        const expectedTop = this.lockedPosition.top;
        
        // Check if position has drifted or is negative (off-screen)
        if (Math.abs(currentRect.left - expectedLeft) > 1 || 
            Math.abs(currentRect.top - expectedTop) > 1 ||
            currentRect.left < 0) {
          
          console.warn(`Position drift/error detected! Expected: ${expectedLeft},${expectedTop} Current: ${currentRect.left},${currentRect.top}`);
          
          // Recalculate position based on current viewport
          const viewportWidth = window.innerWidth;
          const viewportHeight = window.innerHeight;
          const maxSize = Math.min(viewportWidth * 0.8, viewportHeight * 0.8);
          const correctLeft = (viewportWidth - maxSize) / 2;
          const correctTop = (viewportHeight - maxSize) / 2;
          
          // Force exact position back
          motherboard.style.cssText = `
            position: absolute !important;
            left: ${correctLeft}px !important;
            top: ${correctTop}px !important;
            width: ${maxSize}px !important;
            height: ${maxSize}px !important;
            transform: none !important;
            margin: 0 !important;
            padding: 0 !important;
            object-fit: contain !important;
            z-index: 2 !important;
          `;
          
          // Update stored position
          this.lockedPosition = { left: correctLeft, top: correctTop, width: maxSize, height: maxSize };
          
          console.log(`Position corrected to: ${correctLeft}px, ${correctTop}px`);
        }
      }
    }, 50); // Check every 50ms for faster correction
    
    console.log('Position monitoring started (50ms intervals)');
  }

  stopPositionMonitoring() {
    if (this.positionMonitor) {
      clearInterval(this.positionMonitor);
      this.positionMonitor = null;
      console.log('Position monitoring stopped');
    }
  }

  switchToGraphic(sectionIndex) {
    try {
      console.log(`Switching to graphic for section ${sectionIndex}`);
      
      // Hide all graphics first with smooth transition
      const allGraphics = document.querySelectorAll('.svg-graphic');
      allGraphics.forEach(graphic => {
        graphic.style.opacity = '0';
      });
      
      // Small delay for smooth transition
      setTimeout(() => {
        // Determine which graphic to show based on section
        let targetGraphic = null;
        
        if (sectionIndex === 0 || sectionIndex === 1) {
          // Show motherboard for intro and platform sections
          targetGraphic = document.querySelector('#motherboard-svg');
        } else if (sectionIndex === 2 || sectionIndex === 3) {
          // Show CPU for die and core sections
          targetGraphic = document.querySelector('#cpu-svg');
        } else if (sectionIndex >= 4 && sectionIndex <= 9) {
          // Show execution flow for frontend pipeline sections
          targetGraphic = document.querySelector('#execution-animated-svg');
        } else if (sectionIndex >= 10 && sectionIndex <= 12) {
          // Show cache flow for backend sections
          targetGraphic = document.querySelector('#cache-flow-animated-svg');
        } else if (sectionIndex >= 13 && sectionIndex <= 15) {
          // Show memory hierarchy
          targetGraphic = document.querySelector('#memory-svg');
        } else {
          // Default to motherboard
          targetGraphic = document.querySelector('#motherboard-svg');
        }
        
        if (targetGraphic) {
          targetGraphic.style.opacity = '1';
          console.log(`Showing graphic: ${targetGraphic.id}`);
          
          // Ensure the graphic is properly positioned if it's the motherboard
          if (targetGraphic.id === 'motherboard-svg') {
            this.ensureMotherboardLock();
          }
        } else {
          console.warn(`Could not find target graphic for section ${sectionIndex}`);
        }
      }, 150); // 150ms delay for smooth transition
      
    } catch (error) {
      console.error('Error switching graphics:', error);
    }
  }

  initializeGraphicsState() {
    try {
      console.log('Initializing graphics state...');
      
      // Hide all graphics first
      const allGraphics = document.querySelectorAll('.svg-graphic');
      allGraphics.forEach(graphic => {
        graphic.style.opacity = '0';
        graphic.style.transition = 'opacity 0.3s ease-in-out';
      });
      
      // Show only the motherboard initially
      const motherboard = document.querySelector('#motherboard-svg');
      if (motherboard) {
        motherboard.style.opacity = '1';
        console.log('Motherboard set as initial visible graphic');
      }
      
    } catch (error) {
      console.error('Error initializing graphics state:', error);
    }
  }

  createScrollBasedTriggers() {
    console.log('Creating scroll-based triggers as backup...');
    
    // Create triggers at specific scroll positions (using pixels instead of percentages)
    const triggerPoints = [
      { position: 500, section: 0 },     // 500px - intro
      { position: 1500, section: 1 },    // 1500px - platform  
      { position: 2500, section: 2 },    // 2500px - CPU die
      { position: 3500, section: 3 },    // 3500px - core arch
      { position: 4500, section: 4 },    // 4500px - code execution
      { position: 5500, section: 5 },    // 5500px - frontend
      { position: 6500, section: 6 },    // 6500px - fetch
      { position: 7500, section: 7 },    // 7500px - predecode
      { position: 8500, section: 8 },    // 8500px - decode
      { position: 9500, section: 9 }     // 9500px - uop generation
    ];
    
    triggerPoints.forEach(point => {
      ScrollTrigger.create({
        trigger: "body",
        start: `${point.position}px center`,
        end: `${point.position + 500}px center`,
        markers: true,
        id: `scroll-based-${point.section}`,
        onEnter: () => {
          console.log(`Scroll-based trigger: Entered section ${point.section} at ${point.position}px`);
          if (this.isFullyLoaded) {
            this.activateSection(point.section);
          }
        }
      });
    });
    
    // Add a very early trigger that should definitely fire
    ScrollTrigger.create({
      trigger: "body",
      start: "200px center",
      markers: true,
      id: "early-test",
      onEnter: () => {
        console.log("EARLY TRIGGER: Should fire when scrolling past 200px!");
        this.switchToGraphic(1); // Switch to section 1 graphic
      }
    });
    
    console.log('Scroll-based triggers created');
  }
}

// Initialize when the page loads
document.addEventListener('DOMContentLoaded', () => {
  new MicroarchitectureScrollyTelling();
});