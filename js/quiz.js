/**
 * Interactive Spotter Quiz Engine (10 Random Questions from 50-Question Bank)
 * - Strict zero-indexed answer validation + option shuffling
 * - No immediate session repeats via sessionStorage
 * - Clear Red/Green feedback + question-specific explanations
 * - End-of-quiz summary, weak category breakdown, and Retry Missed loop
 */

(function () {
  const SESSION_STORAGE_KEY = 'df-quiz-prev-ids';
  const SESSION_SIZE = 10;
  const LETTERS = ['A', 'B', 'C', 'D'];

  const state = {
    questions: [],
    currentIndex: 0,
    score: 0,
    answeredCurrent: false,
    missedQuestions: [],
    categoryStats: {}, // { [category]: { total: 0, correct: 0 } }
    isRetryMode: false
  };

  function shuffleArray(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = copy[i];
      copy[i] = copy[j];
      copy[j] = tmp;
    }
    return copy;
  }

  function prepareQuestion(rawQuestion) {
    const taggedOptions = rawQuestion.options.map((optText, idx) => ({
      text: optText,
      isCorrect: idx === rawQuestion.correctIndex
    }));
    const shuffledOptions = shuffleArray(taggedOptions);
    const shuffledCorrectIndex = shuffledOptions.findIndex(o => o.isCorrect);

    return {
      ...rawQuestion,
      shuffledOptions,
      shuffledCorrectIndex
    };
  }

  function getPreviousIds() {
    try {
      const raw = sessionStorage.getItem(SESSION_STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch (e) {
      return [];
    }
  }

  function saveCurrentIds(ids) {
    try {
      sessionStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(ids));
    } catch (e) {}
  }

  function selectSessionQuestions(count) {
    const bank = Array.isArray(window.QUIZ_QUESTION_BANK) ? window.QUIZ_QUESTION_BANK : [];
    if (bank.length === 0) return [];

    const prevIds = new Set(getPreviousIds());
    let pool = bank.filter(q => !prevIds.has(q.id));
    if (pool.length < count) {
      pool = bank.slice();
    }

    const picked = shuffleArray(pool).slice(0, Math.min(count, pool.length));
    saveCurrentIds(picked.map(q => q.id));
    return picked.map(prepareQuestion);
  }

  function startQuizSession(customQuestions, isRetry = false) {
    const selected = Array.isArray(customQuestions) && customQuestions.length > 0
      ? customQuestions.map(q => prepareQuestion({
          id: q.id,
          category: q.category,
          question: q.question,
          options: q.options,
          correctIndex: q.correctIndex,
          explanation: q.explanation
        }))
      : selectSessionQuestions(SESSION_SIZE);

    state.questions = selected;
    state.currentIndex = 0;
    state.score = 0;
    state.answeredCurrent = false;
    state.missedQuestions = [];
    state.categoryStats = {};
    state.isRetryMode = isRetry;

    const activeView = document.getElementById('quizActiveView');
    const summaryView = document.getElementById('quizSummaryView');
    if (activeView) activeView.classList.remove('hidden');
    if (summaryView) summaryView.classList.add('hidden');

    renderCurrentQuestion();
  }

  function renderCurrentQuestion() {
    const total = state.questions.length;
    const q = state.questions[state.currentIndex];
    if (!q) return;

    state.answeredCurrent = false;

    const progressLabel = document.getElementById('quizProgressLabel');
    const scoreBadge = document.getElementById('quizScoreBadge');
    const progressBar = document.getElementById('quizProgressBar');
    const categoryBadge = document.getElementById('quizCategoryBadge');
    const modeBadge = document.getElementById('quizModeBadge');
    const questionText = document.getElementById('quizQuestionText');
    const optionsContainer = document.getElementById('quizOptionsContainer');
    const explanationBox = document.getElementById('quizExplanationBox');
    const nextBtn = document.getElementById('quizNextBtn');

    if (progressLabel) {
      progressLabel.innerText = `Question ${state.currentIndex + 1} of ${total}`;
    }
    if (scoreBadge) {
      scoreBadge.innerText = `Score: ${state.score} / ${total}`;
    }
    if (progressBar) {
      const pct = Math.round(((state.currentIndex + 1) / total) * 100);
      progressBar.style.width = `${pct}%`;
    }
    if (categoryBadge) {
      categoryBadge.innerText = q.category;
    }
    if (modeBadge) {
      modeBadge.classList.toggle('hidden', !state.isRetryMode);
    }
    if (questionText) {
      questionText.innerText = q.question;
    }

    if (explanationBox) {
      explanationBox.classList.add('hidden');
      explanationBox.innerHTML = '';
    }
    if (nextBtn) {
      nextBtn.classList.add('hidden');
      nextBtn.innerText = state.currentIndex + 1 === total ? 'View Final Results →' : 'Next Question →';
    }

    if (optionsContainer) {
      optionsContainer.innerHTML = '';
      q.shuffledOptions.forEach((opt, idx) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.dataset.optionIndex = String(idx);
        btn.className = 'quiz-opt w-full text-left px-3.5 py-2.5 rounded-lg text-xs flex items-center justify-between gap-3';
        btn.onclick = () => handleOptionSelect(idx);

        const leftSpan = document.createElement('span');
        leftSpan.className = 'flex items-start gap-2.5 leading-relaxed';

        const letterSpan = document.createElement('span');
        letterSpan.className = 'quiz-opt-letter font-mono font-semibold shrink-0 px-1.5 py-0.5 rounded text-[11px]';
        letterSpan.innerText = LETTERS[idx] || String(idx + 1);

        const textSpan = document.createElement('span');
        textSpan.innerText = opt.text;

        leftSpan.appendChild(letterSpan);
        leftSpan.appendChild(textSpan);

        const badgeSpan = document.createElement('span');
        badgeSpan.className = 'quiz-opt-badge hidden shrink-0 w-5 h-5 rounded-full items-center justify-center text-[11px] font-bold';

        btn.appendChild(leftSpan);
        btn.appendChild(badgeSpan);
        optionsContainer.appendChild(btn);
      });
    }
  }

  function handleOptionSelect(selectedIndex) {
    if (state.answeredCurrent) return;
    state.answeredCurrent = true;

    const q = state.questions[state.currentIndex];
    const total = state.questions.length;
    const isCorrect = selectedIndex === q.shuffledCorrectIndex;

    if (!state.categoryStats[q.category]) {
      state.categoryStats[q.category] = { total: 0, correct: 0 };
    }
    state.categoryStats[q.category].total += 1;

    if (isCorrect) {
      state.score += 1;
      state.categoryStats[q.category].correct += 1;
    } else {
      state.missedQuestions.push(q);
    }

    const scoreBadge = document.getElementById('quizScoreBadge');
    if (scoreBadge) {
      scoreBadge.innerText = `Score: ${state.score} / ${total}`;
    }

    const optionsContainer = document.getElementById('quizOptionsContainer');
    if (optionsContainer) {
      const buttons = optionsContainer.querySelectorAll('button');
      buttons.forEach((btn) => {
        btn.disabled = true;
        const idx = Number(btn.dataset.optionIndex);
        const badge = btn.querySelector('.quiz-opt-badge');

        if (idx === q.shuffledCorrectIndex) {
          btn.classList.add('quiz-opt-correct');
          if (badge) {
            badge.classList.remove('hidden');
            badge.classList.add('flex');
            badge.innerText = '✓';
          }
        } else if (idx === selectedIndex && !isCorrect) {
          btn.classList.add('quiz-opt-wrong');
          if (badge) {
            badge.classList.remove('hidden');
            badge.classList.add('flex');
            badge.innerText = '✕';
          }
        } else {
          btn.classList.add('quiz-opt-dim');
        }
      });
    }

    const explanationBox = document.getElementById('quizExplanationBox');
    if (explanationBox) {
      explanationBox.className = `text-xs p-3.5 rounded-lg border space-y-1 ${isCorrect ? 'status-safe' : 'status-danger'}`;
      explanationBox.innerHTML = `
        <div class="font-semibold">${isCorrect ? '✓ Correct' : '✕ Not quite — review the correct answer highlighted above'}</div>
        <p class="leading-relaxed opacity-95" style="color: var(--text-primary);">${escapeHtml(q.explanation)}</p>
      `;
    }

    const nextBtn = document.getElementById('quizNextBtn');
    if (nextBtn) {
      nextBtn.classList.remove('hidden');
    }
  }

  function nextQuestion() {
    if (!state.answeredCurrent) return;

    if (state.currentIndex + 1 < state.questions.length) {
      state.currentIndex += 1;
      renderCurrentQuestion();
    } else {
      renderSummary();
    }
  }

  function renderSummary() {
    const activeView = document.getElementById('quizActiveView');
    const summaryView = document.getElementById('quizSummaryView');
    if (activeView) activeView.classList.add('hidden');
    if (summaryView) summaryView.classList.remove('hidden');

    const total = state.questions.length;
    const accuracy = total > 0 ? Math.round((state.score / total) * 100) : 0;

    const finalScoreEl = document.getElementById('quizFinalScore');
    const accuracyEl = document.getElementById('quizFinalAccuracy');
    const summaryPill = document.getElementById('quizSummaryPill');
    const summaryBar = document.getElementById('quizSummaryBar');
    const categoryBox = document.getElementById('quizCategoryBreakdown');
    const weakNote = document.getElementById('quizWeakAreaNote');
    const retryBtn = document.getElementById('quizRetryMissedBtn');

    if (finalScoreEl) finalScoreEl.innerText = `${state.score} / ${total}`;
    if (accuracyEl) accuracyEl.innerText = `${accuracy}%`;

    let badgeClass = 'status-warn';
    let badgeText = 'Good Progress — Review Missed Cues';
    let barColor = 'var(--status-warn)';

    if (accuracy >= 80) {
      badgeClass = 'status-safe';
      badgeText = 'Strong Forensic Awareness';
      barColor = 'var(--status-safe)';
    } else if (accuracy < 50) {
      badgeClass = 'status-danger';
      badgeText = 'Needs Further Practice';
      barColor = 'var(--status-danger)';
    }

    if (summaryPill) {
      summaryPill.className = `inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-full border ${badgeClass}`;
      summaryPill.innerText = badgeText;
    }
    if (summaryBar) {
      summaryBar.style.width = `${accuracy}%`;
      summaryBar.style.backgroundColor = barColor;
    }

    // Category Breakdown & Weak Categories
    const weakCategories = [];
    if (categoryBox) {
      categoryBox.innerHTML = '';
      Object.entries(state.categoryStats).forEach(([cat, stats]) => {
        const catPct = Math.round((stats.correct / stats.total) * 100);
        if (stats.correct < stats.total) {
          weakCategories.push(cat);
        }

        const row = document.createElement('div');
        row.className = 'flex items-center justify-between text-xs py-1.5 border-b last:border-b-0';
        row.style.borderColor = 'var(--border-subtle)';
        row.innerHTML = `
          <span class="font-medium text-primary">${escapeHtml(cat)}</span>
          <span class="mono font-semibold ${catPct === 100 ? 'text-primary' : ''}" style="color: ${catPct === 100 ? 'var(--status-safe)' : (catPct >= 50 ? 'var(--status-warn)' : 'var(--status-danger)')};">
            ${stats.correct}/${stats.total} (${catPct}%)
          </span>
        `;
        categoryBox.appendChild(row);
      });
    }

    if (weakNote) {
      if (weakCategories.length > 0) {
        weakNote.className = 'text-xs p-3 rounded-lg border status-warn';
        weakNote.innerText = `Recommended focus areas: ${weakCategories.join(', ')}.`;
      } else {
        weakNote.className = 'text-xs p-3 rounded-lg border status-safe';
        weakNote.innerText = 'Perfect score across every tested forensic category in this round.';
      }
    }

    if (retryBtn) {
      if (state.missedQuestions.length > 0) {
        retryBtn.classList.remove('hidden');
        retryBtn.innerText = `Retry Missed Questions (${state.missedQuestions.length})`;
      } else {
        retryBtn.classList.add('hidden');
      }
    }
  }

  function retryMissedQuestions() {
    if (state.missedQuestions.length === 0) return;
    startQuizSession(state.missedQuestions, true);
  }

  function startFreshQuiz() {
    startQuizSession(null, false);
  }

  function escapeHtml(str) {
    const div = document.createElement('div');
    div.textContent = str;
    return div.innerHTML;
  }

  // Expose clean controller API globally
  window.SpotterQuiz = {
    init: () => startQuizSession(null, false),
    next: nextQuestion,
    retryMissed: retryMissedQuestions,
    startFresh: startFreshQuiz
  };

  document.addEventListener('DOMContentLoaded', () => {
    window.SpotterQuiz.init();
  });
})();
