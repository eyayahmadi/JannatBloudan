import { NextResponse } from "next/server"
import { stripe } from "@/lib/stripe"
import { checkSlidingWindowRateLimit } from "@/lib/security/hardening"

type CreatePaymentBody = {
  amount: number
  currency?: string
  description?: string
  idempotencyKey?: string
}

const MIN_AMOUNT_CENTS = 50 // 0,50 EUR minimum Stripe
const MAX_AMOUNT_CENTS = 500_000 // 5 000,00 EUR plafond sécurité commande en ligne
const ALLOWED_CURRENCIES = new Set(["eur"])

export async function POST(request: Request) {
  try {
    if (!process.env.STRIPE_SECRET_KEY || !stripe) {
      return NextResponse.json({ error: "Stripe n'est pas configuré côté serveur." }, { status: 500 })
    }

    const clientIp =
      request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      request.headers.get("x-real-ip") ||
      "local"
    const rate = checkSlidingWindowRateLimit(`stripe_pi:${clientIp}`, 15, 60_000)
    if (!rate.allowed) {
      return NextResponse.json(
        { error: "Trop de tentatives de paiement. Merci de patienter une minute." },
        { status: 429, headers: { "Retry-After": String(Math.ceil(rate.resetInMs / 1000)) } },
      )
    }

    const body = (await request.json()) as CreatePaymentBody
    const amount = Math.round(Number(body.amount || 0))
    const currency = String(body.currency || "eur").toLowerCase().trim()

    if (!ALLOWED_CURRENCIES.has(currency)) {
      return NextResponse.json({ error: "Devise non supportée (EUR uniquement)." }, { status: 400 })
    }

    if (!Number.isFinite(amount) || amount < MIN_AMOUNT_CENTS || amount > MAX_AMOUNT_CENTS) {
      return NextResponse.json(
        { error: "Montant invalide pour le paiement (entre 0,50 € et 5 000,00 €)." },
        { status: 400 },
      )
    }

    const rawIdemKey =
      request.headers.get("idempotency-key") ||
      request.headers.get("x-idempotency-key") ||
      body.idempotencyKey
    const idempotencyKey =
      typeof rawIdemKey === "string" && rawIdemKey.trim().length >= 8 && rawIdemKey.trim().length <= 128
        ? rawIdemKey.trim()
        : undefined

    const paymentIntent = await stripe.paymentIntents.create(
      {
        amount,
        currency,
        automatic_payment_methods: { enabled: true },
        description: String(body.description ?? "Commande livraison").slice(0, 200),
        metadata: { origin: "delivery-checkout" },
      },
      idempotencyKey ? { idempotencyKey } : undefined,
    )

    if (!paymentIntent.client_secret) {
      return NextResponse.json({ error: "Impossible de générer un client_secret Stripe." }, { status: 500 })
    }

    return NextResponse.json({ clientSecret: paymentIntent.client_secret })
  } catch (error) {
    console.error("[stripe] PaymentIntent error", error)
    return NextResponse.json(
      { error: "Erreur lors de l'initialisation du paiement en ligne." },
      { status: 500 },
    )
  }
}
