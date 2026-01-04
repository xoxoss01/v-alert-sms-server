require("dotenv").config();

const express = require("express");
const axios = require("axios");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

const PORT = 5000;

// 🔐 IPROG credentials (from .env)
const IPROG_API_TOKEN = process.env.IPROG_API_TOKEN;
const RECEIVER = process.env.RECEIVER_NUMBER;

app.get("/", (req, res) => {
  res.send("✅ V-ALERT SMS Server Running");
});

app.post("/send-sms", async (req, res) => {
  try {
    const { type, latitude, longitude } = req.body;

    if (!type || !latitude || !longitude) {
      return res.status(400).json({ error: "Missing data" });
    }

    const message = `🚨 V-ALERT EMERGENCY
Type: ${type.toUpperCase()}
Location: https://maps.google.com/?q=${latitude},${longitude}
Time: ${new Date().toLocaleString()}`;

    // ✅ CORRECT IPROG API CALL
    const response = await axios.post(
      "https://www.iprogsms.com/api/v1/sms_messages",
      null,
      {
        params: {
          api_token: IPROG_API_TOKEN,
          phone_number: RECEIVER,
          message: message,
        },
      }
    );

    console.log("IPROG RESPONSE:", response.data);
    res.json({ success: true });
  } catch (error) {
    console.error("SMS Error:", error.response?.data || error.message);
    res.status(500).json({ error: "Failed to send SMS" });
  }
});

app.listen(PORT, () => {
  console.log(`🚀 SMS server running on port ${PORT}`);
});
