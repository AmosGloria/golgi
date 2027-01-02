function Signin() {
  return (
    <section className="bg-primary-light py-16 sm:py-20">
      <div className="mx-auto w-[90%] max-w-md">
        <div className="rounded-2xl border border-border/70 bg-white p-6 shadow-[0_20px_60px_rgba(36,36,36,0.14)] sm:p-8">
          <p className="mt-3 text-sm leading-6 text-muted">
            Sign in to continue to your GOLGI account.
          </p>

          <form className="mt-8 space-y-5">
            <div>
              <label htmlFor="email" className="block text-sm font-semibold text-secondary">
                Email address
              </label>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                required
                placeholder="you@example.com"
                className="mt-2 w-full rounded-lg border border-border bg-white px-4 py-3 text-sm text-foreground outline-none transition placeholder:text-muted/70 focus:border-primary-dark focus:ring-3 focus:ring-primary-dark/15"
              />
            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-semibold text-secondary">
                Password
              </label>
              <input
                id="password"
                name="password"
                type="password"
                autoComplete="current-password"
                required
                placeholder="Enter your password"
                className="mt-2 w-full rounded-lg border border-border bg-white px-4 py-3 text-sm text-foreground outline-none transition placeholder:text-muted/70 focus:border-primary-dark focus:ring-3 focus:ring-primary-dark/15"
              />
            </div>

            <button
              type="submit"
              className="w-full rounded-lg bg-primary-dark px-6 py-3.5 text-sm font-semibold text-white shadow-[0_10px_24px_rgba(40,107,53,0.18)] transition hover:bg-secondary"
            >
              Sign in
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}

export default Signin