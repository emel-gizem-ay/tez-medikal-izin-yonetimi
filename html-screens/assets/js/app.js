/**
 * Tez Medikal İzin Yönetim Sistemi - JavaScript
 */

document.addEventListener('DOMContentLoaded', function() {
    initModals();
    initLeaveForm();
    initApprovalActions();
});

// Modal İşlemleri
function initModals() {
    // Modal aç
    document.querySelectorAll('[data-modal]').forEach(btn => {
        btn.addEventListener('click', () => {
            const modalId = btn.getAttribute('data-modal');
            openModal(modalId);
        });
    });

    // Modal kapat
    document.querySelectorAll('.modal-close, [data-close-modal]').forEach(btn => {
        btn.addEventListener('click', () => {
            closeAllModals();
        });
    });

    // Overlay'e tıklayınca kapat
    document.querySelectorAll('.modal-overlay').forEach(overlay => {
        overlay.addEventListener('click', (e) => {
            if (e.target === overlay) closeAllModals();
        });
    });

    // ESC tuşu ile kapat
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeAllModals();
    });
}

function openModal(id) {
    const modal = document.getElementById(id);
    if (modal) {
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
}

function closeAllModals() {
    document.querySelectorAll('.modal-overlay').forEach(m => m.classList.remove('active'));
    document.body.style.overflow = '';
}

// İzin Talep Formu
function initLeaveForm() {
    const leaveTypeSelect = document.getElementById('leaveType');
    if (!leaveTypeSelect) return;

    leaveTypeSelect.addEventListener('change', function() {
        handleLeaveTypeChange(this.value);
        calculateDays();
    });

    // Tarih değişikliklerinde gün hesapla
    const startDate = document.getElementById('startDate');
    const endDate = document.getElementById('endDate');
    const returnDate = document.getElementById('returnDate');

    if (startDate && endDate) {
        startDate.addEventListener('change', () => {
            if (endDate) endDate.min = startDate.value;
            calculateDays();
            setReturnDate();
        });

        endDate.addEventListener('change', () => {
            calculateDays();
            setReturnDate();
        });
    }
}

function handleLeaveTypeChange(type) {
    const documentSection = document.getElementById('documentSection');
    const deathSection = document.getElementById('deathRelationSection');
    const documentLabel = document.getElementById('documentLabel');

    // Belge zorunluluğu olan izin tipleri
    const documentRequired = {
        'yillik': false,
        'evlilik': true,
        'dogum': true,
        'sut': true,
        'olum': false,
        'babalik': true,
        'hastalik': true,
        'evlat-edinme': true,
        'egitim': true,
        'diger-ucretli': false,
        'diger-ucretsiz': false
    };

    // Belge etiketleri
    const documentLabels = {
        'evlilik': 'Evlilik Cüzdanı (İlk 3 sayfa fotokopisi)',
        'dogum': 'Hamilelik Durum Bildirim Formu / Doğum Belgesi',
        'sut': 'Süt İzni Dilekçe Formu',
        'babalik': 'Doğum Belgesi',
        'hastalik': 'İstirahat Raporu',
        'evlat-edinme': 'Fiilen Teslim Formu / Tutanağı',
        'egitim': 'Eğitim Başvuru/Katılım Belgesi'
    };

    // Evrak alanını göster/gizle
    if (documentSection) {
        documentSection.classList.toggle('hidden', !documentRequired[type]);
    }

    // Ölüm izni için yakınlık derecesi
    if (deathSection) {
        deathSection.classList.toggle('hidden', type !== 'olum');
    }

    // Evrak etiketini güncelle
    if (documentLabel && documentLabels[type]) {
        documentLabel.textContent = documentLabels[type];
    }
}

function calculateDays() {
    const startDate = document.getElementById('startDate');
    const endDate = document.getElementById('endDate');
    const totalDays = document.getElementById('totalDays');

    if (startDate && endDate && startDate.value && endDate.value && totalDays) {
        const start = new Date(startDate.value);
        const end = new Date(endDate.value);
        const diffTime = Math.abs(end - start);
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1;
        totalDays.value = diffDays + ' gün';
    }
}

function setReturnDate() {
    const endDate = document.getElementById('endDate');
    const returnDate = document.getElementById('returnDate');

    if (endDate && returnDate && endDate.value) {
        const end = new Date(endDate.value);
        end.setDate(end.getDate() + 1);
        returnDate.value = end.toISOString().split('T')[0];
        returnDate.min = returnDate.value;
    }
}

// Onay İşlemleri
function initApprovalActions() {
    // Onay butonu
    document.querySelectorAll('[data-action="approve"]').forEach(btn => {
        btn.addEventListener('click', function() {
            if (confirm('Bu izin talebini onaylamak istediğinize emin misiniz?')) {
                showToast('İzin talebi onaylandı!', 'success');
                closeAllModals();
            }
        });
    });

    // Red butonu
    document.querySelectorAll('[data-action="reject"]').forEach(btn => {
        btn.addEventListener('click', function() {
            openModal('rejectModal');
        });
    });
}

// Toast Bildirimi
function showToast(message, type = 'info') {
    const toast = document.createElement('div');
    toast.style.cssText = `
        position: fixed;
        bottom: 20px;
        right: 20px;
        padding: 16px 24px;
        background: ${type === 'success' ? '#10b981' : type === 'error' ? '#ef4444' : '#2563eb'};
        color: white;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        z-index: 9999;
        animation: slideIn 0.3s ease;
    `;
    toast.textContent = message;
    document.body.appendChild(toast);

    setTimeout(() => {
        toast.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

// Form Gönderimi
function submitLeaveRequest(event) {
    event.preventDefault();

    const form = event.target;
    const leaveType = form.querySelector('#leaveType').value;

    if (!leaveType) {
        showToast('Lütfen izin türü seçin', 'error');
        return false;
    }

    showToast('İzin talebiniz başarıyla gönderildi!', 'success');

    setTimeout(() => {
        window.location.href = 'employee-dashboard.html';
    }, 1500);

    return false;
}

// Rol bazlı yönlendirme (Login için)
function loginWithRole(role) {
    const redirects = {
        'employee': 'employee-dashboard.html',
        'manager': 'manager-approval.html',
        'hr': 'hr-document-review.html'
    };

    window.location.href = redirects[role] || 'employee-dashboard.html';
}

// Sidebar Toggle (Mobil)
function toggleSidebar() {
    const sidebar = document.querySelector('.sidebar');
    if (sidebar) {
        sidebar.classList.toggle('active');
    }
}

// CSS Animasyonları
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from { transform: translateX(100%); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
    @keyframes slideOut {
        from { transform: translateX(0); opacity: 1; }
        to { transform: translateX(100%); opacity: 0; }
    }
`;
document.head.appendChild(style);
