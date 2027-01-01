
const express = require("express");
const router = express.Router();

const PushSubscription = require("../models/PushSubscription");
const sendNotification = require("../pushNotification");

// Save or Update Push Subscription
router.post("/subscribe", async (req, res) => {
  try {
    const subscription = await PushSubscription.findOneAndUpdate(
      { "subscription.endpoint": req.body.endpoint },
      {
        $set: {
          subscription: req.body
        }
      },
      {
        upsert: true,
        new: true
      }
    );

    res.status(201).json({
      message: "Subscription saved successfully!"
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
});

// Get VAPID Public Key
router.get("/public-key", (req, res) => {
  res.json({
    publicKey: process.env.VAPID_PUBLIC_KEY
  });
});

// Test Push Notification
router.post("/test", async (req, res) => {
  try {
    const subscriptions = await PushSubscription.find();

    if (subscriptions.length === 0) {
      return res.status(404).json({
        message: "No subscriptions found!"
      });
    }

    for (const item of subscriptions) {
      await sendNotification(item.subscription, {
        title: "BirthdayHub 🎂",
        body: "Tomorrow is Rahul's Birthday! Don't forget to create the birthday poster today! 🎨"
      });
    }

    res.json({
      message: "Test notification sent!"
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
});

module.exports = router;
