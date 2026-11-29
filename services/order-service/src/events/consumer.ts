import amqp from "amqplib"

const QUEUE = "order.events"

export async function startOrderEventsConsumer(log: { info: (o: unknown, m?: string) => void }) {
  const url = process.env.RABBITMQ_URL
  if (!url?.trim()) {
    log.info("RabbitMQ consumer disabled (no RABBITMQ_URL)")
    return
  }
  const conn = await amqp.connect(url)
  const ch = await conn.createChannel()
  await ch.assertQueue(QUEUE, { durable: true })
  await ch.prefetch(10)

  void ch.consume(
    QUEUE,
    (msg) => {
      if (!msg) return
      try {
        const body = JSON.parse(msg.content.toString()) as Record<string, unknown>
        log.info({ routingKey: msg.fields.routingKey, body }, "order event consumed")
        ch.ack(msg)
      } catch (e) {
        log.info({ err: e }, "order event parse failed — nack")
        ch.nack(msg, false, false)
      }
    },
    { noAck: false },
  )
  log.info({ queue: QUEUE }, "order events consumer started")
}