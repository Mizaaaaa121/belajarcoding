import './style.css';
import { getAllMateri, getMateriById } from './registry.js';
import { loadProgress, resetProgress } from './state.js';
import { pengenalanKode } from './data/pengenalan-kode.js';
import { uiStyles } from './data/ui-styles.js';
import { renderNavbar, bindNavbarEvents, updateNavbarState } from './components/navbar.js';
import { renderLanding, bindLandingEvents } from './components/landing.js';
import { renderPlayground, bindPlaygroundEvents } from './components/playground.js';
import { renderPengenalan, bindPengenalanEvents } from './components/pengenalan.js';
import { renderUiStyles, bindUiStylesEvents } from './components/ui-styles.js';
import { showNpcToast, hideNpcToast, showReturningWelcome } from './components/npc-toast.js';
import { hasVisitedBefore, startTutorialTour, stopTutorialTour } from './components/tutorial-tour.js';

const app = document.querySelector('#app');

const viewState = {
  view: 'landing', // 'landing' | 'playground' | 'pengenalan' | 'ui-styles'
  previousView: 'landing',
  activeMateriId: null,
  activeLessonIndex: 0,
  activeUiStyle: 'default',
  showResetConfirm: false,
};

function renderResetModal() {
  if (!viewState.showResetConfirm) return '';
  return `
    <div class="fixed inset-0 z-50 flex items-center justify-center bg-ink/45 p-4">
      <div class="tactile-card w-full max-w-sm rounded-lg bg-white p-6">
        <span class="font-mono text-xs font-bold uppercase tracking-wider text-terracotta">
          Konfirmasi
        </span>
        <h3 class="mt-1 font-display text-xl font-bold text-ink">
          Reset semua progres?
        </h3>
        <p class="mt-2 text-sm leading-relaxed text-ink-muted">
          Semua Poin XP dan catatan bab yang sudah selesai bakal dihapus dari browser ini.
        </p>
        <div class="mt-5 flex justify-end gap-2.5">
          <button
            type="button"
            data-action="cancel-reset"
            class="tactile-btn rounded-md bg-paper-warm px-4 py-2 text-xs font-bold text-ink cursor-pointer"
          >
            Batal
          </button>
          <button
            type="button"
            data-action="confirm-reset"
            class="tactile-btn rounded-md bg-terracotta px-4 py-2 text-xs font-bold text-paper cursor-pointer"
          >
            Ya, Reset
          </button>
        </div>
      </div>
    </div>
  `;
}

