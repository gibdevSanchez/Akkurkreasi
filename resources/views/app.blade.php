<!DOCTYPE html>
<html lang="id">
    <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1">

        <link rel="icon" href="/favicon.ico?v=3" sizes="any">
        <link rel="icon" href="/images/akkur/logo-mark.png?v=3" type="image/png">
        <link rel="shortcut icon" href="/favicon.ico?v=3" type="image/x-icon">
        <link rel="apple-touch-icon" href="/images/akkur/logo-mark.png?v=3">

        <link rel="preconnect" href="https://fonts.googleapis.com">
        <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
        <link
            href="https://fonts.googleapis.com/css2?family=Inter+Tight:ital,wght@0,300..800;1,300..800&family=JetBrains+Mono:wght@400;500&display=swap"
            rel="stylesheet"
        >

        @viteReactRefresh
        @vite(['resources/js/app.tsx', "resources/js/pages/{$page['component']}.tsx"])
        @inertiaHead
    </head>
    <body class="bg-[#F3F4F6] text-[#16352F] font-sans antialiased selection:bg-[#39B29A] selection:text-white">
        @inertia
    </body>
</html>
