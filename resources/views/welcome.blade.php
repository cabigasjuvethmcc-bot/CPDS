<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>CPDS - Personal Data Sheet System</title>
    @viteReactRefresh
    @vite(['resources/css/app.css', 'resources/js/app.jsx'])
    <style>
      body {
        font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
        margin: 0;
        padding: 0;
      }
      .container {
        max-width: 1200px;
        margin: 0 auto;
        padding: 2rem;
      }
      .text-center {
        text-align: center;
      }
      .text-4xl {
        font-size: 2.25rem;
        font-weight: 700;
      }
      .text-lg {
        font-size: 1.125rem;
      }
      .text-gray-800 {
        color: #1f2937;
      }
      .text-gray-600 {
        color: #4b5563;
      }
      .mb-4 {
        margin-bottom: 1rem;
      }
      .mb-8 {
        margin-bottom: 2rem;
      }
      .space-x-4 > * {
        margin-left: 1rem;
      }
      .bg-blue-500 {
        background-color: #3b82f6;
      }
      .hover\:bg-blue-700:hover {
        background-color: #1d4ed8;
      }
      .bg-green-500 {
        background-color: #10b981;
      }
      .hover\:bg-green-700:hover {
        background-color: #059669;
      }
      .bg-purple-500 {
        background-color: #8b5cf6;
      }
      .hover\:bg-purple-700:hover {
        background-color: #6d28d9;
      }
      .text-white {
        color: white;
      }
      .font-bold {
        font-weight: 700;
      }
      .py-2 {
        padding-top: 0.5rem;
        padding-bottom: 0.5rem;
      }
      .px-4 {
        padding-left: 1rem;
        padding-right: 1rem;
      }
      .rounded {
        border-radius: 0.375rem;
      }
      .text-decoration-none {
        text-decoration: none;
        display: inline-block;
      }
    </style>
  </head>
  <body class="min-h-screen bg-gray-100">
    <div class="container mx-auto px-4 py-8">
      <div class="text-center">
        <h1 class="text-4xl font-bold text-gray-800 mb-4">Personal Data Sheet System</h1>
        <p class="text-lg text-gray-600 mb-8">Welcome to the CPDS Application</p>
        <div class="space-x-4">
          <a href="{{ route('login') }}" class="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded text-decoration-none">
            Login
          </a>
          <a href="/test-db" class="bg-green-500 hover:bg-green-700 text-white font-bold py-2 px-4 rounded text-decoration-none">
            Test Database Connection
          </a>
        </div>

        <div style="margin-top: 2rem; text-align: left;">
          <div id="home-application-search"></div>
        </div>
      </div>
    </div>
  </body>
</html>
