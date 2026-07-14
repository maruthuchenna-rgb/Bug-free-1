/* ============================================================
   STACKLY MEDICAL — AUTH.JS
   Handles login/signup validation and role-based redirects.
   NOTE: This is a front-end demo flow only — no real backend.
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

    /* ---- Helper: turn email into a display name ---- */
    const emailToName = (email) => {
        const local = email.split('@')[0];          // e.g. "john.doe"
        return local
            .replace(/[._-]+/g, ' ')               // dots/underscores → spaces
            .replace(/\b\w/g, c => c.toUpperCase()) // Title Case
            .trim();
    };

    /* ---------- LOGIN FORM ---------- */
    const loginForm = document.getElementById('login-form');
    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();

            let valid = true;
            loginForm.querySelectorAll('[required]').forEach(input => {
                const field = input.closest('.field');
                if (!input.value.trim()) { field?.classList.add('error'); valid = false; }
                else field?.classList.remove('error');
            });
            if (!valid) return;

            const email = document.getElementById('login-email').value.trim();
            const role  = document.getElementById('login-role').value;
            const name  = emailToName(email);

            /* Save session to localStorage */
            localStorage.setItem('stackly_user', JSON.stringify({ email, name, role }));

            const btn = loginForm.querySelector('button[type="submit"]');
            btn.textContent = 'Signing in...';
            btn.disabled = true;

            setTimeout(() => {
                if (role === 'admin')  window.location.href = 'admin-dashboard.html';
                else if (role === 'doctor') window.location.href = 'doctor-dashboard.html';
                else window.location.href = '404.html';
            }, 500);
        });
    }

    /* ---------- SIGNUP FORM ---------- */
    const signupForm = document.getElementById('signup-form');
    if (signupForm) {
        signupForm.addEventListener('submit', (e) => {
            e.preventDefault();

            let valid = true;
            signupForm.querySelectorAll('[required]').forEach(input => {
                const field = input.closest('.field');
                if (!input.value.trim()) { field?.classList.add('error'); valid = false; }
                else field?.classList.remove('error');
            });

            const pw  = document.getElementById('signup-password');
            const cpw = document.getElementById('signup-confirm-password');
            const pwField = cpw?.closest('.field');
            if (pw && cpw && pw.value !== cpw.value) {
                pwField?.classList.add('error');
                valid = false;
            }

            if (!valid) return;

            const email = document.getElementById('signup-email')?.value.trim() || '';
            const role  = document.getElementById('signup-role').value;
            const name  = emailToName(email) || 'User';

            /* Save session to localStorage */
            localStorage.setItem('stackly_user', JSON.stringify({ email, name, role }));

            const btn = signupForm.querySelector('button[type="submit"]');
            btn.textContent = 'Creating account...';
            btn.disabled = true;

            setTimeout(() => {
                if (role === 'admin')  window.location.href = 'admin-dashboard.html';
                else if (role === 'doctor') window.location.href = 'doctor-dashboard.html';
                else window.location.href = '404.html';
            }, 500);
        });
    }

    /* ---------- FORGOT PASSWORD / SOCIAL LOGIN -> 404 ---------- */
    document.querySelectorAll('.to-404').forEach(el => {
        el.addEventListener('click', (e) => {
            e.preventDefault();
            window.location.href = '404.html';
        });
    });

    /* ---------- LOGOUT ---------- */
    document.querySelectorAll('.logout-link').forEach(el => {
        el.addEventListener('click', (e) => {
            e.preventDefault();
            localStorage.removeItem('stackly_user');
            window.location.href = 'login.html';
        });
    });

});
