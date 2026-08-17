document.addEventListener('DOMContentLoaded', function() {
    initializeExpandableMenus();
    initializeNavigation();
    initializeSidebarCollapse();
    initializeSidebarMiniLogo();
    initializeThemeToggle();
    initializeDateTime();
    initializeTimer();
    animateCharts();
});

function initializeSidebarMiniLogo() {
    const miniLogo = document.querySelector('.sidebar-mini-logo');
    const sidebar = document.getElementById('sidebar');
    const collapseBtn = document.getElementById('sidebarCollapseBtn');

    if (miniLogo && sidebar) {
        miniLogo.addEventListener('click', function(e) {
            e.preventDefault();
            if (window.innerWidth <= 768) {
                sidebar.classList.remove('active');
            } else {
                if (sidebar.classList.contains('collapsed')) {
                    sidebar.classList.remove('collapsed');
                    const icon = collapseBtn ? collapseBtn.querySelector('i') : null;
                    if (icon) {
                        icon.classList.remove('ri-arrow-right-s-line');
                        icon.classList.add('ri-arrow-left-s-line');
                    }
                }
            }
            const dashboardItem = document.querySelector('.nav-item[data-page="dashboard"]');
            if (dashboardItem) {
                document.querySelectorAll('.nav-item.active, .nav-subitem.active').forEach(el => {
                    el.classList.remove('active');
                });
                dashboardItem.classList.add('active');
                showPage('dashboard');
            }
        });
    }
}

function initializeExpandableMenus() {
    const toggleItems = document.querySelectorAll('.nav-item-toggle');

    toggleItems.forEach(item => {
        item.addEventListener('click', function(e) {
            e.preventDefault();
            const toggleName = this.getAttribute('data-toggle');
            const parent = this.closest('.nav-item-expandable');
            const submenu = document.getElementById(`submenu-${toggleName}`);
            const chevron = this.querySelector('.nav-chevron');

            const isExpanded = parent.classList.contains('expanded');

            parent.classList.toggle('expanded');
            submenu.classList.toggle('show');

            if (chevron) {
                if (isExpanded) {
                    chevron.classList.remove('ri-arrow-up-s-line');
                    chevron.classList.add('ri-arrow-down-s-line');
                } else {
                    chevron.classList.remove('ri-arrow-down-s-line');
                    chevron.classList.add('ri-arrow-up-s-line');
                }
            }
        });
    });
}

function initializeNavigation() {
    const navItems = document.querySelectorAll('.nav-item[data-page], .nav-subitem');

    navItems.forEach(item => {
        item.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();

            const pageId = this.getAttribute('data-page');
            if (!pageId) return;

            document.querySelectorAll('.nav-item.active, .nav-subitem.active').forEach(el => {
                el.classList.remove('active');
            });

            this.classList.add('active');

            showPage(pageId);

            const sidebar = document.getElementById('sidebar');
            if (window.innerWidth <= 768 && sidebar) {
                sidebar.classList.remove('active');
            }
        });
    });
}

function showPage(pageId) {
    const pages = document.querySelectorAll('.page');
    pages.forEach(page => {
        page.classList.remove('active');
    });

    const targetPage = document.getElementById(`page-${pageId}`);
    if (targetPage) {
        targetPage.classList.add('active');
        setTimeout(animateCharts, 120);
    }
}

function initializeSidebarCollapse() {
    const collapseBtn = document.getElementById('sidebarCollapseBtn');
    const sidebar = document.getElementById('sidebar');

    if (collapseBtn && sidebar) {
        collapseBtn.addEventListener('click', function() {
            if (window.innerWidth <= 768) {
                sidebar.classList.toggle('active');
            } else {
                sidebar.classList.toggle('collapsed');
                const icon = collapseBtn.querySelector('i');
                if (sidebar.classList.contains('collapsed')) {
                    icon.classList.remove('ri-arrow-left-s-line');
                    icon.classList.add('ri-arrow-right-s-line');
                } else {
                    icon.classList.remove('ri-arrow-right-s-line');
                    icon.classList.add('ri-arrow-left-s-line');
                }
            }
        });
    }
}

