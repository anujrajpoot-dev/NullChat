function base64Encode(bytes: Uint8Array) {
  const binary = Array.from(bytes)
    .map((b) => String.fromCharCode(b))
    .join("")

  if (typeof btoa !== "undefined") {
    return btoa(binary)
  }

  return Buffer.from(binary, "binary").toString("base64")
}

function base64Decode(base64: string) {
  let binary: string

  if (typeof atob !== "undefined") {
    binary = atob(base64)
  } else {
    binary = Buffer.from(base64, "base64").toString("binary")
  }

  const bytes = new Uint8Array(binary.length)
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i)
  }

  return bytes
}

export function encryptMessage(message: string, key: string) {
  const encoder = new TextEncoder()
  const data = encoder.encode(message)
  const keyData = encoder.encode(key)

  const encrypted = data.map((byte, index) => byte ^ keyData[index % keyData.length])
  return base64Encode(encrypted)
}

export function decryptMessage(encrypted: string, key: string) {
  const encryptedData = base64Decode(encrypted)
  const keyData = new TextEncoder().encode(key)

  const decrypted = encryptedData.map((byte, index) => byte ^ keyData[index % keyData.length])
  return new TextDecoder().decode(decrypted)
}
