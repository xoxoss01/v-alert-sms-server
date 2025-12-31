const express = require("express");
const axios = require("axios");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 3000;

// IPROG API (set later in Render)
const IPROG_API_KEY = process.env.IPROG_API_KEY;
const RECEIVER = process.env.RECEIVER_NUMBER;

app.get("/", (req, res) => {
  res.send("✅ V-ALERT SMS Server is Running");
});

app.post("/send-sms", async (req, res) => {
  try {
    const { type, latitude, longitude } = req.body;

    if (!type || !latitude || !longitude) {
      return res.status(400).json({ error: "Missing data" });
    }

    const message = `
🚨 V-ALERT EMERGENCY
Type: ${type.toUpperCase()}
Location: https://maps.google.com/?q=${latitude},${longitude}
Time: ${new Date().toLocaleString()}
`;

    await axios.post("https://api.iprogtech.com/v1/sms/send", {
      api_key: IPROG_API_KEY,
      number: RECEIVER,
      message
    });

    res.json({ success: true });
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ error: "SMS failed" });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
