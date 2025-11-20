import { connectRabbitMQ } from "./connectRabbit.js";

async function startWorker() {
  const connection = await connectRabbitMQ();
  const channel = await connection.createChannel();

  const queue = "notif_queue";
  await channel.assertQueue(queue, { durable: true });

  console.log("📩 Worker NOTIF menunggu pesan...");

  channel.consume(queue, (msg) => {
    console.log("🔔 NOTIF:", msg.content.toString());
    channel.ack(msg);
  });
}

startWorker();
