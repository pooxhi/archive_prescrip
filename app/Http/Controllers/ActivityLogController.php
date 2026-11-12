<?php

namespace App\Http\Controllers;

use App\Models\ActivityLog;
use Illuminate\View\View;

class ActivityLogController extends Controller
{
    public function index(): View
    {
        $activities = ActivityLog::with('user', 'subject')
            ->latest('created_at')
            ->paginate(10);

        return view('activity-logs.index', compact('activities'));
    }
}