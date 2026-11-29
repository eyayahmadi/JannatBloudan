import amqplib from "amqplib"

const EXCHANGE = "jannat.orders"

type AmqpConnection = Awaited<ReturnType<typeof amqplib.connect>>

let conn: AmqpConnection | null = null
let ch: amqplib.Channel | null = null

export async function getChannel(): Promise<amqplib.Channel | null> {
  const url = process.env.RABBITMQ_URL
  if (!url?.trim()) return null
  if (ch) return ch
  conn = await amqplib.connect(url)
  ch = await conn.createChannel()
  await ch.assertExchange(EXCHANGE, "topic", { durable: true })
  await ch.assertQueue("order.events", { durable: true })
  await ch.bindQueue("order.events", EXCHANGE, "order.*")
  await ch.assertQueue("order.events.dlq", { durable: true })
  return ch
}

export async function publishOrderEvent(routingKey: string, payload: Record<string, unknown>) {
  const channel = await getChannel()
  if (!channel) return false
  const body = Buffer.from(JSON.stringify({ ...payload, emittedAt: new Date().toISOString() }))
  channel.publish(EXCHANGE, routingKey, body, {
    persistent: true,
    contentType: "application/json",
  })
  return true
}