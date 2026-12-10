<?php

test('all public pages return a successful response', function (string $routeName) {
    $response = $this->get(route($routeName));

    $response->assertOk();
})->with([
    'home',
    'about',
    'services',
    'contact',
]);
