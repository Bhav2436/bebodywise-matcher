(() => {
  'use strict';

  const HERO_VIDEO_SRC = 'assets/hero-video.mp4';

  const state = {
    currentStep: 1,
    selectedCategoryId: null,
    currentQuestionIndex: 0,
    answers: []
  };

  // DOM References
  const stepPanels = {
    1: document.getElementById('step1'),
    2: document.getElementById('step2'),
    3: document.getElementById('step3')
  };
  const stepperItems = document.querySelectorAll('.stepper-item');
  const categoryGrid = document.getElementById('categoryGrid');
  const backBtn = document.getElementById('backBtn');
  const backBtnLabel = document.getElementById('backBtnLabel');
  const quizCategoryChip = document.getElementById('quizCategoryChip');
  const questionCounter = document.getElementById('questionCounter');
  const progressPercent = document.getElementById('progressPercent');
  const progressBarTrack = document.getElementById('progressBarTrack');
  const progressFill = document.getElementById('progressFill');
  const questionCard = document.getElementById('questionCard');
  const questionText = document.getElementById('questionText');
  const questionHelper = document.getElementById('questionHelper');
  const optionsList = document.getElementById('optionsList');
  const resultsContainer = document.getElementById('resultsContainer');

  // Video Hero & Fullscreen Modal References
  const heroVideo = document.getElementById('heroVideo');
  const toggleMuteBtn = document.getElementById('toggleMuteBtn');
  const muteIcon = document.getElementById('muteIcon');
  const openFullscreenBtn = document.getElementById('openFullscreenBtn');
  const fullscreenModal = document.getElementById('fullscreenVideoModal');
  const modalVideo = document.getElementById('modalVideo');
  const modalVideoTitle = document.getElementById('modalVideoTitle');
  const modalMuteBtn = document.getElementById('modalMuteBtn');
  const modalMatchBtn = document.getElementById('modalMatchBtn');
  const closeFullscreenBtn = document.getElementById('closeFullscreenBtn');

  let advanceTimer = null;

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function buildFallbackGraphicHtml(productName) {
    return `
      <div class="product-fallback-graphic" role="img" aria-label="${escapeHtml(productName)}">
        <svg width="68" height="68" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <rect x="21" y="8" width="22" height="10" rx="3" fill="#DBEAFE" stroke="#1D5BD6" stroke-width="2.2"/>
          <rect x="16" y="18" width="32" height="38" rx="8" fill="#FFFFFF" stroke="#1D5BD6" stroke-width="2.2"/>
          <rect x="22" y="27" width="20" height="16" rx="4" fill="#EBF3FA" stroke="#93C5FD" stroke-width="1.5"/>
          <path d="M27 35H37M32 30V40" stroke="#1D5BD6" stroke-width="2.2" stroke-linecap="round"/>
        </svg>
        <span>${escapeHtml(productName)}</span>
      </div>
    `;
  }

  function setActiveStep(stepNumber) {
    state.currentStep = stepNumber;

    Object.entries(stepPanels).forEach(([stepKey, panel]) => {
      const isMatch = Number(stepKey) === stepNumber;
      panel.hidden = !isMatch;
      panel.classList.toggle('is-visible', isMatch);
    });

    stepperItems.forEach((item) => {
      const itemStep = Number(item.dataset.step);
      item.classList.toggle('is-active', itemStep === stepNumber);
      item.classList.toggle('is-done', itemStep < stepNumber);
    });

    if (heroVideo && stepNumber === 1) {
      heroVideo.play().catch(() => {});
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function renderCategories() {
    categoryGrid.innerHTML = CATEGORIES.map((cat) => {
      const tagsHtml = cat.tags
        .map((tag) => `<span class="category-tag">${escapeHtml(tag)}</span>`)
        .join('');

      return `
        <button type="button" class="category-card" data-category-id="${escapeHtml(cat.id)}" role="listitem">
          <div>
            <div class="category-card-top">
              <span class="category-icon-box">${cat.icon}</span>
              <span class="category-arrow" aria-hidden="true">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M5 12h14"/>
                  <path d="m12 5 7 7-7 7"/>
                </svg>
              </span>
            </div>
            <h3 class="category-title" style="margin-top: 16px;">${escapeHtml(cat.title)}</h3>
            <p class="category-desc">${escapeHtml(cat.description)}</p>
          </div>
          <div class="category-tags">${tagsHtml}</div>
        </button>
      `;
    }).join('');

    categoryGrid.querySelectorAll('.category-card').forEach((card) => {
      card.addEventListener('click', () => {
        startCategoryQuiz(card.dataset.categoryId);
      });
    });
  }

  function startCategoryQuiz(categoryId) {
    if (advanceTimer) {
      clearTimeout(advanceTimer);
      advanceTimer = null;
    }

    const questions = QUESTIONS_BY_CATEGORY[categoryId];
    if (!questions || questions.length === 0) return;

    state.selectedCategoryId = categoryId;
    state.currentQuestionIndex = 0;
    state.answers = new Array(questions.length).fill(null);

    const category = CATEGORIES.find((c) => c.id === categoryId);
    quizCategoryChip.innerHTML = `${category ? category.icon : ''}<span>${escapeHtml(category ? category.title : '')}</span>`;

    setActiveStep(2);
    renderCurrentQuestion();
  }

  function renderCurrentQuestion() {
    const questions = QUESTIONS_BY_CATEGORY[state.selectedCategoryId];
    const index = state.currentQuestionIndex;
    const total = questions.length;
    const currentQ = questions[index];
    const selectedOpt = state.answers[index];

    const pct = Math.round(((index + 1) / total) * 100);
    questionCounter.textContent = `Question ${index + 1} of ${total}`;
    progressPercent.textContent = `${pct}%`;
    progressBarTrack.setAttribute('aria-valuenow', String(pct));
    progressFill.style.width = `${pct}%`;

    backBtnLabel.textContent = index === 0 ? 'All Categories' : 'Previous';

    questionText.textContent = currentQ.question;
    questionHelper.textContent = currentQ.helper;

    // Retrigger subtle entrance animation
    questionCard.classList.remove('is-transitioning');
    void questionCard.offsetWidth;
    questionCard.classList.add('is-transitioning');

    optionsList.innerHTML = currentQ.options
      .map((opt) => {
        const isSelected = selectedOpt && selectedOpt.id === opt.id;
        return `
          <button
            type="button"
            class="option-btn ${isSelected ? 'is-selected' : ''}"
            data-option-id="${escapeHtml(opt.id)}"
            role="radio"
            aria-checked="${isSelected ? 'true' : 'false'}"
          >
            <span class="option-content">
              <span class="option-label">${escapeHtml(opt.label)}</span>
              ${opt.subtext ? `<span class="option-subtext">${escapeHtml(opt.subtext)}</span>` : ''}
            </span>
            <span class="option-radio" aria-hidden="true"></span>
          </button>
        `;
      })
      .join('');

    optionsList.querySelectorAll('.option-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        handleOptionSelect(btn.dataset.optionId);
      });
    });
  }

  function handleOptionSelect(optionId) {
    if (advanceTimer) {
      clearTimeout(advanceTimer);
      advanceTimer = null;
    }

    const questions = QUESTIONS_BY_CATEGORY[state.selectedCategoryId];
    const currentQ = questions[state.currentQuestionIndex];
    const chosenOption = currentQ.options.find((opt) => opt.id === optionId);
    if (!chosenOption) return;

    state.answers[state.currentQuestionIndex] = chosenOption;

    // Visual highlight feedback before advancing
    optionsList.querySelectorAll('.option-btn').forEach((btn) => {
      const selected = btn.dataset.optionId === optionId;
      btn.classList.toggle('is-selected', selected);
      btn.setAttribute('aria-checked', selected ? 'true' : 'false');
    });

    advanceTimer = setTimeout(() => {
      if (state.currentQuestionIndex < questions.length - 1) {
        state.currentQuestionIndex += 1;
        renderCurrentQuestion();
      } else {
        renderResults();
        setActiveStep(3);
      }
    }, 220);
  }

  function handleBack() {
    if (advanceTimer) {
      clearTimeout(advanceTimer);
      advanceTimer = null;
    }

    if (state.currentQuestionIndex > 0) {
      state.currentQuestionIndex -= 1;
      renderCurrentQuestion();
    } else {
      setActiveStep(1);
    }
  }

  function renderResults() {
    const match = matchProfileAndProduct(state.selectedCategoryId, state.answers);
    const { product, pairedProduct, profileTitle, profileExplanation, signPills } = match;

    const signPillsHtml = signPills
      .map((pill) => `<span class="profile-sign-pill">${escapeHtml(pill)}</span>`)
      .join('');

    const benefitsHtml = product.benefits
      .map(
        (benefit) => `
          <li>
            <svg class="benefit-check" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <polyline points="20 6 9 17 4 12" />
            </svg>
            <span>${escapeHtml(benefit)}</span>
          </li>
        `
      )
      .join('');

    const allActives = [...product.actives];
    if (pairedProduct && pairedProduct.actives) {
      allActives.push(...pairedProduct.actives);
    }

    const activesHtml = allActives
      .map(
        (active) => `
          <div class="active-item">
            <div class="active-header">
              <span class="active-name">${escapeHtml(active.name)}</span>
              <span class="active-target-tag">Targets: ${escapeHtml(active.target)}</span>
            </div>
            <p class="active-desc">${escapeHtml(active.description)}</p>
          </div>
        `
      )
      .join('');

    const pairedHtml = pairedProduct
      ? `
        <p class="paired-section-title">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M12 5v14"/><path d="M5 12h14"/>
          </svg>
          Recommended Routine Companion
        </p>
        <article class="paired-product-card">
          <div class="paired-image-frame" data-fallback-name="${escapeHtml(pairedProduct.name)}">
            <img
              src="${escapeHtml(pairedProduct.imageUrl)}"
              alt="${escapeHtml(pairedProduct.name)}"
              loading="lazy"
            />
          </div>
          <div>
            <span class="match-badge">${escapeHtml(pairedProduct.categoryLabel)}</span>
            <h3 class="paired-product-name">${escapeHtml(pairedProduct.name)}</h3>
            <p class="paired-product-desc">${escapeHtml(pairedProduct.tagline)}</p>
          </div>
          <a
            href="${escapeHtml(pairedProduct.url)}"
            target="_blank"
            rel="noopener noreferrer"
            class="btn-secondary paired-cta"
          >
            View on Be Bodywise ↗
          </a>
        </article>
      `
      : '';

    resultsContainer.innerHTML = `
      <!-- 1. Identified Profile Card -->
      <section class="profile-card" aria-labelledby="profileTitle">
        <div class="profile-eyebrow">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
            <polyline points="22 4 12 14.01 9 11.01"/>
          </svg>
          <span>Your Identified Profile</span>
        </div>
        <h1 id="profileTitle" class="profile-title">${escapeHtml(profileTitle)}</h1>
        <p class="profile-explanation">${escapeHtml(profileExplanation)}</p>
        <div class="profile-signs-row">${signPillsHtml}</div>
      </section>

      <!-- 2. Matched Be Bodywise Product Card -->
      <article class="product-match-card">
        <div class="product-image-frame" data-fallback-name="${escapeHtml(product.name)}">
          <img
            src="${escapeHtml(product.imageUrl)}"
            alt="${escapeHtml(product.name)}"
          />
        </div>
        <div class="product-details">
          <div class="product-badge-row">
            <span class="match-badge">Best Formula Match</span>
            <span class="category-badge">${escapeHtml(product.categoryLabel)}</span>
          </div>
          <h2 class="product-name">${escapeHtml(product.name)}</h2>
          <p class="product-tagline">${escapeHtml(product.tagline)}</p>
          <ul class="product-key-benefits">${benefitsHtml}</ul>
          <div class="product-cta-row">
            <a
              href="${escapeHtml(product.url)}"
              target="_blank"
              rel="noopener noreferrer"
              class="btn-primary"
            >
              View on Be Bodywise ↗
            </a>
          </div>
        </div>
      </article>

      ${pairedHtml}

      <!-- 3. Why These Active Ingredients Work For You -->
      <div class="science-grid">
        <section class="info-card" aria-labelledby="activesHeading">
          <h3 id="activesHeading" class="info-card-title">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#1D5BD6" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M9 3h6"/><path d="M10 3v6l-5 8.5A2 2 0 0 0 6.7 20h10.6a2 2 0 0 0 1.7-2.5L14 9V3"/>
            </svg>
            Why These Active Ingredients Work For You
          </h3>
          <p class="info-card-subtitle">Each active directly addresses the everyday signs you selected.</p>
          <div class="actives-list">${activesHtml}</div>
        </section>

        <section class="info-card" aria-labelledby="routineHeading">
          <h3 id="routineHeading" class="info-card-title">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#1D5BD6" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
            </svg>
            Simple AM / PM Guidance
          </h3>
          <p class="info-card-subtitle">How to fit this match into your daily routine.</p>
          <div class="routine-list">
            <div class="routine-slot">
              <div class="routine-badge">AM · Morning</div>
              <p class="routine-text">${escapeHtml(product.routine.am)}</p>
            </div>
            <div class="routine-slot">
              <div class="routine-badge">PM · Evening</div>
              <p class="routine-text">${escapeHtml(product.routine.pm)}</p>
            </div>
          </div>
          <div class="routine-tip">
            <strong>Pro tip:</strong> ${escapeHtml(product.routine.tip)}
          </div>
        </section>
      </div>

      <!-- 4. Action Controls -->
      <div class="action-controls-bar">
        <a
          href="${escapeHtml(product.url)}"
          target="_blank"
          rel="noopener noreferrer"
          class="btn-primary"
        >
          Buy on Be Bodywise ↗
        </a>
        <div class="action-secondary-group">
          <button type="button" id="tryAnotherBtn" class="btn-secondary">Try Another Product Category</button>
          <button type="button" id="retakeCheckBtn" class="btn-secondary">Retake Skin/Scalp Check</button>
        </div>
      </div>
    `;

    // Attach clean image error fallbacks (only triggered if live image fails to load)
    resultsContainer.querySelectorAll('img').forEach((img) => {
      img.addEventListener('error', () => {
        const container = img.closest('[data-fallback-name]');
        if (container) {
          container.innerHTML = buildFallbackGraphicHtml(container.dataset.fallbackName);
        }
      });
    });

    document.getElementById('tryAnotherBtn').addEventListener('click', () => {
      state.selectedCategoryId = null;
      state.currentQuestionIndex = 0;
      state.answers = [];
      setActiveStep(1);
    });

    document.getElementById('retakeCheckBtn').addEventListener('click', () => {
      startCategoryQuiz(state.selectedCategoryId);
    });
  }

  function syncMuteUiIcon() {
    if (!heroVideo || !toggleMuteBtn || !muteIcon) return;
    const isMuted = heroVideo.muted;
    toggleMuteBtn.setAttribute('aria-label', isMuted ? 'Unmute video' : 'Mute video');
    muteIcon.innerHTML = isMuted
      ? '<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="23" y1="9" x2="17" y2="15"/><line x1="17" y1="9" x2="23" y2="15"/>'
      : '<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/>';
  }

  function openFullscreenModal() {
    if (!fullscreenModal || !modalVideo || !heroVideo) return;
    modalVideoTitle.textContent = 'Products & Application';
    if (modalVideo.getAttribute('src') !== HERO_VIDEO_SRC) {
      modalVideo.setAttribute('src', HERO_VIDEO_SRC);
    }
    modalVideo.loop = true;
    modalVideo.currentTime = heroVideo.currentTime || 0;
    modalVideo.muted = heroVideo.muted;
    modalMuteBtn.textContent = modalVideo.muted ? 'Unmute' : 'Mute';
    fullscreenModal.hidden = false;
    document.body.style.overflow = 'hidden';
    modalVideo.play().catch(() => {});
  }

  function closeFullscreenModal(scrollToCategories = false) {
    if (!fullscreenModal || fullscreenModal.hidden) return;
    heroVideo.currentTime = modalVideo.currentTime || 0;
    modalVideo.pause();
    fullscreenModal.hidden = true;
    document.body.style.overflow = '';
    heroVideo.play().catch(() => {});
    if (scrollToCategories) {
      const catEl = document.getElementById('categorySection');
      if (catEl) {
        catEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  }

  function setupVideoShowcase() {
    if (!heroVideo) return;

    heroVideo.loop = true;
    heroVideo.muted = true;
    heroVideo.play().catch(() => {});
    syncMuteUiIcon();

    // Safeguard continuous endless loop with zero stop
    heroVideo.addEventListener('ended', () => {
      heroVideo.currentTime = 0;
      heroVideo.play().catch(() => {});
    });

    toggleMuteBtn.addEventListener('click', () => {
      heroVideo.muted = !heroVideo.muted;
      syncMuteUiIcon();
    });

    openFullscreenBtn.addEventListener('click', openFullscreenModal);
    closeFullscreenBtn.addEventListener('click', () => closeFullscreenModal(false));
    modalMatchBtn.addEventListener('click', () => closeFullscreenModal(true));

    modalMuteBtn.addEventListener('click', () => {
      modalVideo.muted = !modalVideo.muted;
      heroVideo.muted = modalVideo.muted;
      modalMuteBtn.textContent = modalVideo.muted ? 'Unmute' : 'Mute';
      syncMuteUiIcon();
    });

    fullscreenModal.addEventListener('click', (event) => {
      if (event.target === fullscreenModal) {
        closeFullscreenModal(false);
      }
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && !fullscreenModal.hidden) {
        closeFullscreenModal(false);
      }
    });
  }

  function init() {
    renderCategories();
    setupVideoShowcase();
    backBtn.addEventListener('click', handleBack);
    setActiveStep(1);
  }

  document.addEventListener('DOMContentLoaded', init);
})();
