const dns = require("dns");
const mongoose = require("mongoose");

async function connectToDB() {
  const mongoUri = process.env.MONGO_URI;

  if (!mongoUri) {
    throw new Error("MONGO_URI is not defined in .env");
  }

  if (mongoUri.startsWith("mongodb+srv://")) {
    const dnsServers = (process.env.MONGO_DNS_SERVERS || "8.8.8.8,1.1.1.1")
      .split(",")
      .map((server) => server.trim())
      .filter(Boolean);

    dns.setServers(dnsServers);
  }

  await mongoose.connect(mongoUri);
  console.log("connected to database");
}

module.exports = connectToDB;
