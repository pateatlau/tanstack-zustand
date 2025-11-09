// Start MSW only in dev and only once.
if (import.meta.env.DEV) {
  const { worker } = await import('./mocks/browser')
  // @ts-expect-error dev flag
  if (!window.__MSW_STARTED__) {
    await worker.start({ serviceWorker: { url: '/mockServiceWorker.js' } })
    // @ts-expect-error dev flag
    window.__MSW_STARTED__ = true
  }
}