function renderNavbarOnly() {
  const navContainer = app.querySelector('#bsn-navbar-slot');
  if (!navContainer) return;
  const progress = loadProgress();

  if (navContainer.querySelector('#nav-sliding-underline')) {
    updateNavbarState(navContainer, progress, viewState.view);
    return;
  }

  navContainer.innerHTML = renderNavbar(progress, viewState.view);
  bindNavbarEvents(navContainer, {
    onGoHome: () => {
      viewState.activeUiStyle = 'default';
      viewState.view = 'landing';
      viewState.activeMateriId = null;
      renderApp();

if (viewState.view === 'landing') {
  if (hasVisitedBefore()) {
    showReturningWelcome();
  } else {
    startTutorialTour();
  }
}
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    onOpenPengenalan: () => {
      viewState.activeUiStyle = 'default';
      viewState.view = 'pengenalan';
      viewState.activeMateriId = null;
      renderApp();

if (viewState.view === 'landing') {
  if (hasVisitedBefore()) {
    showReturningWelcome();
  } else {
    startTutorialTour();
  }
}
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    onOpenUiStyles: () => {
      viewState.activeUiStyle = 'default';
      viewState.view = 'ui-styles';
      viewState.activeMateriId = null;
      renderApp();

if (viewState.view === 'landing') {
  if (hasVisitedBefore()) {
    showReturningWelcome();
  } else {
    startTutorialTour();
  }
}
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    onResetProgress: () => {
      viewState.showResetConfirm = true;
      renderModalSlot();
    },
  });
  updateNavbarState(navContainer, progress, viewState.view);
}

function renderModalSlot() {
  const modalSlot = app.querySelector('#bsn-modal-slot');
  if (!modalSlot) return;
  modalSlot.innerHTML = renderResetModal();

  modalSlot.querySelector('[data-action="cancel-reset"]')?.addEventListener('click', () => {
    viewState.showResetConfirm = false;
    renderModalSlot();
  });

  modalSlot.querySelector('[data-action="confirm-reset"]')?.addEventListener('click', () => {
    resetProgress();
    viewState.showResetConfirm = false;
    viewState.view = 'landing';
    viewState.activeMateriId = null;
    renderApp();

if (viewState.view === 'landing') {
  if (hasVisitedBefore()) {
    showReturningWelcome();
  } else {
    startTutorialTour();
  }
}
  });
}

function renderApp() {
  hideNpcToast();
  stopTutorialTour();
  const prevView = viewState.previousView;
  viewState.previousView = viewState.view;

  document.body.classList.toggle('theme-clay', viewState.view === 'pengenalan');

  const progress = loadProgress();
  const materiList = getAllMateri();

  let mainHtml = '';
  let activeMateri = null;

  if (viewState.view === 'playground' && viewState.activeMateriId) {
    activeMateri = getMateriById(viewState.activeMateriId);
    if (activeMateri) {
      mainHtml = renderPlayground(activeMateri, viewState.activeLessonIndex);
    } else {
      viewState.view = 'landing';
    }
  } else if (viewState.view === 'pengenalan') {
    mainHtml = renderPengenalan(pengenalanKode);
  } else if (viewState.view === 'ui-styles') {
    mainHtml = renderUiStyles(uiStyles, viewState.activeUiStyle);
  }

  if (viewState.view === 'landing') {
    mainHtml = renderLanding(materiList, progress);
  }

  let slideClass = '';
  if (prevView !== viewState.view) {
    if (viewState.view === 'pengenalan') {
      slideClass = 'animate-sheet-up';
    } else if (prevView === 'pengenalan' && viewState.view === 'landing') {
      slideClass = 'animate-sheet-down';
    }
  }

  if (!app.querySelector('#bsn-navbar-slot')) {
    app.innerHTML = `
      <div id="bsn-navbar-slot"></div>
      <div id="bsn-main-slot"></div>
      <div id="bsn-modal-slot"></div>
    `;
  }

  const mainSlot = app.querySelector('#bsn-main-slot');
  mainSlot.className = slideClass;
  mainSlot.innerHTML = mainHtml;

  renderNavbarOnly();
  renderModalSlot();
  if (viewState.view === 'landing') {
    bindLandingEvents(mainSlot, {
      onSelectMateri: (materiId) => {
        viewState.view = 'playground';
        viewState.activeMateriId = materiId;
        viewState.activeLessonIndex = 0;
        renderApp();

if (viewState.view === 'landing') {
  if (hasVisitedBefore()) {
    showReturningWelcome();
  } else {
    startTutorialTour();
  }
}
        window.scrollTo({ top: 0, behavior: 'smooth' });
      },
      onOpenPengenalan: () => {
        viewState.view = 'pengenalan';
        viewState.activeMateriId = null;
        renderApp();

if (viewState.view === 'landing') {
  if (hasVisitedBefore()) {
    showReturningWelcome();
  } else {
    startTutorialTour();
  }
}
        window.scrollTo({ top: 0, behavior: 'smooth' });
      },
    });
  } else if (viewState.view === 'pengenalan') {
    bindPengenalanEvents(mainSlot, pengenalanKode, {
      onBackHome: () => {
        viewState.view = 'landing';
        viewState.activeMateriId = null;
        renderApp();

if (viewState.view === 'landing') {
  if (hasVisitedBefore()) {
    showReturningWelcome();
  } else {
    startTutorialTour();
  }
}
        window.scrollTo({ top: 0, behavior: 'smooth' });
      },
    });
  } else if (viewState.view === 'ui-styles') {
    bindUiStylesEvents(mainSlot, uiStyles, {
      onBackHome: () => {
        viewState.activeUiStyle = 'default';
        viewState.view = 'landing';
        viewState.activeMateriId = null;
        renderApp();

if (viewState.view === 'landing') {
  if (hasVisitedBefore()) {
    showReturningWelcome();
  } else {
    startTutorialTour();
  }
}
        window.scrollTo({ top: 0, behavior: 'smooth' });
      },
      onStyleChange: (styleId) => {
        viewState.activeUiStyle = styleId;
      },
    });
  } else if (viewState.view === 'playground' && activeMateri) {
    bindPlaygroundEvents(mainSlot, activeMateri, viewState.activeLessonIndex, {
      onBackHome: () => {
        viewState.view = 'landing';
        viewState.activeMateriId = null;
        renderApp();

if (viewState.view === 'landing') {
  if (hasVisitedBefore()) {
    showReturningWelcome();
  } else {
    startTutorialTour();
  }
}
        window.scrollTo({ top: 0, behavior: 'smooth' });
      },
      onSelectLesson: (idx) => {
        viewState.activeLessonIndex = idx;
        renderApp();

if (viewState.view === 'landing') {
  if (hasVisitedBefore()) {
    showReturningWelcome();
  } else {
    startTutorialTour();
  }
}
      },
      onProgressUpdated: (info) => {
        renderNavbarOnly();
        if (info?.materiJustCompleted && info?.materi) {
          showNpcToast({
            tagLabel: info.materi.trackLabel || info.materi.tagLabel,
            title: info.materi.title,
            track: info.materi.track,
          });
        }
      },
    });
  }
}

renderApp();

if (viewState.view === 'landing') {
  if (hasVisitedBefore()) {
    showReturningWelcome();
  } else {
    startTutorialTour();
  }
}
