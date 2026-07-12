// ==========================================================================
// 1. Custom cursor
// ==========================================================================
const cursorOuter = document.querySelector('.custom-cursor');
const cursorDot = document.querySelector('.custom-cursor-dot');
if (cursorOuter && cursorDot) {
    let mouseX = 0, mouseY = 0, outerX = 0, outerY = 0;
    const speedFactor = 0.15;

    window.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        cursorDot.style.left = mouseX + 'px';
        cursorDot.style.top = mouseY + 'px';
    });

    function renderCursorTrail() {
        outerX += (mouseX - outerX) * speedFactor;
        outerY += (mouseY - outerY) * speedFactor;
        cursorOuter.style.left = outerX + 'px';
        cursorOuter.style.top = outerY + 'px';
        requestAnimationFrame(renderCursorTrail);
    }
    requestAnimationFrame(renderCursorTrail);

    function updateHoverTargets() {
        const targets = document.querySelectorAll('a, button, .card, .logo, .tab-btn, .status-toggle, .survey-btn, .copy-btn, .game-card, .script-item-head, .faq-q, .team-card');
        targets.forEach(el => {
            el.addEventListener('mouseenter', () => cursorOuter.classList.add('cursor-hover'));
            el.addEventListener('mouseleave', () => cursorOuter.classList.remove('cursor-hover'));
        });
    }
    updateHoverTargets();

    window.addEventListener('mousedown', () => cursorOuter.classList.add('cursor-click'));
    window.addEventListener('mouseup', () => cursorOuter.classList.remove('cursor-click'));
}

// ==========================================================================
// 2. Filter tab system (used on home + games + scripts pages)
// ==========================================================================
const tabBtns = document.querySelectorAll('.tab-navigation .tab-btn');
if (tabBtns.length) {
    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            tabBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            const targetTab = btn.getAttribute('data-tab');
            const items = document.querySelectorAll('[data-category]');
            items.forEach(item => {
                if (targetTab === 'all' || item.getAttribute('data-category') === targetTab) {
                    item.style.display = '';
                } else {
                    item.style.display = 'none';
                }
            });
        });
    });
}

// ==========================================================================
// 3. Live server status toggle
// ==========================================================================
const statusToggle = document.getElementById('statusToggle');
if (statusToggle) {
    const statusDot = document.getElementById('statusDot');
    const statusText = document.getElementById('statusText');
    let isOnline = true;
    statusToggle.addEventListener('click', () => {
        isOnline = !isOnline;
        if (isOnline) {
            statusDot.classList.remove('maintenance');
            statusText.innerText = 'Network: Online';
        } else {
            statusDot.classList.add('maintenance');
            statusText.innerText = 'Network: Maintenance';
        }
    });
}

// ==========================================================================
// 4. Copy-to-clipboard for any .copy-btn with a data-target code id
// ==========================================================================
document.querySelectorAll('.copy-btn').forEach(copyBtn => {
    copyBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        const targetId = copyBtn.getAttribute('data-target');
        const codeBlock = targetId ? document.getElementById(targetId) : document.getElementById('luaCodeBlock');
        if (!codeBlock) return;
        navigator.clipboard.writeText(codeBlock.innerText).then(() => {
            const label = copyBtn.querySelector('span');
            const original = label ? label.innerText : '';
            copyBtn.classList.add('copied');
            if (label) label.innerText = 'Copied!';
            setTimeout(() => {
                copyBtn.classList.remove('copied');
                if (label) label.innerText = original;
            }, 1800);
        });
    });
});

// ==========================================================================
// 5. Feedback survey selection
// ==========================================================================
const surveyBtns = document.querySelectorAll('.survey-btn');
surveyBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        surveyBtns.forEach(b => b.classList.remove('selected'));
        btn.classList.add('selected');
    });
});

// ==========================================================================
// 6. Changelog modal
// ==========================================================================
const modal = document.getElementById('changelogModal');
const openChangelogBtn = document.getElementById('openChangelog');
const closeChangelogBtn = document.getElementById('closeChangelog');
if (modal && openChangelogBtn) {
    openChangelogBtn.addEventListener('click', () => modal.classList.add('open'));
    closeChangelogBtn.addEventListener('click', () => modal.classList.remove('open'));
    window.addEventListener('click', (e) => { if (e.target === modal) modal.classList.remove('open'); });
}

// ==========================================================================
// 7. Scroll to top button
// ==========================================================================
const scrollTopBtn = document.getElementById('scrollTop');
if (scrollTopBtn) {
    window.addEventListener('scroll', () => {
        scrollTopBtn.classList.toggle('visible', window.scrollY > 300);
    });
    scrollTopBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}

// ==========================================================================
// 8. Mobile nav toggle
// ==========================================================================
const navToggle = document.getElementById('navToggle');
const mainNav = document.querySelector('.main-nav');
if (navToggle && mainNav) {
    navToggle.addEventListener('click', () => {
        const isOpen = mainNav.classList.toggle('mobile-open');
        navToggle.innerHTML = isOpen ? '<i class="fa-solid fa-xmark"></i>' : '<i class="fa-solid fa-bars"></i>';
    });
}

// ==========================================================================
// 9. Script accordion (scripts.html)
// ==========================================================================
document.querySelectorAll('.script-item-head').forEach(head => {
    head.addEventListener('click', () => {
        head.closest('.script-item').classList.toggle('open');
    });
});

// ==========================================================================
// 10. Script search filter (scripts.html)
// ==========================================================================
const scriptSearch = document.getElementById('scriptSearch');
if (scriptSearch) {
    scriptSearch.addEventListener('input', () => {
        const q = scriptSearch.value.toLowerCase();
        document.querySelectorAll('.script-item').forEach(item => {
            const text = item.innerText.toLowerCase();
            item.style.display = text.includes(q) ? '' : 'none';
        });
    });
}

// ==========================================================================
// 11. FAQ accordion
// ==========================================================================
document.querySelectorAll('.faq-q').forEach(q => {
    q.addEventListener('click', () => {
        q.closest('.faq-item').classList.toggle('open');
    });
});

// ==========================================================================
// 12. Animated stat count-up (home page)
// ==========================================================================
document.querySelectorAll('[data-countup]').forEach(el => {
    const target = parseInt(el.getAttribute('data-countup'), 10);
    const suffix = el.getAttribute('data-suffix') || '';
    let current = 0;
    const step = Math.max(1, Math.ceil(target / 60));
    const timer = setInterval(() => {
        current += step;
        if (current >= target) {
            current = target;
            clearInterval(timer);
        }
        el.innerText = current.toLocaleString() + suffix;
    }, 25);
});
