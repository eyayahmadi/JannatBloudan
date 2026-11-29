import { createClient } from "@/lib/supabase/server"
import { type NextRequest, NextResponse } from "next/server"
import { apiGatewayBaseUrl, isApiGatewayEnabled } from "@/lib/microservices/gateway"

export async function GET() {
  if (isApiGatewayEnabled()) {
    try {
      const res = await fetch(`${apiGatewayBaseUrl()}/api/reservations`, { cache: "no-store" })
      const data = await res.json()
      return NextResponse.json(data, { status: res.status })
    } catch {
      return NextResponse.json({ error: "Gateway indisponible" }, { status: 502 })
    }
  }
  try {
    const supabase = await createClient()

    const { data, error } = await supabase
      .from("table_reservations")
      .select(
        "id, reservation_date, reservation_time, number_of_guests, guest_name, guest_email, guest_phone, special_requests, status"
      )
      .order("reservation_date", { ascending: false })
      .order("reservation_time", { ascending: false })

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 })
    }

    return NextResponse.json({ reservations: data ?? [] }, { status: 200 })
  } catch (error) {
    return NextResponse.json({ error: "Erreur serveur" }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const payload = await request.json()
    if (isApiGatewayEnabled()) {
      const body = {
        date: payload.date,
        time: payload.time,
        guests: payload.guests,
        name: payload.name,
        email: payload.email,
        phone: payload.phone,
        specialRequest: [
          payload.specialRequest,
          payload.tableNumber ? `Table: ${payload.tableNumber}` : null,
          payload.zone ? `Zone: ${payload.zone}` : null,
        ]
          .filter(Boolean)
          .join(" | "),
      }
      const res = await fetch(`${apiGatewayBaseUrl()}/api/reservations`, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(body),
      })
      const data = await res.json()
      return NextResponse.json(data, { status: res.status })
    }
    const requiredFields = ["date", "time", "guests", "name", "email", "phone"]

    for (const field of requiredFields) {
      if (!payload[field]) {
        return NextResponse.json({ error: `Champ manquant: ${field}` }, { status: 400 })
      }
    }

    const supabase = await createClient()

    const specialRequests = [
      payload.specialRequest,
      payload.tableNumber ? `Table: ${payload.tableNumber}` : null,
      payload.zone ? `Zone: ${payload.zone}` : null,
    ]
      .filter(Boolean)
      .join(" | ")

    const { data, error } = await supabase
      .from("table_reservations")
      .insert([
        {
          reservation_date: payload.date,
          reservation_time: payload.time,
          number_of_guests: payload.guests,
          guest_name: payload.name,
          guest_email: payload.email,
          guest_phone: payload.phone,
          special_requests: specialRequests || null,
        },
      ])
      .select()
      .single()

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 })
    }

    return NextResponse.json({ reservation: data }, { status: 201 })
  } catch (error) {
    return NextResponse.json({ error: "Erreur serveur" }, { status: 500 })
  }
}
