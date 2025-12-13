/**
 * Admin AVI - Page d'accueil
 * Setup initial - Aucune logique métier
 */
export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-primary-600 mb-4">
          ADMIN AVI — Setup initial
        </h1>
        <p className="text-lg text-gray-600 mb-8">
          Plateforme d&apos;Administration de la Diffusion
        </p>
        <div className="bg-gray-100 rounded-lg p-6 max-w-md">
          <p className="text-sm text-gray-500">
            Cette page est un placeholder.
            <br />
            Les fonctionnalités métier seront implémentées dans les phases suivantes.
          </p>
        </div>
        <div className="mt-8 text-xs text-gray-400">
          Port: 3002 | MINCOM AVI v0.0.1
        </div>
      </div>
    </main>
  );
}

