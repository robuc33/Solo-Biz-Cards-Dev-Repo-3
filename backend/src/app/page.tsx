export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24">
      <div className="z-10 max-w-5xl w-full items-center justify-between font-mono text-sm">
        <h1 className="text-4xl font-bold text-center mb-8">
          Business Cards Backend API
        </h1>
        <p className="text-center text-gray-600">
          This is the backend service for the digital business cards platform.
        </p>
        <div className="mt-8 text-center">
          <p className="text-sm text-gray-500">
            API endpoints available at /api/*
          </p>
        </div>
      </div>
    </main>
  )
}
