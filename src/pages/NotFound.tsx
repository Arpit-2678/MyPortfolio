const NotFound = () => (
  <main className="relative flex min-h-screen items-center justify-center overflow-hidden px-6">
    <div className="ambient" />
    <div className="relative text-center">
      <p className="tabular text-sm font-medium text-slate-400">404</p>
      <h1 className="mt-3 text-3xl font-semibold tracking-tight text-slate-50 sm:text-4xl">This page doesn't exist</h1>
      <p className="mt-3 text-slate-400">The link may be old or mistyped.</p>
      <a
        href={import.meta.env.BASE_URL}
        className="btn-primary mt-8 inline-flex rounded-full px-6 py-3 text-sm font-semibold text-white"
      >
        Go to the homepage
      </a>
    </div>
  </main>
);

export default NotFound;
