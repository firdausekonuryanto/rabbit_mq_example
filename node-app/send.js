import { connectRabbitMQ } from "./connectRabbit.js";

async function sendMessage() {
  const connection = await connectRabbitMQ();
  const channel = await connection.createChannel();

  await channel.assertQueue("email_queue", { durable: true });
  await channel.assertQueue("notif_queue", { durable: true });

  channel.sendToQueue("email_queue", Buffer.from("Email: Selamat datang!"));
  channel.sendToQueue("notif_queue", Buffer.from("Notifikasi: Ada event baru"));

  console.log("📤 Pesan dikirim!");
  setTimeout(() => connection.close(), 500);
}

sendMessage();
