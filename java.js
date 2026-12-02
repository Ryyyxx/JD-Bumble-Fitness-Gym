document.addEventListener('DOMContentLoaded', () => {
    localStorage.removeItem('jd-bumble-users');

    const navbar = document.getElementById('navbar');
    const mobileMenuButton = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    const backToTop = document.getElementById('back-to-top');
    const year = document.getElementById('year');

    const revealElements = document.querySelectorAll('.reveal');
    if ('IntersectionObserver' in window) {
        const revealObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('in-view');
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.12 });
        revealElements.forEach((element) => revealObserver.observe(element));
    } else {
        revealElements.forEach((element) => element.classList.add('in-view'));
    }

    if (year) {
        year.textContent = new Date().getFullYear();
    }

    if (mobileMenuButton && mobileMenu) {
        mobileMenuButton.addEventListener('click', () => {
            const opening = mobileMenu.classList.contains('hidden');
            mobileMenu.classList.toggle('hidden', !opening);
            mobileMenuButton.setAttribute('aria-expanded', String(opening));
            mobileMenuButton.setAttribute('aria-label', opening ? 'Close menu' : 'Open menu');

            const icon = mobileMenuButton.querySelector('[data-lucide]');
            if (icon) {
                icon.setAttribute('data-lucide', opening ? 'x' : 'menu');
                if (window.lucide) window.lucide.createIcons();
            }
        });

        mobileMenu.querySelectorAll('a').forEach((link) => {
            link.addEventListener('click', () => {
                mobileMenu.classList.add('hidden');
                mobileMenuButton.setAttribute('aria-expanded', 'false');
            });
        });
    }

    function updateNavbar() {
        if (!navbar) return;
        navbar.classList.toggle('navbar-scrolled', window.scrollY > 20);
    }

    window.addEventListener('scroll', updateNavbar, { passive: true });
    updateNavbar();

    if (backToTop) {
        function updateBackToTop() {
            const visible = window.scrollY > 300;
            backToTop.classList.toggle('opacity-0', !visible);
            backToTop.classList.toggle('translate-y-4', !visible);
            backToTop.classList.toggle('pointer-events-none', !visible);
        }

        backToTop.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });

        window.addEventListener('scroll', updateBackToTop, { passive: true });
        updateBackToTop();
    }

    const currentPage = (window.location.pathname.split('/').pop() || 'index.html').toLowerCase();

    function setActiveNavigation(page) {
        const normalizedPage = (page || 'index.html').toLowerCase();

        document.querySelectorAll('#navbar .nav-link').forEach((link) => {
            const linkPage = (link.getAttribute('href') || '').split(/[?#]/)[0].split('/').pop().toLowerCase();
            const isActive = linkPage === normalizedPage;

            link.classList.toggle('active-nav-link', isActive);
            link.removeAttribute('aria-current');
            if (isActive) link.setAttribute('aria-current', 'page');
        });

        document.querySelectorAll('#navbar .mobile-link').forEach((link) => {
            const linkPage = (link.getAttribute('href') || '').split(/[?#]/)[0].split('/').pop().toLowerCase();
            const isActive = linkPage === normalizedPage;

            link.classList.toggle('active-mobile-link', isActive);
            link.removeAttribute('aria-current');
            if (isActive) link.setAttribute('aria-current', 'page');
        });
    }

    setActiveNavigation(currentPage);

    document.querySelectorAll('#navbar a[href]').forEach((link) => {
        link.addEventListener('click', () => {
            const linkPage = (link.getAttribute('href') || '').split(/[?#]/)[0].split('/').pop().toLowerCase();
            if (linkPage) setActiveNavigation(linkPage);
        });
    });

    if (window.lucide) window.lucide.createIcons();

    const authModalMarkup = `
        <div id="auth-modal" class="fixed inset-0 z-[150] hidden items-start sm:items-center justify-center overflow-y-auto p-4 bg-slate-950/80 backdrop-blur-sm" role="dialog" aria-modal="true" aria-labelledby="auth-modal-title">
            <div class="my-auto w-full max-w-md max-h-[calc(100vh-2rem)] bg-slate-900 border border-slate-800 rounded-3xl shadow-2xl overflow-y-auto">
                <div class="flex items-center justify-between px-6 py-5 border-b border-slate-800">
                    <div>
                        <p class="text-[10px] uppercase tracking-[0.2em] font-bold text-amber-400">JD Bumble Fitness</p>
                        <h2 id="auth-modal-title" class="text-xl font-black text-white mt-1">Welcome</h2>
                    </div>
                    <button type="button" id="close-auth-modal" class="w-10 h-10 rounded-xl bg-slate-800 border border-slate-700 text-white hover:bg-amber-500 hover:text-slate-950 flex items-center justify-center" aria-label="Close">
                        <i data-lucide="x" class="w-6 h-6"></i>
                    </button>
                </div>
                <form id="auth-form" class="p-6 space-y-4">
                    <div class="grid grid-cols-2 gap-2 p-1 rounded-xl bg-slate-950 border border-slate-800" id="auth-role-options">
                        <button type="button" data-auth-role="member" class="auth-role-button rounded-lg px-3 py-2.5 text-sm font-bold bg-amber-500 text-slate-950">Member</button>
                        <button type="button" data-auth-role="admin" class="auth-role-button rounded-lg px-3 py-2.5 text-sm font-bold text-slate-400">Admin</button>
                    </div>
                    <div id="signup-name-fields" class="hidden grid grid-cols-2 gap-3">
                        <label class="block text-xs font-bold text-slate-400">First Name
                            <input id="auth-first-name" type="text" pattern="[A-Za-z ]+" title="Use letters and spaces only." autocomplete="given-name" class="mt-2 w-full rounded-xl bg-slate-950 border border-slate-700 px-4 py-3 text-white">
                        </label>
                        <label class="block text-xs font-bold text-slate-400">Last Name
                            <input id="auth-last-name" type="text" pattern="[A-Za-z ]+" title="Use letters and spaces only." autocomplete="family-name" class="mt-2 w-full rounded-xl bg-slate-950 border border-slate-700 px-4 py-3 text-white">
                        </label>
                    </div>
                    <label id="auth-identity-field" class="block text-xs font-bold text-slate-400"><span id="auth-identity-label">Username or Email</span>
                        <input id="auth-identity" type="text" required class="mt-2 w-full rounded-xl bg-slate-950 border border-slate-700 px-4 py-3 text-white" placeholder="Enter your username or email">
                    </label>
                    <label id="auth-password-field" class="block text-xs font-bold text-slate-400"><span id="auth-password-label">Password</span>
                        <input id="auth-password" type="password" required minlength="6" class="mt-2 w-full rounded-xl bg-slate-950 border border-slate-700 px-4 py-3 text-white" placeholder="Enter password">
                    </label>
                    <div id="forgot-password-row" class="flex justify-end -mt-2">
                        <button type="button" id="forgot-password" class="text-sm font-bold text-amber-400 hover:text-amber-300">Forgot Password?</button>
                    </div>
                    <p id="auth-error" class="hidden text-sm text-red-400"></p>
                    <button type="submit" id="auth-submit" class="w-full bg-amber-500 hover:bg-amber-400 text-slate-950 font-black py-3.5 rounded-xl transition-colors">Login</button>
                    <p id="auth-mode-switch-row" class="text-center text-sm text-slate-400">
                        <span id="auth-switch-prefix">Don't have an account?</span>
                        <button type="button" id="auth-mode-switch" data-auth-mode="signup" class="font-bold text-amber-400 hover:text-amber-300 ml-1">Sign Up</button>
                    </p>
                </form>
            </div>
        </div>
    `;

    document.body.insertAdjacentHTML('beforeend', authModalMarkup);
    if (window.lucide) window.lucide.createIcons();

    const authModal = document.getElementById('auth-modal');
    const authForm = document.getElementById('auth-form');
    const authIdentity = document.getElementById('auth-identity');
    const authIdentityField = document.getElementById('auth-identity-field');
    const authIdentityLabel = document.getElementById('auth-identity-label');
    const authPassword = document.getElementById('auth-password');
    const authPasswordField = document.getElementById('auth-password-field');
    const authError = document.getElementById('auth-error');
    const authTitle = document.getElementById('auth-modal-title');
    const authSubmit = document.getElementById('auth-submit');
    const signupNameFields = document.getElementById('signup-name-fields');
    const authFirstName = document.getElementById('auth-first-name');
    const authLastName = document.getElementById('auth-last-name');
    const authModeSwitch = document.getElementById('auth-mode-switch');
    const authModeSwitchRow = document.getElementById('auth-mode-switch-row');
    const authSwitchPrefix = document.getElementById('auth-switch-prefix');
    const forgotPasswordRow = document.getElementById('forgot-password-row');
    const forgotPassword = document.getElementById('forgot-password');
    const authPasswordLabel = document.getElementById('auth-password-label');
    let authRole = 'member';
    let authMode = 'login';

    function setAuthMode(mode) {
        authMode = mode;
        const isSignup = authMode === 'signup';
        const isForgot = authMode === 'forgot';
        const isRecovery = authMode === 'recovery';
        signupNameFields.classList.toggle('hidden', !isSignup);
        authFirstName.required = isSignup;
        authLastName.required = isSignup;
        authFirstName.disabled = !isSignup;
        authLastName.disabled = !isSignup;
        authIdentityField.classList.toggle('hidden', isRecovery);
        authIdentity.required = !isRecovery;
        authIdentity.type = isSignup || isForgot ? 'email' : 'text';
        authIdentityLabel.textContent = isSignup || isForgot ? 'Email' : 'Username or Email';
        authIdentity.placeholder = isSignup || isForgot ? 'Enter your email address' : 'Enter your username or email';
        authPasswordField.classList.toggle('hidden', isForgot);
        authPassword.required = !isForgot;
        authPassword.minLength = 6;
        forgotPasswordRow.classList.toggle('hidden', authMode !== 'login');
        authModeSwitchRow.classList.toggle('hidden', isRecovery);
        authSubmit.textContent = isSignup ? 'Create Account' : isForgot ? 'Send Reset Link' : isRecovery ? 'Update Password' : 'Login';
        authTitle.textContent = isSignup ? 'Create an Account' : isForgot ? 'Reset Password' : isRecovery ? 'Set a New Password' : 'Welcome';
        authPasswordLabel.textContent = isRecovery ? 'New Password' : 'Password';

        if (authMode === 'signup') {
            authSwitchPrefix.textContent = 'Already have an account?';
            authModeSwitch.textContent = 'Login';
            authModeSwitch.dataset.authMode = 'login';
        } else if (authMode === 'forgot') {
            authSwitchPrefix.textContent = 'Remembered your password?';
            authModeSwitch.textContent = 'Back to Login';
            authModeSwitch.dataset.authMode = 'login';
        } else if (authMode === 'recovery') {
            authSwitchPrefix.textContent = '';
            authModeSwitch.textContent = '';
        } else {
            authSwitchPrefix.textContent = "Don't have an account?";
            authModeSwitch.textContent = 'Sign Up';
            authModeSwitch.dataset.authMode = 'signup';
        }
        authError.classList.add('hidden');
        authError.classList.remove('text-emerald-400');
        authError.classList.add('text-red-400');
    }

    function showAuthMessage(message, success) {
        authError.textContent = message;
        authError.classList.remove('hidden', 'text-red-400', 'text-emerald-400');
        authError.classList.add(success ? 'text-emerald-400' : 'text-red-400');
    }

    function openAuthModal() {
        setAuthMode('login');
        authError.classList.add('hidden');
        authModal.classList.remove('hidden');
        authModal.classList.add('flex');
        document.body.classList.add('overflow-hidden');
        setTimeout(() => authIdentity.focus(), 50);
    }

    function closeAuthModal() {
        authModal.classList.add('hidden');
        authModal.classList.remove('flex');
        document.body.classList.remove('overflow-hidden');
    }

    document.getElementById('close-auth-modal').addEventListener('click', closeAuthModal);
    authModal.addEventListener('click', (event) => {
        if (event.target === authModal) closeAuthModal();
    });
    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && !authModal.classList.contains('hidden')) closeAuthModal();
    });

    document.querySelectorAll('a').forEach((link) => {
        if (link.textContent.includes('Join Now')) {
            link.addEventListener('click', (event) => {
                event.preventDefault();
                openAuthModal();
            });
        }
    });

    document.querySelectorAll('[data-auth-trigger]').forEach((trigger) => {
        trigger.addEventListener('click', (event) => {
            event.preventDefault();
            openAuthModal();
        });
    });

    document.querySelectorAll('[data-auth-role]').forEach((button) => {
        button.addEventListener('click', () => {
            authRole = button.dataset.authRole;
            document.querySelectorAll('[data-auth-role]').forEach((item) => {
                item.className = 'auth-role-button rounded-lg px-3 py-2.5 text-sm font-bold text-slate-400';
            });
            button.className = 'auth-role-button rounded-lg px-3 py-2.5 text-sm font-bold bg-amber-500 text-slate-950';
            setAuthMode('login');
            authModeSwitchRow.classList.toggle('hidden', authRole === 'admin');
            authIdentity.type = authRole === 'admin' ? 'email' : 'text';
            authIdentityLabel.textContent = authRole === 'admin' ? 'Admin Email' : 'Username or Email';
            authIdentity.placeholder = authRole === 'admin' ? 'Enter your admin email' : 'Enter your username or email';
            authError.classList.add('hidden');
        });
    });

    authModeSwitch.addEventListener('click', () => {
        setAuthMode(authModeSwitch.dataset.authMode);
        if (authRole === 'admin' && authMode === 'login') {
            authModeSwitchRow.classList.add('hidden');
        }
    });

    forgotPassword.addEventListener('click', () => {
        authIdentity.value = '';
        setAuthMode('forgot');
        authPassword.value = '';
        authIdentity.focus();
    });

    authForm.addEventListener('submit', async (event) => {
        event.preventDefault();
        const identity = authIdentity.value.trim();
        const password = authPassword.value;
        const firstName = authFirstName.value.trim();
        const lastName = authLastName.value.trim();
        const validName = /^[A-Za-z]+(?: +[A-Za-z]+)*$/;

        if (authRole === 'admin' && authMode === 'signup') {
            showAuthMessage('Admin accounts cannot be created from this page.', false);
            return;
        }

        if (authRole === 'admin' && authMode === 'login') {
            showAuthMessage('Admin sign-in is unavailable without a configured authentication service.', false);
            return;
        }
        
        if (authMode === 'signup') {
            if (!validName.test(firstName) || !validName.test(lastName)) {
                showAuthMessage('First and last names can contain letters and spaces only.', false);
                return;
            }
            continueAsMember({
                id: `local-member-${Date.now()}`,
                email: identity,
                firstName,
                lastName
            });
            return;
        }

        if (authMode === 'forgot') {
            showAuthMessage('Password recovery is unavailable without a configured authentication service.', false);
            return;
        }

        continueAsMember({
            id: 'local-member',
            email: identity,
            firstName: '',
            lastName: ''
        });
    });

    function continueAsMember(user) {
        const name = `${user.firstName || ''} ${user.lastName || ''}`.trim() || user.email;
        const memberSession = {
            role: 'member',
            identity: 'member',
            name,
            username: user.email,
            email: user.email,
            userId: user.id
        };
        sessionStorage.setItem('currentSession', JSON.stringify(memberSession));
        localStorage.setItem('currentSession', JSON.stringify(memberSession));
        window.location.href = 'member.html';
    }

    const contactForm = document.querySelector('form[onsubmit="handleContactSubmit(event)"]');
    if (contactForm) {
        window.handleContactSubmit = function (event) {
            event.preventDefault();
            const toast = document.getElementById('toast-container');
            if (toast) {
                toast.innerHTML = '<div class="bg-emerald-500 text-slate-950 font-bold px-4 py-3 rounded-xl shadow-2xl text-sm">Message sent successfully.</div>';
            }
            contactForm.reset();
        };
    }

    const feedbackDialog = document.getElementById('feedback-dialog');
    const feedbackOpenButton = document.getElementById('open-feedback-dialog');
    const feedbackForm = document.getElementById('feedback-form');
    const feedbackMessage = document.getElementById('feedback-message');
    if (feedbackDialog && feedbackOpenButton && feedbackForm && feedbackMessage) {
        function closeFeedbackDialog() {
            feedbackDialog.classList.add('hidden');
            feedbackDialog.classList.remove('flex');
            document.body.classList.remove('overflow-hidden');
            feedbackOpenButton.focus();
        }

        feedbackOpenButton.addEventListener('click', () => {
            feedbackDialog.classList.remove('hidden');
            feedbackDialog.classList.add('flex');
            document.body.classList.add('overflow-hidden');
            feedbackMessage.focus();
        });

        feedbackDialog.querySelectorAll('[data-close-feedback]').forEach((button) => {
            button.addEventListener('click', closeFeedbackDialog);
        });

        feedbackDialog.addEventListener('click', (event) => {
            if (event.target === feedbackDialog) closeFeedbackDialog();
        });

        document.addEventListener('keydown', (event) => {
            if (event.key === 'Escape' && !feedbackDialog.classList.contains('hidden')) {
                closeFeedbackDialog();
            }
        });

        feedbackMessage.addEventListener('input', () => feedbackMessage.setCustomValidity(''));
        feedbackForm.addEventListener('submit', (event) => {
            event.preventDefault();
            const message = feedbackMessage.value.trim();
            if (!message) {
                feedbackMessage.setCustomValidity('Please enter your feedback.');
                feedbackMessage.reportValidity();
                return;
            }

            const subject = encodeURIComponent('Gym Feedback');
            const body = encodeURIComponent(message);
            window.location.href = `mailto:jobalb031@gmail.com?subject=${subject}&body=${body}`;
        });
    }
});