
const cron = require("node-cron");

const Employee = require("./models/Employee");
const PushSubscription = require("./models/PushSubscription");
const ReminderLog = require("./models/ReminderLog");
const sendNotification = require("./pushNotification");

// Run every day at 9:00 AM (India time)
cron.schedule(
  "0 9 * * *",
  async () => {
    try {
      console.log("Checking tomorrow's birthdays...");

      // Get current date in India
      const parts = new Intl.DateTimeFormat("en-IN", {
        timeZone: "Asia/Kolkata",
        year: "numeric",
        month: "numeric",
        day: "numeric"
      }).formatToParts(new Date());

      const dateParts = {};

      parts.forEach((part) => {
        dateParts[part.type] = Number(part.value);
      });

      // Calculate tomorrow's date
      const tomorrow = new Date(
        Date.UTC(
          dateParts.year,
          dateParts.month - 1,
          dateParts.day + 1
        )
      );

      const tomorrowMonth = tomorrow.getUTCMonth();
      const tomorrowDate = tomorrow.getUTCDate();

      // Find employees whose birthday is tomorrow
      const employees = await Employee.find();

      const birthdayEmployees = employees.filter((employee) => {
        const dob = new Date(employee.dateOfBirth);

        return (
          dob.getUTCMonth() === tomorrowMonth &&
          dob.getUTCDate() === tomorrowDate
        );
      });

      if (birthdayEmployees.length === 0) {
        console.log("No birthdays tomorrow.");
        return;
      }

      // Get saved browser subscriptions
      const subscriptions = await PushSubscription.find();

      if (subscriptions.length === 0) {
        console.log("No subscriptions found!");
        return;
      }

      // Reminder date
      const reminderDate = tomorrow.toISOString().split("T")[0];

      for (const employee of birthdayEmployees) {

        // Check duplicate reminder
        const existingReminder = await ReminderLog.findOne({
          employeeId: employee._id,
          reminderDate: reminderDate
        });

        if (existingReminder) {
          console.log(`Reminder already sent for ${employee.name}`);
          continue;
        }

        // Send notification
        for (const item of subscriptions) {
          await sendNotification(item.subscription, {
            title: "BirthdayHub 🎂",
            body: `Tomorrow is ${employee.name}'s Birthday! Don't forget to create the birthday poster today! 🎨`
          });
        }

        // Save reminder record
        await ReminderLog.create({
          employeeId: employee._id,
          reminderDate: reminderDate
        });

        console.log(`Reminder saved for ${employee.name}`);
      }

      console.log("Birthday reminder check completed!");

    } catch (error) {
      console.log("Birthday Scheduler Error:", error.message);
    }
  },
  {
    timezone: "Asia/Kolkata"
  }
);

console.log("Birthday Scheduler Started! 🎂");
