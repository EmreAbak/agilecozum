document.addEventListener('DOMContentLoaded', () => {
    const themeToggleBtn = document.getElementById('theme-toggle');
    const htmlElement = document.documentElement;
    const siteLogo = document.getElementById('site-logo');

    // Dynamically derive logo paths from the current img src
    // This works for both root pages and /en/ subdirectory pages
    let lightLogoSrc = 'logogündüz.png';
    let darkLogoSrc = 'logogece.png';
    if (siteLogo) {
        const currentSrc = siteLogo.getAttribute('src') || '';
        const basePath = currentSrc.replace(/logogündüz\.png|logogece\.png/, '');
        lightLogoSrc = basePath + 'logogündüz.png';
        darkLogoSrc = basePath + 'logogece.png';
    }

    function applyTheme(theme) {
        htmlElement.setAttribute('data-theme', theme);
        localStorage.setItem('theme', theme);

        if (siteLogo) {
            // Check if the logo exists before trying to change it
            siteLogo.src = theme === 'dark' ? darkLogoSrc : lightLogoSrc;
        }

        if (themeToggleBtn) {
            // Check if the button exists
            themeToggleBtn.innerHTML = theme === 'dark' ? '<i class="fas fa-sun"></i>' : '<i class="fas fa-moon"></i>';
        }
    }

    function toggleTheme() {
        const currentTheme = htmlElement.getAttribute('data-theme') || 'light';
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        applyTheme(newTheme);
    }

    // Event listener for theme toggle button
    if (themeToggleBtn) {
        themeToggleBtn.addEventListener('click', toggleTheme);
    }

    // Apply theme on initial load
    const savedTheme = localStorage.getItem('theme');

    if (savedTheme) {
        // User has manually set a preference, use that
        applyTheme(savedTheme);
    } else {
        // No saved preference, check system preference
        const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        const systemTheme = prefersDark ? 'dark' : 'light';
        applyTheme(systemTheme);
    }

    // Listen for system theme changes (if user changes OS theme while site is open)
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
        // Only auto-switch if user hasn't manually set a preference
        if (!localStorage.getItem('theme')) {
            const newTheme = e.matches ? 'dark' : 'light';
            applyTheme(newTheme);
        }
    });
});
