import crypto from 'crypto'

export function verifyPaddleWebhook(body: any, signature: string): boolean {
  const publicKey = process.env.PADDLE_PUBLIC_KEY!
  
  // Sort the data
  const sorted: Record<string, any> = {}
  Object.keys(body).sort().forEach(key => {
    sorted[key] = body[key]
  })

  // Create query string
  const queryString = Object.keys(sorted)
    .map(key => `${key}=${sorted[key]}`)
    .join('&')

  // Verify signature
  const verifier = crypto.createVerify('sha1')
  verifier.update(queryString)
  
  // Decode the signature
  const paddleSignature = Buffer.from(signature, 'base64')
  
  return verifier.verify(publicKey, paddleSignature)
}

export function parsePaddleWebhook(body: string) {
  const params = new URLSearchParams(body)
  const data: any = {}
  
  for (const [key, value] of params.entries()) {
    data[key] = value
  }
  
  return data
}