import amqp from "amqplib";

const queue = "hello";

const sendMessage = async () => {
  try {
    const connection = await amqp.connect("amqp://rabbitmq");
    const channel = await connection.createChannel();

    await channel.assertQueue(queue, { durable: false });

    const message = "Halo dari RabbitMQ (docker)!";
    channel.sendToQueue(queue, Buffer.from(message));

    console.log("📤 Terkirim:", message);

    await channel.close();
    await connection.close();
  } catch (error) {
    console.error("❌ Gagal mengirim:", error);
  }
};

sendMessage();
