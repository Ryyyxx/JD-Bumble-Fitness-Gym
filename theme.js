(function () {
    const root = document.documentElement;

    function savedTheme() {
        return localStorage.getItem('jd-bumble-theme');
    }

    function applyTheme(theme) {
        root.setAttribute('data-theme', theme);
        root.classList.toggle('light', theme === 'light');
        root.classList.toggle('dark', theme === 'dark');
        document.querySelectorAll('.theme-toggle').forEach((button) => {
            const isLight = theme === 'light';
            button.setAttribute('aria-label', isLight ? 'Switch to dark mode' : 'Switch to light mode');
            button.setAttribute('title', isLight ? 'Dark mode' : 'Light mode');
            button.innerHTML = isLight
                ? '<i data-lucide="moon" class="w-5 h-5"></i>'
                : '<i data-lucide="sun" class="w-5 h-5"></i>';
        });
        if (window.lucide) window.lucide.createIcons();
    }

    function currentTheme() {
        return savedTheme() || 'dark';
    }

    function toggleTheme() {
        const theme = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
        localStorage.setItem('jd-bumble-theme', theme);
        applyTheme(theme);
    }

    function addThemeToggle() {
        if (document.querySelector('.theme-toggle')) return;

        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'theme-toggle';
        button.addEventListener('click', toggleTheme);

        let target = null;
        const navbarActions = document.querySelector('#navbar nav > div > div:last-child');
        if (navbarActions) target = navbarActions;

        if (!target) {
            const pageHeader = document.querySelector('#page-title');
            if (pageHeader) target = pageHeader.closest('header');
        }

        if (!target) {
            const dashboardHeader = document.querySelector('header .flex.items-center.gap-3');
            if (dashboardHeader) target = dashboardHeader.parentElement;
        }

        if (!target) {
            const mobileHeader = document.querySelector('header.md\\:hidden');
            if (mobileHeader) target = mobileHeader;
        }

        if (target) {
            target.appendChild(button);
        } else {
            button.style.position = 'fixed';
            button.style.right = '18px';
            button.style.bottom = '18px';
            button.style.zIndex = '100';
            document.body.appendChild(button);
        }

        applyTheme(currentTheme());
    }

    applyTheme(currentTheme());

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', addThemeToggle);
    } else {
        addThemeToggle();
    }
})();