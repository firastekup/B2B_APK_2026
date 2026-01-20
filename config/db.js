const mongoose = require("mongoose");

// URI direct vers ta base locale novalearn
const MONGO_URI = "mongodb://localhost:27017/novalearn";

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(MONGO_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true
    });

    console.log(`✅ MongoDB connecté : ${conn.connection.host}`);
  } catch (error) {
    console.error(`❌ Erreur MongoDB : ${error.message}`);
    process.exit(1); // Quitte le processus en cas d'erreur
  }
};

module.exports = connectDB;