function initializeThemeToggle() {
    const themeToggle = document.getElementById('themeToggle');
    const savedTheme = localStorage.getItem('theme');

    if (savedTheme) {
        document.body.classList.toggle('dark', savedTheme === 'dark');
        updateThemeIcon(themeToggle, savedTheme === 'dark');
    } else if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
        document.body.classList.add('dark');
        updateThemeIcon(themeToggle, true);
    }

    if (themeToggle) {
        themeToggle.addEventListener('click', function() {
            const isDark = document.body.classList.toggle('dark');
            localStorage.setItem('theme', isDark ? 'dark' : 'light');
            updateThemeIcon(themeToggle, isDark);
        });
    }
}

function updateThemeIcon(button, isDark) {
    if (!button) return;
    const icon = button.querySelector('i');
    if (!icon) return;
    if (isDark) {
        icon.classList.remove('ri-moon-line');
        icon.classList.add('ri-sun-line');
    } else {
        icon.classList.remove('ri-sun-line');
        icon.classList.add('ri-moon-line');
    }
}

function initializeDateTime() {
    const dateTimeElement = document.getElementById('currentDateTime');
    if (!dateTimeElement) return;

    function updateDateTime() {
        const now = new Date();
        const options = {
            weekday: 'short',
            year: 'numeric',
            month: 'short',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit',
            hour12: true
        };
        dateTimeElement.textContent = now.toLocaleDateString('en-US', options).replace(/\//g, ',');
    }

    updateDateTime();
    setInterval(updateDateTime, 1000);
}

function initializeTimer() {
    const timerElement = document.getElementById('timerDisplay');
    if (!timerElement) return;

    let totalSeconds = 30 * 60;

    function updateTimer() {
        const minutes = Math.floor(totalSeconds / 60);
        const seconds = totalSeconds % 60;
        timerElement.textContent = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
        if (totalSeconds > 0) {
            totalSeconds--;
        }
    }

    updateTimer();
    setInterval(updateTimer, 1000);
}

/* ======================================================
   CHART & PROGRESS ANIMATIONS
   ====================================================== */

function animateCharts() {
    animateVerticalBars();
    animateProgressFills();
    animateHorizontalBars();
    animateStatusBars();
}

function animateVerticalBars() {
    const bars = document.querySelectorAll('.chart-bar-fill[data-height]');
    bars.forEach((bar, index) => {
        const height = bar.getAttribute('data-height');
        const delay = 50 + (index * 40);
        setTimeout(() => {
            bar.style.height = `${height}%`;
        }, delay);
    });
}

function animateProgressFills() {
    const fills = document.querySelectorAll('.animated-progress[data-width]');
    fills.forEach((fill, index) => {
        const width = fill.getAttribute('data-width');
        const delay = 80 + (index * 60);
        setTimeout(() => {
            fill.style.width = `${width}%`;
        }, delay);
    });
}

function animateHorizontalBars() {
    const fills = document.querySelectorAll('.horizontal-animated[data-width]');
    fills.forEach((fill, index) => {
        const width = fill.getAttribute('data-width');
        const delay = 80 + (index * 70);
        setTimeout(() => {
            fill.style.width = `${width}%`;
        }, delay);
    });
}

function animateStatusBars() {
    const containers = document.querySelectorAll('.status-chart-container');
    containers.forEach(container => {
        const bars = container.querySelectorAll('.status-bar');
        let max = 0;
        bars.forEach(bar => {
            const count = parseInt(bar.getAttribute('data-count') || '0', 10);
            if (count > max) max = count;
        });
        if (max === 0) return;

        bars.forEach((bar, index) => {
            const count = parseInt(bar.getAttribute('data-count') || '0', 10);
            const color = bar.getAttribute('data-color') || '#2563eb';
            const inner = bar.querySelector('.status-bar-fill-inner');
            if (inner) {
                const pct = (count / max) * 100;
                const light = lightenHex(color, 18);
                inner.style.background = `linear-gradient(90deg, ${color}, ${light})`;
                const delay = 100 + (index * 90);
                setTimeout(() => {
                    inner.style.width = `${pct}%`;
                }, delay);
            }
        });
    });
}

function lightenHex(hex, percent) {
    if (!hex || hex.charAt(0) !== '#') return hex;
    const clean = hex.replace('#', '');
    if (clean.length !== 6) return hex;
    const num = parseInt(clean, 16);
    const amt = Math.round(2.55 * percent);
    const r = Math.min(255, (num >> 16) + amt);
    const g = Math.min(255, ((num >> 8) & 0x00FF) + amt);
    const b = Math.min(255, (num & 0x0000FF) + amt);
    return `#${((r << 16) | (g << 8) | b).toString(16).padStart(6, '0')}`;
}
