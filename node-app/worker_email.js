import { connectRabbitMQ } from "./connectRabbit.js";

async function startWorker() {
  const connection = await connectRabbitMQ();
  const channel = await connection.createChannel();

  const queue = "email_queue";
  await channel.assertQueue(queue, { durable: true });

  console.log("📩 Worker EMAIL menunggu pesan...");

  channel.consume(queue, (msg) => {
    console.log("📬 EMAIL:", msg.content.toString());
    channel.ack(msg);
  });
}

startWorker();
