import Link from "next/link";

export default function NotFound() {
  return (
    <main className="min-h-screen flex items-center justify-center px-6 py-24">
      <div className="max-w-md w-full text-center glass-card rounded-3xl p-8">
        <span className="inline-block px-3 py-1 rounded-full text-xs font-mono uppercase tracking-wider bg-indigo-500/10 text-indigo-600 dark:text-cyan-400 mb-4">
          404 · Page Not Found
        </span>
        <h1 className="font-display text-3xl font-bold text-slate-900 dark:text-white">
          Looks like you wandered off the grid.
        </h1>
        <p className="mt-3 text-sm text-slate-600 dark:text-slate-400">
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
        </p>
        <Link
          href="/"
          className="mt-6 inline-flex items-center justify-center px-5 py-2.5 rounded-xl bg-gradient-to-r from-indigo-600 to-cyan-500 text-sm font-semibold text-white hover:opacity-95 transition-opacity"
        >
          Back to Portfolio
        </Link>
      </div>
    </main>
  );
}
