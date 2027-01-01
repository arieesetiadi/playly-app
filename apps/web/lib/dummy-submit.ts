/**
 * UI-only placeholder for the auth API. Resolves after a short delay so the
 * loading state is visible; replace with the real request when the backend
 * lands.
 */
export function submitDummyForm(delayMs = 900): Promise<void> {
  return new Promise((resolve) => {
    setTimeout(resolve, delayMs)
  })
}
