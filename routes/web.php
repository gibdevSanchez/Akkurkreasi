<?php

use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/', fn () => Inertia::render('home'))->name('home');
Route::get('/about', fn () => Inertia::render('about'))->name('about');
Route::get('/services', fn () => Inertia::render('services'))->name('services');
Route::get('/contact', fn () => Inertia::render('contact'))->name('contact');
