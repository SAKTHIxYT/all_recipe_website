// ============================================
// AllRecipe — Toast Notification Component
// ============================================

import { TOAST_DURATION_MS } from '../utils/constants.js';

export function initToast() {
    window.addEventListener('showToast', (e) => {
        const { message, type = 'default' } = e.detail;
        showToast(message, type);
    });
}

export function showToast(message, type = 'default') {
    const container = document.getElementById('toast-container');
    if (!container) return;

    const toast = document.createElement('div');
    toast.className = `toast ${type === 'success' ? 'toast--success' : type === 'error' ? 'toast--error' : ''}`;
    
    const iconName = type === 'success' ? 'check-circle' : type === 'error' ? 'alert-circle' : 'info';
    
    toast.innerHTML = `
        <i data-lucide="${iconName}" class="toast__icon" style="width:20px;height:20px;color:inherit"></i>
        <span class="toast__message">${message}</span>
        <button class="toast__close" aria-label="Close">
            <i data-lucide="x" style="width:16px;height:16px"></i>
        </button>
    `;

    container.appendChild(toast);
    if (window.lucide) window.lucide.createIcons();

    // Close button
    toast.querySelector('.toast__close')?.addEventListener('click', () => {
        dismissToast(toast);
    });

    // Auto dismiss
    setTimeout(() => dismissToast(toast), TOAST_DURATION_MS);
}

function dismissToast(toast) {
    toast.classList.add('toast--exiting');
    setTimeout(() => toast.remove(), 300);
}
