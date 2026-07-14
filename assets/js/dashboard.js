/* ============================================================
   STACKLY MEDICAL — DASHBOARD.JS
   Sidebar toggle + Chart.js visualizations for both dashboards.
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

    /* ---------- MOBILE SIDEBAR TOGGLE ----------
       Handled by inline script in each dashboard HTML file.
    -------------------------------------------------------- */


    /* ---------- CHART DEFAULTS ---------- */
    if (window.Chart) {
        Chart.defaults.font.family = "'Inter', sans-serif";
        Chart.defaults.color = '#5C858B';
    }

    const tealGradient = (ctx, chart) => {
        const g = chart.ctx.createLinearGradient(0, 0, 0, chart.height);
        g.addColorStop(0, 'rgba(20,184,212,0.35)');
        g.addColorStop(1, 'rgba(20,184,212,0.02)');
        return g;
    };

    /* ---------- ADMIN: Revenue / Tests line chart ---------- */
    const adminChartEl = document.getElementById('adminMainChart');
    if (adminChartEl && window.Chart) {
        new Chart(adminChartEl, {
            type: 'line',
            data: {
                labels: ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'],
                datasets: [{
                    label: 'Tests Conducted',
                    data: [120, 145, 132, 168, 190, 210, 178],
                    borderColor: '#0C8FA3',
                    backgroundColor: (c) => tealGradient(c.chart.ctx, c.chart),
                    tension: 0.4,
                    fill: true,
                    pointRadius: 3,
                    pointBackgroundColor: '#14B8D4'
                }]
            },
            options: {
                responsive: true, maintainAspectRatio: false,
                plugins: { legend: { display: false } },
                scales: {
                    y: { grid: { color: '#F0F7F8' }, beginAtZero: true },
                    x: { grid: { display: false } }
                }
            }
        });
    }

    /* ---------- ADMIN: Patients by service donut ---------- */
    const adminDonutEl = document.getElementById('adminDonutChart');
    if (adminDonutEl && window.Chart) {
        new Chart(adminDonutEl, {
            type: 'doughnut',
            data: {
                labels: ['Blood Tests', 'Imaging', 'Pathology', 'Cardiac'],
                datasets: [{
                    data: [38, 27, 20, 15],
                    backgroundColor: ['#0C8FA3', '#14B8D4', '#7FD4E3', '#DFF7FB'],
                    borderWidth: 0
                }]
            },
            options: {
                responsive: true, maintainAspectRatio: false,
                cutout: '68%',
                plugins: { legend: { position: 'bottom', labels: { boxWidth: 10, padding: 14, font: { size: 11 } } } }
            }
        });
    }

    /* ---------- DOCTOR: Weekly appointments bar chart ---------- */
    const doctorChartEl = document.getElementById('doctorMainChart');
    if (doctorChartEl && window.Chart) {
        new Chart(doctorChartEl, {
            type: 'bar',
            data: {
                labels: ['Mon','Tue','Wed','Thu','Fri','Sat'],
                datasets: [{
                    label: 'Appointments',
                    data: [8, 12, 9, 14, 11, 6],
                    backgroundColor: '#14B8D4',
                    borderRadius: 8,
                    maxBarThickness: 36
                }]
            },
            options: {
                responsive: true, maintainAspectRatio: false,
                plugins: { legend: { display: false } },
                scales: {
                    y: { grid: { color: '#F0F7F8' }, beginAtZero: true },
                    x: { grid: { display: false } }
                }
            }
        });
    }

    /* ---------- Counter widgets (reuse main.js style animation) ---------- */
    document.querySelectorAll('.widget-card .value[data-target]').forEach(el => {
        const target = parseInt(el.dataset.target, 10);
        const prefix = el.dataset.prefix || '';
        const suffix = el.dataset.suffix || '';
        const duration = 1200;
        const start = performance.now();
        const step = (now) => {
            const progress = Math.min((now - start) / duration, 1);
            el.textContent = prefix + Math.floor(progress * target).toLocaleString() + suffix;
            if (progress < 1) requestAnimationFrame(step);
            else el.textContent = prefix + target.toLocaleString() + suffix;
        };
        requestAnimationFrame(step);
    });

    /* ---------- DASHBOARD FORM SUBMIT & VALIDATION TOASTS ---------- */
    document.addEventListener('submit', (e) => {
        const form = e.target;
        if (form.classList.contains('settings-form')) {
            e.preventDefault();
            const successMsg = form.dataset.successMsg || 'Action completed successfully!';
            
            // Create a custom modern alert/toast element
            const toast = document.createElement('div');
            toast.style.position = 'fixed';
            toast.style.bottom = '24px';
            toast.style.right = '24px';
            toast.style.background = 'linear-gradient(135deg, #0C8FA3, #14B8D4)';
            toast.style.color = '#ffffff';
            toast.style.padding = '14px 24px';
            toast.style.borderRadius = '12px';
            toast.style.boxShadow = '0 8px 30px rgba(12, 143, 163, 0.3)';
            toast.style.zIndex = '9999';
            toast.style.fontSize = '0.92rem';
            toast.style.fontWeight = '600';
            toast.style.display = 'flex';
            toast.style.alignItems = 'center';
            toast.style.gap = '10px';
            toast.style.opacity = '0';
            toast.style.transform = 'translateY(20px)';
            toast.style.transition = 'all 0.35s cubic-bezier(0.34, 1.56, 0.64, 1)';
            
            // Icon
            toast.innerHTML = `<span style="font-size: 1.2rem;">✨</span> <span>${successMsg}</span>`;
            document.body.appendChild(toast);
            
            // Trigger animation
            requestAnimationFrame(() => {
                toast.style.opacity = '1';
                toast.style.transform = 'translateY(0)';
            });
            
            // Remove after 4 seconds
            setTimeout(() => {
                toast.style.opacity = '0';
                toast.style.transform = 'translateY(20px)';
                setTimeout(() => {
                    toast.remove();
                }, 350);
            }, 4000);
            
            // Only reset if it is not a profile settings/fees update form
            const lowerMsg = successMsg.toLowerCase();
            if (!lowerMsg.includes('profile') && !lowerMsg.includes('settings') && !lowerMsg.includes('preferences') && !lowerMsg.includes('fees')) {
                form.reset();
            }
        }
    });

});
