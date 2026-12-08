(() => {
  const LETTERS = ["A", "B", "C", "D"];
  const BASE_POINTS = 100;
  const STREAK_STEP_BONUS = 20;
  const MAX_STREAK_BONUS = 100;
  const LEADERBOARD_KEY = "mayin3d_quiz_leaderboard_v1";
  const SEEN_IDS_KEY = "mayin3d_seen_qids_v1";
  const RAINBOW_FILAMENTS = ["#FF5E1F", "#F59E0B", "#10B981", "#0EA5E9", "#8B5CF6", "#EC4899"];
  const RIGHT_CHEERS = [
    "🎉 Đỉnh quá bạn ơi!",
    "🌟 Chuẩn không cần chỉnh!",
    "🚀 Quá xịn luôn!",
    "✨ Siêu đỉnh!",
    "👏 Tuyệt vời ông mặt trời!"
  ];
  const WRONG_CHEERS = [
    "😅 Suýt đúng rồi! Đáp án chuẩn là",
    "💡 Bỏ túi thêm bí kíp mới nhé! Đáp án là",
    "🌈 Không sao đâu, thử câu sau nào! Đáp án là"
  ];

  const ALL_QUESTIONS = Array.isArray(window.QUIZ_QUESTIONS) ? window.QUIZ_QUESTIONS : [];

  const state = {
    mode: "10", // "10" | "15" | "all"
    soundEnabled: true,
    hintVisible: true,
    activeHintTab: "image", // "image" | "video"
    bankFilter: "all",
    seenIds: loadSeenIds(),
    questions: [],
    currentIndex: 0,
    score: 0,
    correctCount: 0,
    streak: 0,
    bestStreak: 0,
    answeredCurrent: false,
    history: [],
    scoreSaved: false
  };

  function loadSeenIds() {
    try {
      const raw = sessionStorage.getItem(SEEN_IDS_KEY);
      const arr = raw ? JSON.parse(raw) : [];
      return new Set(Array.isArray(arr) ? arr : []);
    } catch {
      return new Set();
    }
  }

  function saveSeenIds(set) {
    try {
      sessionStorage.setItem(SEEN_IDS_KEY, JSON.stringify([...set]));
    } catch {
      // Ignore storage errors
    }
  }

  // DOM Elements
  const els = {
    confettiCanvas: document.getElementById("confettiCanvas"),
    brandPoolTag: document.getElementById("brandPoolTag"),
    mode10Btn: document.getElementById("mode10Btn"),
    mode15Btn: document.getElementById("mode15Btn"),
    modeAllBtn: document.getElementById("modeAllBtn"),
    openBankBtn: document.getElementById("openBankBtn"),
    openLeaderboardBtn: document.getElementById("openLeaderboardBtn"),
    soundToggleBtn: document.getElementById("soundToggleBtn"),
    soundOnIcon: document.getElementById("soundOnIcon"),
    soundOffIcon: document.getElementById("soundOffIcon"),
    restartTopBtn: document.getElementById("restartTopBtn"),

    layerCounterText: document.getElementById("layerCounterText"),
    printerLayersGroup: document.getElementById("printerLayersGroup"),
    printerGantry: document.getElementById("printerGantry"),
    printerNozzle: document.getElementById("printerNozzle"),
    nozzleGlow: document.getElementById("nozzleGlow"),

    progressText: document.getElementById("progressText"),
    progressBarWrap: document.getElementById("progressBarWrap"),
    progressFill: document.getElementById("progressFill"),
    correctCountSub: document.getElementById("correctCountSub"),
    streakBlock: document.getElementById("streakBlock"),
    streakValue: document.getElementById("streakValue"),
    streakFlame: document.getElementById("streakFlame"),
    streakHint: document.getElementById("streakHint"),
    scoreValue: document.getElementById("scoreValue"),
    scoreDelta: document.getElementById("scoreDelta"),

    questionView: document.getElementById("questionView"),
    questionLayout: document.getElementById("questionLayout"),
    categoryChip: document.getElementById("categoryChip"),
    difficultyChip: document.getElementById("difficultyChip"),
    toggleHintMediaBtn: document.getElementById("toggleHintMediaBtn"),
    toggleHintLabel: document.getElementById("toggleHintLabel"),
    questionText: document.getElementById("questionText"),
    optionsGrid: document.getElementById("optionsGrid"),

    hintMediaCard: document.getElementById("hintMediaCard"),
    hintTabImage: document.getElementById("hintTabImage"),
    hintTabVideo: document.getElementById("hintTabVideo"),
    hintImagePane: document.getElementById("hintImagePane"),
    hintVideoPane: document.getElementById("hintVideoPane"),
    hintZoomBtn: document.getElementById("hintZoomBtn"),
    hintImageEl: document.getElementById("hintImageEl"),
    hintNativeVideo: document.getElementById("hintNativeVideo"),
    simPlayerWrap: document.getElementById("simPlayerWrap"),
    hintVideoCanvas: document.getElementById("hintVideoCanvas"),
    simPlayPauseBtn: document.getElementById("simPlayPauseBtn"),
    simReplayBtn: document.getElementById("simReplayBtn"),
    simProgressFill: document.getElementById("simProgressFill"),
    simTimeLabel: document.getElementById("simTimeLabel"),
    hintCaptionText: document.getElementById("hintCaptionText"),
    hintYoutubeLink: document.getElementById("hintYoutubeLink"),

    imageLightboxModal: document.getElementById("imageLightboxModal"),
    lightboxImg: document.getElementById("lightboxImg"),
    lightboxCaption: document.getElementById("lightboxCaption"),

    feedbackPanel: document.getElementById("feedbackPanel"),
    feedbackBadge: document.getElementById("feedbackBadge"),
    feedbackPoints: document.getElementById("feedbackPoints"),
    feedbackExplanation: document.getElementById("feedbackExplanation"),
    feedbackExample: document.getElementById("feedbackExample"),
    feedbackExampleText: document.getElementById("feedbackExampleText"),
    nextQuestionBtn: document.getElementById("nextQuestionBtn"),
    nextBtnLabel: document.getElementById("nextBtnLabel"),

    resultView: document.getElementById("resultView"),
    resultTowerSvg: document.getElementById("resultTowerSvg"),
    resultPrintStatus: document.getElementById("resultPrintStatus"),
    rankPill: document.getElementById("rankPill"),
    resultTitle: document.getElementById("resultTitle"),
    resultSubtitle: document.getElementById("resultSubtitle"),
    finalScore: document.getElementById("finalScore"),
    finalCorrect: document.getElementById("finalCorrect"),
    finalBestStreak: document.getElementById("finalBestStreak"),

    saveScoreForm: document.getElementById("saveScoreForm"),
    playerNameInput: document.getElementById("playerNameInput"),
    saveScoreBtn: document.getElementById("saveScoreBtn"),
    saveScoreHint: document.getElementById("saveScoreHint"),
    poolStatusBanner: document.getElementById("poolStatusBanner"),
    playAgainShuffleBtn: document.getElementById("playAgainShuffleBtn"),
    toggleReviewBtn: document.getElementById("toggleReviewBtn"),
    openLeaderboardFromResultBtn: document.getElementById("openLeaderboardFromResultBtn"),
    reviewList: document.getElementById("reviewList"),

    leaderboardModal: document.getElementById("leaderboardModal"),
    leaderboardContent: document.getElementById("leaderboardContent"),
    clearLeaderboardBtn: document.getElementById("clearLeaderboardBtn"),

    bankModal: document.getElementById("bankModal"),
    bankTitle: document.getElementById("bankTitle"),
    bankFilterGroup: document.getElementById("bankFilterGroup"),
    bankContent: document.getElementById("bankContent"),
    showBankAnswersToggle: document.getElementById("showBankAnswersToggle"),
    printBankBtn: document.getElementById("printBankBtn")
  };

  // Offline 60fps Canvas Video Simulator instance
  const simPlayer =
    typeof window.HintVideoPlayer === "function" && els.hintVideoCanvas
      ? new window.HintVideoPlayer(
          els.hintVideoCanvas,
          els.simProgressFill,
          els.simTimeLabel,
          els.simPlayPauseBtn
        )
      : null;

  // Web Audio API synthesizer (iPad Safari safe unlock on first touch/click)
  let audioCtx = null;
  function getAudioContext() {
    if (!state.soundEnabled) return null;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return null;
    if (!audioCtx) {
      audioCtx = new AudioCtx();
    }
    if (audioCtx.state === "suspended") {
      audioCtx.resume().catch(() => {});
    }
    return audioCtx;
  }

  function playTone(freq, duration, type = "sine", startOffset = 0, gainPeak = 0.08) {
    const ctx = getAudioContext();
    if (!ctx) return;
    const now = ctx.currentTime + startOffset;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(gainPeak, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  function playCorrectSound(streak) {
    const pitchBoost = Math.min(streak - 1, 5) * 28;
    playTone(523.25 + pitchBoost, 0.14, "triangle", 0, 0.09);
    playTone(659.25 + pitchBoost, 0.19, "triangle", 0.09, 0.09);
  }

  function playWrongSound() {
    playTone(230, 0.15, "sawtooth", 0, 0.055);
    playTone(180, 0.2, "sawtooth", 0.11, 0.055);
  }

  function playFinishSound() {
    playTone(523.25, 0.14, "triangle", 0, 0.08);
    playTone(659.25, 0.14, "triangle", 0.11, 0.08);
    playTone(783.99, 0.16, "triangle", 0.22, 0.085);
    playTone(1046.5, 0.28, "triangle", 0.34, 0.095);
  }

  // Utilities
  function shuffleArray(list) {
    const arr = list.slice();
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }

  function prepareQuestion(raw) {
    const indexed = raw.options.map((text, idx) => ({
      text,
      isCorrect: idx === raw.correctIndex
    }));
    const ordered = raw.keepOrder ? indexed : shuffleArray(indexed);
    return {
      ...raw,
      options: ordered.map((item) => item.text),
      correctIndex: ordered.findIndex((item) => item.isCorrect)
    };
  }

  function pickBalancedRandom(pool, count) {
    if (pool.length <= count) return shuffleArray(pool);
    // Phân bổ cân bằng độ khó cho học sinh cấp 2 (~50% Dễ, ~35% Vừa sức, ~15% Thử thách)
    const easyQuota = Math.round(count * 0.5);
    const midQuota = Math.round(count * 0.35);
    const challengeQuota = Math.max(1, count - easyQuota - midQuota);

    const easy = shuffleArray(pool.filter((q) => q.difficulty === "Dễ")).slice(0, easyQuota);
    const mid = shuffleArray(pool.filter((q) => q.difficulty === "Vừa sức")).slice(0, midQuota);
    const challenge = shuffleArray(pool.filter((q) => q.difficulty === "Thử thách")).slice(0, challengeQuota);

    const picked = [...easy, ...mid, ...challenge];
    const pickedIds = new Set(picked.map((q) => q.id));

    if (picked.length < count) {
      const leftovers = shuffleArray(pool.filter((q) => !pickedIds.has(q.id)));
      picked.push(...leftovers.slice(0, count - picked.length));
    }

    return shuffleArray(picked.slice(0, count));
  }

  function buildSessionQuestions(mode) {
    const totalAvailable = ALL_QUESTIONS.length;
    if (totalAvailable === 0) return [];

    // Chế độ toàn bộ kho 40 câu: luôn xáo ngẫu nhiên toàn bộ
    if (mode === "all") {
      const fullShuffled = shuffleArray(ALL_QUESTIONS);
      state.seenIds = new Set(fullShuffled.map((q) => q.id));
      saveSeenIds(state.seenIds);
      return fullShuffled.map(prepareQuestion);
    }

    const targetCount = Math.min(mode === "15" ? 15 : 10, totalAvailable);
    const unseen = ALL_QUESTIONS.filter((q) => !state.seenIds.has(q.id));
    let selected = [];

    if (unseen.length >= targetCount) {
      selected = pickBalancedRandom(unseen, targetCount);
    } else {
      // Lấy hết câu chưa gặp rồi quay vòng bộ câu còn lại (ưu tiên tránh trùng ngay lượt trước)
      const prevRoundIds = new Set(state.questions.map((q) => q.id));
      selected = shuffleArray(unseen);
      const selectedIds = new Set(selected.map((q) => q.id));
      const needed = targetCount - selected.length;

      let refillPool = ALL_QUESTIONS.filter((q) => !selectedIds.has(q.id) && !prevRoundIds.has(q.id));
      if (refillPool.length < needed) {
        refillPool = ALL_QUESTIONS.filter((q) => !selectedIds.has(q.id));
      }
      const extras = pickBalancedRandom(refillPool, needed);
      selected = shuffleArray([...selected, ...extras]);
      // Làm mới bộ nhớ đã gặp sau khi xoay vòng hết kho
      state.seenIds = new Set();
    }

    selected.forEach((q) => state.seenIds.add(q.id));
    saveSeenIds(state.seenIds);
    return selected.map(prepareQuestion);
  }

  function formatNumber(n) {
    return n.toLocaleString("vi-VN");
  }

  function pad2(n) {
    return String(n).padStart(2, "0");
  }

  function escapeHtml(text) {
    const div = document.createElement("div");
    div.textContent = text;
    return div.innerHTML;
  }

  // Media Hint Panel Controller
  function stopHintVideoPlayback() {
    if (simPlayer) simPlayer.pause();
    if (els.hintNativeVideo && typeof els.hintNativeVideo.pause === "function") {
      els.hintNativeVideo.pause();
    }
  }

  function syncHintVisibility() {
    els.hintMediaCard.classList.toggle("hidden", !state.hintVisible);
    els.questionLayout.classList.toggle("is-hint-hidden", !state.hintVisible);
    els.toggleHintMediaBtn.setAttribute("aria-expanded", String(state.hintVisible));
    els.toggleHintLabel.textContent = state.hintVisible
      ? "Ẩn gợi ý hình/video"
      : "Hiện gợi ý hình/video";

    if (!state.hintVisible) {
      stopHintVideoPlayback();
    } else if (state.activeHintTab === "video") {
      activateHintTab("video");
    }
  }

  function activateHintTab(tab) {
    state.activeHintTab = tab;
    const isImage = tab === "image";

    els.hintTabImage.classList.toggle("is-active", isImage);
    els.hintTabImage.setAttribute("aria-selected", String(isImage));
    els.hintTabVideo.classList.toggle("is-active", !isImage);
    els.hintTabVideo.setAttribute("aria-selected", String(!isImage));

    els.hintImagePane.classList.toggle("hidden", !isImage);
    els.hintVideoPane.classList.toggle("hidden", isImage);

    const q = state.questions[state.currentIndex];
    if (!q) return;

    if (isImage) {
      stopHintVideoPlayback();
      return;
    }

    if (q.videoSrc) {
      els.simPlayerWrap.classList.add("hidden");
      els.hintNativeVideo.classList.remove("hidden");
      if (els.hintNativeVideo.getAttribute("src") !== q.videoSrc) {
        els.hintNativeVideo.setAttribute("src", q.videoSrc);
      }
      if (state.hintVisible && typeof els.hintNativeVideo.play === "function") {
        els.hintNativeVideo.play().catch(() => {});
      }
    } else {
      els.hintNativeVideo.classList.add("hidden");
      els.simPlayerWrap.classList.remove("hidden");
      if (simPlayer) {
        simPlayer.setScene(q.hintAnim || "layers", state.hintVisible);
      }
    }
  }

  function renderQuestionMedia(q) {
    if (q.hintImage) {
      els.hintImageEl.setAttribute("src", q.hintImage);
      els.hintImageEl.setAttribute("alt", q.hintAlt || q.question);
    }
    els.hintCaptionText.textContent = q.hintCaption || "Quan sát hình hoặc chuyển sang Video mô phỏng để tìm gợi ý!";

    if (q.youtubeSearch) {
      els.hintYoutubeLink.href = `https://www.youtube.com/results?search_query=${encodeURIComponent(q.youtubeSearch)}`;
      els.hintYoutubeLink.classList.remove("hidden");
    } else {
      els.hintYoutubeLink.classList.add("hidden");
    }

    // Reset to active tab cleanly for the new question
    activateHintTab(state.activeHintTab);
  }

  // Lightweight Confetti Celebration Engine (60fps, iPad-friendly)
  const confettiParticles = [];
  let confettiRaf = null;

  function launchConfetti(count = 26) {
    if (!els.confettiCanvas || typeof els.confettiCanvas.getContext !== "function" || typeof requestAnimationFrame !== "function") {
      return;
    }
    const ctx = els.confettiCanvas.getContext("2d");
    if (!ctx) return;
    const w = window.innerWidth || 1024;
    const h = window.innerHeight || 768;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    els.confettiCanvas.width = w * dpr;
    els.confettiCanvas.height = h * dpr;

    for (let i = 0; i < count; i++) {
      confettiParticles.push({
        x: w * (0.2 + Math.random() * 0.6),
        y: h * (0.12 + Math.random() * 0.16),
        vx: (Math.random() - 0.5) * 11,
        vy: -4 - Math.random() * 7,
        size: 6 + Math.random() * 6,
        color: RAINBOW_FILAMENTS[i % RAINBOW_FILAMENTS.length],
        rot: Math.random() * Math.PI * 2,
        vrot: (Math.random() - 0.5) * 0.28,
        life: 1
      });
    }

    if (confettiRaf) return;
    const step = () => {
      const cw = window.innerWidth || 1024;
      const ch = window.innerHeight || 768;
      const cdpr = Math.min(window.devicePixelRatio || 1, 2);
      ctx.save();
      ctx.setTransform(cdpr, 0, 0, cdpr, 0, 0);
      ctx.clearRect(0, 0, cw, ch);

      for (let i = confettiParticles.length - 1; i >= 0; i--) {
        const pt = confettiParticles[i];
        pt.x += pt.vx;
        pt.y += pt.vy;
        pt.vy += 0.32;
        pt.vx *= 0.99;
        pt.rot += pt.vrot;
        pt.life -= 0.015;

        if (pt.life <= 0 || pt.y > ch + 30) {
          confettiParticles.splice(i, 1);
          continue;
        }
        ctx.save();
        ctx.globalAlpha = Math.max(0, pt.life);
        ctx.translate(pt.x, pt.y);
        ctx.rotate(pt.rot);
        ctx.fillStyle = pt.color;
        ctx.fillRect(-pt.size / 2, -pt.size / 3, pt.size, pt.size * 0.66);
        ctx.restore();
      }
      ctx.restore();

      if (confettiParticles.length > 0) {
        confettiRaf = requestAnimationFrame(step);
      } else {
        confettiRaf = null;
      }
    };
    confettiRaf = requestAnimationFrame(step);
  }

  // SVG 3D Printer Mini Layer Renderer (Tháp nhựa cầu vồng tự co giãn cho 10, 15 và 40 câu)
  function renderMiniPrinter() {
    const total = state.questions.length || 1;
    const completed = state.history.length;
    const maxStackHeight = 30;
    const layerHeight = Math.min(3.4, maxStackHeight / total);
    const baseY = 53;

    let layersMarkup = "";
    for (let i = 0; i < completed; i++) {
      const rec = state.history[i];
      const ratio = i / Math.max(total - 1, 1);
      const width = Math.round(76 - ratio * 26);
      const x = Math.round(74 - width / 2);
      const y = (baseY - (i + 1) * layerHeight).toFixed(2);
      const h = Math.max(layerHeight - 0.2, 0.55).toFixed(2);
      const fill = rec.isCorrect
        ? RAINBOW_FILAMENTS[i % RAINBOW_FILAMENTS.length]
        : "#CBD5E1";
      layersMarkup += `<rect x="${x}" y="${y}" width="${width}" height="${h}" rx="0.6" fill="${fill}" />`;
    }
    els.printerLayersGroup.innerHTML = layersMarkup;

    const stackTopY = baseY - completed * layerHeight;
    const gantryY = Math.max(11, Math.round(stackTopY - 12));
    els.printerGantry.setAttribute("transform", `translate(0, ${gantryY})`);

    const nozzlePositions = [36, 94, 52, 80, 44, 88];
    const nozzleX = completed === 0 ? 66 : nozzlePositions[completed % nozzlePositions.length];
    els.printerNozzle.setAttribute("transform", `translate(${nozzleX}, -2)`);

    const activeLayer = Math.min(completed + (state.currentIndex < total ? 1 : 0), total);
    els.layerCounterText.textContent = `LỚP ${pad2(completed === total ? total : activeLayer)}/${pad2(total)}`;
  }

  function renderResultTowerSvg() {
    const total = state.history.length || 1;
    const maxHeight = 96;
    const layerH = Math.min(9.2, maxHeight / total);
    const baseY = 128;

    let svg = `
      <rect x="14" y="12" width="8" height="122" rx="3" fill="#CBD5E1" />
      <rect x="158" y="12" width="8" height="122" rx="3" fill="#CBD5E1" />
      <rect x="14" y="12" width="152" height="7" rx="3" fill="#94A3B8" />
      <rect x="28" y="128" width="124" height="8" rx="2.5" fill="#1D2440" />
      <line x1="36" y1="132" x2="144" y2="132" stroke="#FACC15" stroke-width="1.6" stroke-dasharray="5 5" opacity="0.85" />
    `;

    for (let i = 0; i < total; i++) {
      const rec = state.history[i];
      const ratio = i / Math.max(total - 1, 1);
      const width = Math.round(92 - ratio * 38);
      const x = Math.round(90 - width / 2);
      const y = (baseY - (i + 1) * layerH).toFixed(2);
      const h = Math.max(layerH - 0.4, 1.8).toFixed(2);
      const fill = rec.isCorrect
        ? RAINBOW_FILAMENTS[i % RAINBOW_FILAMENTS.length]
        : "#CBD5E1";
      svg += `<rect x="${x}" y="${y}" width="${width}" height="${h}" rx="1.5" fill="${fill}" />`;
    }

    const accuracy = state.correctCount / total;
    if (accuracy >= 0.6) {
      const topY = Math.max(24, baseY - total * layerH - 12);
      svg += `<polygon points="90,${topY - 9} 93,${topY - 2} 101,${topY - 1} 95,${topY + 4} 97,${topY + 11} 90,${topY + 7} 83,${topY + 11} 85,${topY + 4} 79,${topY - 1} 87,${topY - 2}" fill="#FACC15" stroke="#EA580C" stroke-width="1.4" />`;
    }

    els.resultTowerSvg.innerHTML = svg;
    const pct = Math.round(accuracy * 100);
    els.resultPrintStatus.textContent = `ĐỘ CHÍNH XÁC ${pct}%`;
  }

  // HUD Updates
  function updateHud(deltaText = "") {
    const total = state.questions.length;
    const displayQ = Math.min(state.currentIndex + 1, total);
    const pct = total > 0 ? Math.round((state.history.length / total) * 100) : 0;

    els.progressText.textContent = `Câu ${displayQ} / ${total}`;
    els.progressFill.style.width = `${pct}%`;
    els.progressBarWrap.setAttribute("aria-valuenow", String(pct));
    els.correctCountSub.textContent = `Đúng: ${state.correctCount} / ${state.history.length || 0} câu`;

    els.streakValue.textContent = String(state.streak);
    if (state.streak >= 2) {
      els.streakBlock.classList.add("is-hot");
      els.streakFlame.textContent = "🔥";
      const nextBonus = Math.min(state.streak * STREAK_STEP_BONUS, MAX_STREAK_BONUS);
      els.streakHint.textContent = `Chuỗi nóng! Tiếp theo +${nextBonus}đ`;
    } else {
      els.streakBlock.classList.remove("is-hot");
      els.streakFlame.textContent = "×";
      els.streakHint.textContent = "Đúng liên tiếp +thưởng";
    }

    els.scoreValue.textContent = formatNumber(state.score);

    if (deltaText) {
      els.scoreDelta.textContent = deltaText;
      els.scoreDelta.classList.add("is-visible");
      clearTimeout(updateHud._timer);
      updateHud._timer = setTimeout(() => {
        els.scoreDelta.classList.remove("is-visible");
      }, 1500);
    } else {
      els.scoreDelta.classList.remove("is-visible");
    }

    renderMiniPrinter();
  }

  // Render Current Question
  function renderQuestion() {
    const q = state.questions[state.currentIndex];
    if (!q) return;

    state.answeredCurrent = false;
    els.questionView.classList.remove("hidden");
    els.resultView.classList.add("hidden");

    els.categoryChip.textContent = q.category;
    els.difficultyChip.textContent = q.difficulty;
    els.difficultyChip.setAttribute("data-level", q.difficulty);
    els.questionText.textContent = q.question;

    els.optionsGrid.innerHTML = "";
    q.options.forEach((optText, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "option-btn";
      btn.dataset.index = String(idx);
      btn.innerHTML = `
        <span class="option-key">${LETTERS[idx]}</span>
        <span class="option-text"></span>
        <span class="option-status" aria-hidden="true"></span>
      `;
      btn.querySelector(".option-text").textContent = optText;
      btn.addEventListener("click", () => handleAnswer(idx));
      els.optionsGrid.appendChild(btn);
    });

    renderQuestionMedia(q);
    syncHintVisibility();

    els.feedbackPanel.classList.add("hidden");
    els.feedbackPanel.classList.remove("is-correct", "is-wrong");

    const isLast = state.currentIndex === state.questions.length - 1;
    els.nextBtnLabel.textContent = isLast ? "Xem kết quả" : "Câu tiếp theo";

    updateHud();
  }

  // Handle Answer Selection
  function handleAnswer(selectedIndex) {
    if (state.answeredCurrent) return;
    const q = state.questions[state.currentIndex];
    if (!q) return;

    state.answeredCurrent = true;
    const isCorrect = selectedIndex === q.correctIndex;
    let earnedPoints = 0;
    let streakBonus = 0;

    if (isCorrect) {
      state.correctCount += 1;
      state.streak += 1;
      if (state.streak > state.bestStreak) {
        state.bestStreak = state.streak;
      }
      if (state.streak >= 2) {
        streakBonus = Math.min((state.streak - 1) * STREAK_STEP_BONUS, MAX_STREAK_BONUS);
      }
      earnedPoints = BASE_POINTS + streakBonus;
      state.score += earnedPoints;
      playCorrectSound(state.streak);
    } else {
      state.streak = 0;
      playWrongSound();
    }

    state.history.push({
      question: q.question,
      category: q.category,
      options: q.options,
      correctIndex: q.correctIndex,
      selectedIndex,
      isCorrect,
      earnedPoints,
      explanation: q.explanation,
      example: q.example || ""
    });

    const buttons = els.optionsGrid.querySelectorAll(".option-btn");
    buttons.forEach((btn, idx) => {
      btn.disabled = true;
      const statusEl = btn.querySelector(".option-status");
      if (idx === q.correctIndex) {
        btn.classList.add("is-correct");
        statusEl.textContent = "✓";
      } else if (idx === selectedIndex && !isCorrect) {
        btn.classList.add("is-wrong");
        statusEl.textContent = "✕";
      } else {
        btn.classList.add("is-muted");
      }
    });

    els.feedbackPanel.classList.remove("hidden", "is-correct", "is-wrong");
    if (isCorrect) {
      els.feedbackPanel.classList.add("is-correct");
      const cheer = RIGHT_CHEERS[state.currentIndex % RIGHT_CHEERS.length];
      els.feedbackBadge.textContent = streakBonus > 0
        ? `🔥 COMBO ${state.streak} câu liên tiếp! Quá cháy!`
        : cheer;
      els.feedbackPoints.textContent = streakBonus > 0
        ? `+${earnedPoints} điểm (+${streakBonus} combo)`
        : `+${earnedPoints} điểm`;
      launchConfetti(streakBonus > 0 ? 36 : 22);
    } else {
      els.feedbackPanel.classList.add("is-wrong");
      const oops = WRONG_CHEERS[state.currentIndex % WRONG_CHEERS.length];
      els.feedbackBadge.textContent = `${oops} ${LETTERS[q.correctIndex]}`;
      els.feedbackPoints.textContent = "+0 điểm";
    }
    els.feedbackExplanation.textContent = q.explanation;

    if (q.example) {
      els.feedbackExample.classList.remove("hidden");
      els.feedbackExampleText.textContent = q.example;
    } else {
      els.feedbackExample.classList.add("hidden");
    }

    updateHud(isCorrect ? `+${earnedPoints}` : "");
    els.nextQuestionBtn.focus({ preventScroll: true });
  }

  function goToNextStep() {
    if (!state.answeredCurrent) return;
    if (state.currentIndex + 1 < state.questions.length) {
      state.currentIndex += 1;
      renderQuestion();
      if (typeof window.scrollTo === "function") {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    } else {
      showResults();
    }
  }

  // Results Screen
  function getRankInfo(accuracy) {
    if (accuracy >= 0.9) {
      return {
        pill: "SIÊU SAO IN 3D",
        title: "Xuất sắc! Em đã làm chủ bí mật của máy in 3D",
        subtitle: "Em nắm siêu chắc từ cách máy tạo hình, vật liệu an toàn đến mẹo in 3D cực hay!"
      };
    }
    if (accuracy >= 0.7) {
      return {
        pill: "NHÀ SÁNG CHẾ TRẺ",
        title: "Quá đỉnh! Em rất am hiểu về máy in 3D",
        subtitle: "Thêm một chút thực hành ngay tại máy nữa là em đã sẵn sàng tự thiết kế đồ 3D rồi!"
      };
    }
    if (accuracy >= 0.45) {
      return {
        pill: "THỢ IN TẬP SỰ TÀI NĂNG",
        title: "Làm tốt lắm! Khởi đầu tuyệt vời với thế giới 3D",
        subtitle: "Em đã khám phá được nhiều kiến thức thú vị — thử chơi lại thêm lượt để phá kỷ lục điểm nhé!"
      };
    }
    return {
      pill: "NHÀ THÁM HIỂM 3D",
      title: "Chào mừng em đến với buổi trải nghiệm Máy in 3D!",
      subtitle: "Mỗi câu hỏi và ví dụ vừa rồi đều rất hữu ích — chơi lại ngay để đạt điểm thật cao nhé!"
    };
  }

  function showResults() {
    stopHintVideoPlayback();
    els.questionView.classList.add("hidden");
    els.resultView.classList.remove("hidden");

    const total = state.questions.length || 1;
    const accuracy = state.correctCount / total;
    const rank = getRankInfo(accuracy);

    els.rankPill.textContent = rank.pill;
    els.resultTitle.textContent = rank.title;
    els.resultSubtitle.textContent = rank.subtitle;
    els.finalScore.textContent = formatNumber(state.score);
    els.finalCorrect.textContent = `${state.correctCount} / ${total}`;
    els.finalBestStreak.textContent = String(state.bestStreak);

    state.scoreSaved = false;
    els.playerNameInput.value = "";
    els.playerNameInput.disabled = false;
    els.saveScoreBtn.disabled = false;
    els.saveScoreBtn.textContent = "Lưu điểm";
    els.saveScoreHint.textContent = "Nhập tên của em để ghi danh trên máy này.";

    const remainingNew = ALL_QUESTIONS.filter((q) => !state.seenIds.has(q.id)).length;
    if (els.poolStatusBanner) {
      els.poolStatusBanner.textContent =
        remainingNew > 0
          ? `Kho ${ALL_QUESTIONS.length} câu hỏi · Còn ${remainingNew} câu mới chưa gặp — bấm "Chơi lượt mới" để bốc ngẫu nhiên bộ câu hỏi khác!`
          : `Em đã khám phá trọn bộ ${ALL_QUESTIONS.length}/${ALL_QUESTIONS.length} câu! Bấm "Chơi lượt mới" để hệ thống xáo trộn ngẫu nhiên lại toàn kho.`;
    }

    els.reviewList.classList.add("hidden");
    els.toggleReviewBtn.textContent = "Xem lại chi tiết đáp án";
    renderReviewList();
    renderResultTowerSvg();
    playFinishSound();
    if (accuracy >= 0.4) {
      launchConfetti(75);
    }
  }

  function renderReviewList() {
    els.reviewList.innerHTML = "";
    state.history.forEach((item, index) => {
      const card = document.createElement("div");
      card.className = `review-item ${item.isCorrect ? "is-right" : "is-wrong"}`;

      const title = document.createElement("p");
      title.className = "review-q";
      title.textContent = `Câu ${index + 1}: ${item.question}`;

      const meta = document.createElement("div");
      meta.className = "review-meta";

      const chosenLine = document.createElement("div");
      chosenLine.innerHTML = item.isCorrect
        ? `<strong>Em chọn:</strong> ${LETTERS[item.selectedIndex]}. ${escapeHtml(item.options[item.selectedIndex])} <span style="color:var(--correct);font-weight:700;">(+${item.earnedPoints}đ)</span>`
        : `<strong>Em chọn:</strong> ${LETTERS[item.selectedIndex]}. ${escapeHtml(item.options[item.selectedIndex])} · <strong>Đáp án đúng:</strong> <span style="color:var(--correct);font-weight:700;">${LETTERS[item.correctIndex]}. ${escapeHtml(item.options[item.correctIndex])}</span>`;

      const expLine = document.createElement("div");
      expLine.textContent = `Giải thích: ${item.explanation}`;

      meta.appendChild(chosenLine);
      meta.appendChild(expLine);

      if (item.example) {
        const exLine = document.createElement("div");
        exLine.innerHTML = `<strong>Ví dụ dễ hiểu:</strong> ${escapeHtml(item.example)}`;
        meta.appendChild(exLine);
      }

      card.appendChild(title);
      card.appendChild(meta);
      els.reviewList.appendChild(card);
    });
  }

  // Leaderboard Storage
  function loadLeaderboard() {
    try {
      const raw = localStorage.getItem(LEADERBOARD_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  function saveLeaderboard(entries) {
    try {
      localStorage.setItem(LEADERBOARD_KEY, JSON.stringify(entries));
    } catch {
      // Ignore storage quota errors
    }
  }

  function renderLeaderboardModal() {
    const entries = loadLeaderboard();
    if (entries.length === 0) {
      els.leaderboardContent.innerHTML = `
        <div class="lb-empty">
          Chưa có lượt chơi nào được lưu.<br />
          Hoàn thành bộ câu hỏi và nhập tên để lên bảng xếp hạng đầu tiên!
        </div>
      `;
      return;
    }

    const list = document.createElement("div");
    list.className = "lb-list";

    entries.forEach((entry, idx) => {
      const row = document.createElement("div");
      row.className = `lb-row ${idx === 0 ? "is-top-1" : ""}`;
      const rankDisplay = idx === 0 ? "🥇" : idx === 1 ? "🥈" : idx === 2 ? "🥉" : String(idx + 1);
      const modeLabel =
        entry.mode === "all"
          ? `${entry.total} câu toàn kho`
          : `${entry.total} câu ngẫu nhiên`;
      row.innerHTML = `
        <div class="lb-rank">${rankDisplay}</div>
        <div>
          <div class="lb-name">${escapeHtml(entry.name)}</div>
          <div class="lb-sub">${modeLabel} · ${escapeHtml(entry.time)}</div>
        </div>
        <div class="lb-correct">${entry.correct}/${entry.total} đúng</div>
        <div class="lb-score">${formatNumber(entry.score)}đ</div>
      `;
      list.appendChild(row);
    });

    els.leaderboardContent.innerHTML = "";
    els.leaderboardContent.appendChild(list);
  }

  // Question Bank / Host Sheet Modal
  function renderBankModal() {
    const showAnswers = els.showBankAnswersToggle.checked;
    const filtered =
      state.bankFilter === "all"
        ? ALL_QUESTIONS
        : ALL_QUESTIONS.filter((q) => q.difficulty === state.bankFilter);

    if (els.bankTitle) {
      els.bankTitle.textContent = `Kho ${ALL_QUESTIONS.length} Câu Hỏi & Ví Dụ Máy In 3D (Đang xem ${filtered.length} câu)`;
    }

    els.bankContent.innerHTML = "";

    filtered.forEach((q) => {
      const item = document.createElement("article");
      item.className = "bank-item";

      const grid = document.createElement("div");
      grid.className = "bank-item-grid";

      const thumb = document.createElement("img");
      thumb.className = "bank-thumb";
      thumb.setAttribute("src", q.hintImage || "");
      thumb.setAttribute("alt", q.hintAlt || q.question);
      thumb.setAttribute("loading", "lazy");

      const content = document.createElement("div");
      const title = document.createElement("p");
      title.className = "bank-q-title";
      title.textContent = `Câu ${q.id} [${q.category} · ${q.difficulty}]: ${q.question}`;

      const ul = document.createElement("ul");
      ul.className = "bank-options";
      q.options.forEach((opt, optIdx) => {
        const li = document.createElement("li");
        const isCorrect = optIdx === q.correctIndex;
        if (showAnswers && isCorrect) {
          li.className = "bank-answer-correct";
        }
        li.textContent = `${LETTERS[optIdx]}. ${opt}${showAnswers && isCorrect ? " ✓" : ""}`;
        ul.appendChild(li);
      });

      content.appendChild(title);
      content.appendChild(ul);

      if (showAnswers) {
        const exp = document.createElement("p");
        exp.className = "bank-exp";
        exp.textContent = `Giải thích: ${q.explanation}`;
        content.appendChild(exp);

        if (q.example) {
          const ex = document.createElement("p");
          ex.className = "bank-example";
          ex.textContent = `Ví dụ dễ hiểu: ${q.example}`;
          content.appendChild(ex);
        }
      }

      grid.appendChild(thumb);
      grid.appendChild(content);
      item.appendChild(grid);
      els.bankContent.appendChild(item);
    });
  }

  // Modal Open / Close Helpers
  function openModal(modalEl) {
    modalEl.classList.remove("hidden");
  }

  function closeModal(modalEl) {
    modalEl.classList.add("hidden");
  }

  function isAnyModalOpen() {
    return (
      !els.leaderboardModal.classList.contains("hidden") ||
      !els.bankModal.classList.contains("hidden") ||
      !els.imageLightboxModal.classList.contains("hidden")
    );
  }

  // Start / Restart Quiz (luôn bốc & xáo ngẫu nhiên không lặp câu vừa làm)
  function startNewGame({ mode = state.mode } = {}) {
    state.mode = mode;
    state.questions = buildSessionQuestions(mode);
    state.currentIndex = 0;
    state.score = 0;
    state.correctCount = 0;
    state.streak = 0;
    state.bestStreak = 0;
    state.answeredCurrent = false;
    state.history = [];
    state.scoreSaved = false;

    if (els.brandPoolTag) {
      els.brandPoolTag.textContent = `KHO ${ALL_QUESTIONS.length} CÂU NGẪU NHIÊN · CẤP 2`;
    }
    if (els.modeAllBtn) {
      els.modeAllBtn.textContent = `${ALL_QUESTIONS.length} câu`;
    }
    els.mode10Btn.classList.toggle("is-active", mode === "10");
    els.mode15Btn.classList.toggle("is-active", mode === "15");
    els.modeAllBtn.classList.toggle("is-active", mode === "all");

    renderQuestion();
  }

  // Event Listeners
  els.mode10Btn.addEventListener("click", () => startNewGame({ mode: "10" }));
  els.mode15Btn.addEventListener("click", () => startNewGame({ mode: "15" }));
  els.modeAllBtn.addEventListener("click", () => startNewGame({ mode: "all" }));

  els.restartTopBtn.addEventListener("click", () => {
    startNewGame({ mode: state.mode });
  });

  els.toggleHintMediaBtn.addEventListener("click", () => {
    state.hintVisible = !state.hintVisible;
    syncHintVisibility();
  });

  els.hintTabImage.addEventListener("click", () => activateHintTab("image"));
  els.hintTabVideo.addEventListener("click", () => activateHintTab("video"));

  if (els.simPlayPauseBtn) {
    els.simPlayPauseBtn.addEventListener("click", () => {
      if (simPlayer) simPlayer.toggle();
    });
  }

  if (els.simReplayBtn) {
    els.simReplayBtn.addEventListener("click", () => {
      if (simPlayer) simPlayer.replay();
    });
  }

  els.hintZoomBtn.addEventListener("click", () => {
    const q = state.questions[state.currentIndex];
    if (!q || !q.hintImage) return;
    els.lightboxImg.setAttribute("src", q.hintImage);
    els.lightboxImg.setAttribute("alt", q.hintAlt || q.question);
    els.lightboxCaption.textContent = q.hintCaption || "";
    openModal(els.imageLightboxModal);
  });

  els.nextQuestionBtn.addEventListener("click", goToNextStep);

  els.playAgainShuffleBtn.addEventListener("click", () => {
    startNewGame({ mode: state.mode });
  });

  els.toggleReviewBtn.addEventListener("click", () => {
    const willShow = els.reviewList.classList.contains("hidden");
    els.reviewList.classList.toggle("hidden", !willShow);
    els.toggleReviewBtn.textContent = willShow ? "Ẩn chi tiết đáp án" : "Xem lại chi tiết đáp án";
  });

  els.saveScoreForm.addEventListener("submit", (e) => {
    e.preventDefault();
    if (state.scoreSaved) return;
    const name = els.playerNameInput.value.trim();
    if (!name) {
      els.playerNameInput.focus();
      els.saveScoreHint.textContent = "Em hãy nhập tên trước khi lưu nhé!";
      return;
    }

    const now = new Date();
    const timeLabel = `${pad2(now.getHours())}:${pad2(now.getMinutes())}`;
    const entryId = Date.now() + Math.random();
    const entries = loadLeaderboard();
    entries.push({
      id: entryId,
      name,
      score: state.score,
      correct: state.correctCount,
      total: state.questions.length,
      mode: state.mode,
      time: timeLabel
    });

    entries.sort((a, b) => b.score - a.score || b.correct - a.correct);
    const trimmed = entries.slice(0, 30);
    saveLeaderboard(trimmed);

    const rankPos = trimmed.findIndex((item) => item.id === entryId) + 1;

    state.scoreSaved = true;
    els.playerNameInput.disabled = true;
    els.saveScoreBtn.disabled = true;
    els.saveScoreBtn.textContent = "Đã lưu ✓";
    els.saveScoreHint.textContent = `Tuyệt vời! Em đang tạm xếp hạng #${rankPos} trong buổi trải nghiệm.`;
  });

  els.soundToggleBtn.addEventListener("click", () => {
    state.soundEnabled = !state.soundEnabled;
    els.soundToggleBtn.setAttribute("aria-pressed", String(state.soundEnabled));
    els.soundOnIcon.classList.toggle("hidden", !state.soundEnabled);
    els.soundOffIcon.classList.toggle("hidden", state.soundEnabled);
  });

  els.openLeaderboardBtn.addEventListener("click", () => {
    renderLeaderboardModal();
    openModal(els.leaderboardModal);
  });

  els.openLeaderboardFromResultBtn.addEventListener("click", () => {
    renderLeaderboardModal();
    openModal(els.leaderboardModal);
  });

  els.clearLeaderboardBtn.addEventListener("click", () => {
    const entries = loadLeaderboard();
    if (entries.length === 0) return;
    if (window.confirm("Bạn có chắc muốn xóa toàn bộ bảng xếp hạng trên thiết bị này?")) {
      saveLeaderboard([]);
      renderLeaderboardModal();
    }
  });

  els.openBankBtn.addEventListener("click", () => {
    renderBankModal();
    openModal(els.bankModal);
  });

  els.showBankAnswersToggle.addEventListener("change", renderBankModal);
  if (els.bankFilterGroup) {
    els.bankFilterGroup.addEventListener("click", (e) => {
      const btn = e.target.closest ? e.target.closest(".bank-filter-btn") : null;
      if (!btn) return;
      state.bankFilter = btn.dataset.filter || "all";
      els.bankFilterGroup.querySelectorAll(".bank-filter-btn").forEach((b) => {
        b.classList.toggle("is-active", b === btn);
      });
      renderBankModal();
    });
  }
  els.printBankBtn.addEventListener("click", () => window.print());

  document.querySelectorAll("[data-close-modal]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const targetId = btn.getAttribute("data-close-modal");
      const target = document.getElementById(targetId);
      if (target) closeModal(target);
    });
  });

  [els.leaderboardModal, els.bankModal, els.imageLightboxModal].forEach((backdrop) => {
    backdrop.addEventListener("click", (e) => {
      if (e.target === backdrop) closeModal(backdrop);
    });
  });

  // Keyboard shortcuts (for laptop / Bluetooth keyboard on iPad)
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && isAnyModalOpen()) {
      closeModal(els.leaderboardModal);
      closeModal(els.bankModal);
      closeModal(els.imageLightboxModal);
      return;
    }

    if (isAnyModalOpen()) return;
    const tag = document.activeElement?.tagName;
    if (tag === "INPUT" || tag === "TEXTAREA") return;
    if (els.questionView.classList.contains("hidden")) return;

    const key = e.key.toUpperCase();
    if (!state.answeredCurrent) {
      const map = { "1": 0, "2": 1, "3": 2, "4": 3, A: 0, B: 1, C: 2, D: 3 };
      if (key in map) {
        e.preventDefault();
        handleAnswer(map[key]);
      }
    } else if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      goToNextStep();
    }
  });

  // Init — Mặc định 10 câu ngẫu nhiên từ kho 40 câu (bấm Đổi câu mới hoặc Chơi lại sẽ bốc bộ mới!)
  startNewGame({ mode: "10" });
})();
