import amqp from "amqplib";

const RABBIT_URL = "amqp://rabbitmq";

async function connectRabbitMQ() {
    try {
        console.log("🔄 Mencoba koneksi ke RabbitMQ...");

        const connection = await amqp.connect(RABBIT_URL);
        console.log("✅ Terhubung ke RabbitMQ");

        const channel = await connection.createChannel();
        const queue = "hello";

        await channel.assertQueue(queue, { durable: false });

        console.log(`📩 Waiting for messages in ${queue}`);
        channel.consume(queue, (msg) => {
            console.log("📨 Pesan diterima:", msg.content.toString());
        });
    } catch (err) {
        console.log("❌ Gagal menerima:", err.message);
        console.log("⏳ Retry dalam 5 detik...");
        setTimeout(connectRabbitMQ, 5000);
    }
}

connectRabbitMQ();
http://localhost:15672
