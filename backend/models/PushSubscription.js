const mongoose = require("mongoose");

const pushSubscriptionSchema = new mongoose.Schema({
  subscription: {
    type: Object,
    required: true
  }
});

const PushSubscription = mongoose.model(
  "PushSubscription",
  pushSubscriptionSchema
);

module.exports = PushSubscription;