export async function verifyTurnstileToken(token) {
  if (!token) {
    return { success: false, error: 'Please complete the security check first.' }
  }
  try {
    const res = await fetch('/api/verify-turnstile', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ token }),
    })
    const data = await res.json().catch(() => ({}))
    if (!res.ok || !data.success) {
      return {
        success: false,
        error: data.error || 'Security verification failed. Please retry.',
      }
    }
    return { success: true }
  } catch {
    return {
      success: false,
      error: 'Unable to verify security check. Please try again.',
    }
  }
}
