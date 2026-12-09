export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ success: false, error: 'Method not allowed' })
  }

  const secret = process.env.TURNSTILE_SECRET_KEY
  if (!secret) {
    return res.status(500).json({
      success: false,
      error: 'Turnstile secret key is not configured on the server.',
    })
  }

  const token = req.body?.token
  if (!token || typeof token !== 'string') {
    return res.status(400).json({
      success: false,
      error: 'Missing Turnstile verification token.',
    })
  }

  try {
    const formData = new URLSearchParams()
    formData.append('secret', secret)
    formData.append('response', token)

    const ip =
      req.headers['cf-connecting-ip'] ||
      req.headers['x-forwarded-for']?.toString().split(',')[0]?.trim()
    if (ip) {
      formData.append('remoteip', ip)
    }

    const verifyRes = await fetch(
      'https://challenges.cloudflare.com/turnstile/v0/siteverify',
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: formData.toString(),
      }
    )

    const outcome = await verifyRes.json()
    if (!outcome.success) {
      return res.status(400).json({
        success: false,
        error: 'Verification failed. Please try again.',
        codes: outcome['error-codes'] ?? [],
      })
    }

    return res.status(200).json({ success: true })
  } catch {
    return res.status(500).json({
      success: false,
      error: 'Unable to verify Turnstile token right now.',
    })
  }
}
