import { component$ } from '@builder.io/qwik';
import { QwikCityProvider, RouterOutlet } from '@builder.io/qwik-city';
import './global.css';

export default component$(() => {
  return (
    <QwikCityProvider>
      <head>
        <meta charSet="utf-8" />
        <title>Qwik + Tailwind CSS funcionando!</title>
      </head>
      <body class="min-h-screen bg-gray-100 flex items-center justify-center">
        <main>
          <h1 class="text-4xl font-bold text-blue-600">Qwik + Tailwind CSS funcionando!</h1>
          <RouterOutlet />
        </main>
      </body>
    </QwikCityProvider>
  );
});
