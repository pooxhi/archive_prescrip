
import Alpine from 'alpinejs';
import Swal from 'sweetalert2';

window.Alpine = Alpine;
window.Swal = Swal;

Alpine.start();

/*
|--------------------------------------------------------------------------
| Centralized flash notifications
|--------------------------------------------------------------------------
| Reads the flash-notifications element rendered by Blade and displays
| one consistent SweetAlert2 toast for success, error, warning, or info.
*/

function showFlashNotification() {
    const element = document.getElementById('flash-notifications');

    if (!element) {
        return;
    }

    const { type, message } = element.dataset;
    const allowedTypes = ['success', 'error', 'warning', 'info'];

    if (!message || !allowedTypes.includes(type)) {
        return;
    }

    Swal.fire({
        toast: true,
        position: 'top-end',
        icon: type,
        title: message,
        showConfirmButton: false,
        timer: type === 'error' ? 5000 : 3500,
        timerProgressBar: true,
    });
}

if (document.readyState === 'loading') {
    document.addEventListener(
        'DOMContentLoaded',
        showFlashNotification,
        { once: true }
    );
} else {
    showFlashNotification();
}

/*
|--------------------------------------------------------------------------
| Global SweetAlert2 confirmation handler
|--------------------------------------------------------------------------
| Forms using data-swal-confirm receive a confirmation dialog before
| submitting. Existing form confirmation behavior is preserved.
*/

document.addEventListener('submit', async (event) => {
    const form = event.target.closest('form[data-swal-confirm]');

    if (!form) {
        return;
    }

    if (form.dataset.swalConfirmed === 'true') {
        return;
    }

    event.preventDefault();

    const result = await Swal.fire({
        title: form.dataset.swalTitle || 'Are you sure?',
        text: form.dataset.swalText || 'This action cannot be undone.',
        icon: 'warning',
        showCancelButton: true,
        confirmButtonText: form.dataset.swalConfirmText || 'Confirm',
        cancelButtonText: form.dataset.swalCancelText || 'Cancel',
        reverseButtons: true,
        focusCancel: true,
        confirmButtonColor: form.dataset.swalConfirmColor || '#1F6F5F',
    });

    if (result.isConfirmed) {
        form.dataset.swalConfirmed = 'true';
        form.submit();
    }
});
