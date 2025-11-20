import amqp from "amqplib";

export async function connectRabbitMQ() {
  const RABBIT_URL = "amqp://rabbitmq";

  while (true) {
    try {
      console.log("🔄 Mencoba connect ke RabbitMQ...");
      const connection = await amqp.connect(RABBIT_URL);
      console.log("✅ Berhasil konek ke RabbitMQ!");
      return connection;
    } catch (err) {
      console.log("❌ RabbitMQ belum siap, retry 5 detik...", err.message);
      await new Promise((resolve) => setTimeout(resolve, 5000));
    }
  }
}
