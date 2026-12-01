#!/usr/bin/env node
/**
 * Suite Intégrité Financière, Fiscalité Allemande (19 % / 7 %), Audit Trail SHA-256
 * & Durcissement OWASP (Magic Bytes Uploads, Sliding-Window Rate Limit, Sanitization).
 *
 * Run: npm run test:financial
 */
import test from "node:test"
import assert from "node:assert/strict"
import {
  calculateTaxFromTtc,
  calculateInvoiceTotalsFromGrossTtc,
  roundMoney,
} from "../lib/tax/calculate-tax.ts"
import {
  validateImageMagicBytes,
  checkSlidingWindowRateLimit,
  resetRateLimitBucketsForTests,
  sanitizeAuditMetadata,
  computeAuditChainHash,
  verifyAuditChain,
} from "../lib/security/hardening.ts"

test("Financial 1: German dual VAT (19% dine-in & 7% takeaway) preserves exact integer-cent invariant HT + TVA === TTC", () => {
  const samplePrices = [0.5, 3.5, 9.99, 11.5, 19.9, 24.95, 37.83, 149.99, 1234.56]
  for (const vat of [19, 7]) {
    for (const ttc of samplePrices) {
      const b = calculateTaxFromTtc(ttc, vat)
      assert.equal(
        roundMoney(b.ht + b.tva),
        b.ttc,
        `Invariant HT+TVA=TTC violé pour ${ttc} € à ${vat}%`,
      )
      assert.ok(b.ht >= 0 && b.tva >= 0)
    }
  }
})

test("Financial 2: Discount capping prevents negative invoices even when discount exceeds gross TTC", () => {
  const res = calculateInvoiceTotalsFromGrossTtc(42.5, 100.0, 19)
  assert.equal(res.grossTtc, 42.5)
  assert.equal(res.discount_amount, 42.5)
  assert.equal(res.total, 0)
  assert.equal(res.tva_amount, 0)
  assert.equal(res.subtotalHt, 0)

  const normal = calculateInvoiceTotalsFromGrossTtc(100.0, 15.0, 19)
  assert.equal(normal.total, 85.0)
  assert.equal(roundMoney(normal.subtotalHt + normal.tva_amount), 85.0)
})

test("Financial 3: Negative TTC amount is rejected strictly", () => {
  assert.throws(() => calculateTaxFromTtc(-10, 19), /Invalid TTC amount/)
})

test("OWASP Upload 4: Magic-byte validator accepts genuine PNG/JPEG/WebP and rejects spoofed HTML/SVG", () => {
  const png = new Uint8Array([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 0, 0, 0, 0])
  const jpg = new Uint8Array([0xff, 0xd8, 0xff, 0xe0, 0, 0x10, 0x4a, 0x46, 0x49, 0x46, 0, 1])
  const webp = new Uint8Array([0x52, 0x49, 0x46, 0x46, 0, 0, 0, 0, 0x57, 0x45, 0x42, 0x50])
  const spoofedSvg = new TextEncoder().encode("<svg onload=alert(1)></svg>")

  assert.equal(validateImageMagicBytes(png, "image/png").ok, true)
  assert.equal(validateImageMagicBytes(jpg, "image/jpeg").ok, true)
  assert.equal(validateImageMagicBytes(webp, "image/webp").ok, true)
  // MIME mismatch rejected
  assert.equal(validateImageMagicBytes(png, "image/jpeg").ok, false)
  // Spoofed XSS SVG pretending to be image/png rejected
  assert.equal(validateImageMagicBytes(spoofedSvg, "image/png").ok, false)
})

test("OWASP RateLimit 5: Sliding-window rate limiter blocks bursts cleanly and resets after window", () => {
  resetRateLimitBucketsForTests()
  const now = 1_700_000_000_000
  assert.equal(checkSlidingWindowRateLimit("ip:1", 2, 60_000, now).allowed, true)
  assert.equal(checkSlidingWindowRateLimit("ip:1", 2, 60_000, now + 100).allowed, true)
  const blocked = checkSlidingWindowRateLimit("ip:1", 2, 60_000, now + 200)
  assert.equal(blocked.allowed, false)
  assert.equal(blocked.remaining, 0)
  // After 61s window expires -> allowed again
  assert.equal(checkSlidingWindowRateLimit("ip:1", 2, 60_000, now + 61_000).allowed, true)
})

test("Audit Trail 6: Metadata sanitizer strips sensitive keys and SHA-256 chain detects post-hoc tampering", () => {
  const clean = sanitizeAuditMetadata({
    amount: 45.5,
    client_secret: "pi_secret_12345",
    nested: { iban: "DE89370400440532013000", method: "card" },
  })
  assert.equal(clean.amount, 45.5)
  assert.equal(clean.client_secret, "[REDACTED]")
  assert.equal(clean.nested.iban, "[REDACTED]")
  assert.equal(clean.nested.method, "card")

  const e1Base = {
    timestamp: "2026-11-29T12:00:00Z",
    actorId: "admin-1",
    action: "PRICE_UPDATE",
    entityType: "product",
    entityId: "prod-1",
    correlationId: "corr-1",
  }
  const h1 = computeAuditChainHash("GENESIS", e1Base)
  const e2Base = {
    timestamp: "2026-11-29T12:01:00Z",
    actorId: "cashier-1",
    action: "INVOICE_PAID",
    entityType: "invoice",
    entityId: "inv-1",
    correlationId: "corr-2",
  }
  const h2 = computeAuditChainHash(h1, e2Base)

  const validChain = [
    { ...e1Base, previousHash: "GENESIS", hash: h1 },
    { ...e2Base, previousHash: h1, hash: h2 },
  ]
  assert.deepEqual(verifyAuditChain(validChain), { valid: true, checkedCount: 2, brokenAtIndex: null })

  // Tamper entry 1 action -> chain verification MUST detect tampering at index 0
  const tampered = [
    { ...validChain[0], action: "INVOICE_DELETED" },
    validChain[1],
  ]
  const res = verifyAuditChain(tampered)
  assert.equal(res.valid, false)
  assert.equal(res.brokenAtIndex, 0)
})
