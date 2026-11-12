@php
    $notification = null;

    if (session()->has('success')) {
        $notification = [
            'type' => 'success',
            'message' => session('success'),
        ];
    } elseif (session()->has('error')) {
        $notification = [
            'type' => 'error',
            'message' => session('error'),
        ];
    } elseif (session()->has('warning')) {
        $notification = [
            'type' => 'warning',
            'message' => session('warning'),
        ];
    } elseif (session()->has('info')) {
        $notification = [
            'type' => 'info',
            'message' => session('info'),
        ];
    } elseif (session()->has('status')) {
        $status = session('status');

        $statusMessages = [
            'profile-updated' =>
                'Profile updated successfully.',
            'password-updated' =>
                'Password updated successfully.',
            'verification-link-sent' =>
                'A new email verification link has been sent.',
        ];

        $notification = [
            'type' => 'success',
            'message' => $statusMessages[$status] ?? $status,
        ];
    }
@endphp

<div
    id="flash-notifications"
    data-type="{{ $notification['type'] ?? '' }}"
    data-message="{{ $notification['message'] ?? '' }}"
    hidden
></div>