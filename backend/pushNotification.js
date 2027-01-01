const webpush = require("web-push");

require("dotenv").config();

webpush.setVapidDetails(
  "mailto:admin@birthdayhub.com",
  process.env.VAPID_PUBLIC_KEY,
  process.env.VAPID_PRIVATE_KEY
);

const sendNotification = async (subscription, payload) => {
  try {
    await webpush.sendNotification(
      subscription,
      JSON.stringify(payload)
    );

    console.log("Notification sent successfully!");
  } catch (error) {
    console.log("Notification Error:", error);
  }
};

module.exports = sendNotification;