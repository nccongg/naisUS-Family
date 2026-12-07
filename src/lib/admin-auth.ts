import { createHmac, timingSafeEqual } from "crypto"
import { cookies } from "next/headers"

const COOKIE_NAME = "naisus_admin"
const SESSION_AGE_SECONDS = 60 * 60 * 24 * 7

function sessionSecret() {
  return process.env.ADMIN_SESSION_SECRET || process.env.ADMIN_PASSWORD || ""
}

function signature(value: string) {
  return createHmac("sha256", sessionSecret()).update(value).digest("hex")
}

export function isAdminPasswordValid(candidate: string) {
  const password = process.env.ADMIN_PASSWORD || ""
  if (!password || !candidate) return false
  const expected = Buffer.from(password)
  const actual = Buffer.from(candidate)
  return expected.length === actual.length && timingSafeEqual(expected, actual)
}

export function createAdminSession() {
  const payload = `${Date.now() + SESSION_AGE_SECONDS * 1000}`
  return `${payload}.${signature(payload)}`
}

export function isValidAdminSession(value?: string) {
  if (!value || !sessionSecret()) return false
  const [expires, suppliedSignature] = value.split(".")
  if (!expires || !suppliedSignature || Number(expires) < Date.now()) return false
  const expected = Buffer.from(signature(expires))
  const actual = Buffer.from(suppliedSignature)
  return expected.length === actual.length && timingSafeEqual(expected, actual)
}

export async function isAdmin() {
  return isValidAdminSession(cookies().get(COOKIE_NAME)?.value)
}

export async function requireAdmin() {
  if (!(await isAdmin())) {
    const { redirect } = await import("next/navigation")
    redirect("/admin/login")
  }
}

export const ADMIN_COOKIE = COOKIE_NAME
export const ADMIN_SESSION_AGE_SECONDS_VALUE = SESSION_AGE_SECONDS
