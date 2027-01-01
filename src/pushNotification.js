import axios from "axios";

const enableNotifications = async () => {
  try {
    if (!("serviceWorker" in navigator)) {
      alert("Service Worker not supported!");
      return;
    }

    if (!("PushManager" in window)) {
      alert("Push notifications not supported!");
      return;
    }

    const permission = await Notification.requestPermission();

    if (permission !== "granted") {
      alert("Notification permission denied!");
      return;
    }

    const registration = await navigator.serviceWorker.register(
      "/service-worker.js"
    );

    const response = await axios.get(
      "http://localhost:5000/api/push/public-key"
    );

    const publicKey = response.data.publicKey;

    const subscription = await registration.pushManager.subscribe({
      userVisibleOnly: true,
      applicationServerKey: urlBase64ToUint8Array(publicKey)
    });

    await axios.post(
      "http://localhost:5000/api/push/subscribe",
      subscription
    );

    alert("Notifications Enabled Successfully!");

  } catch (error) {
    console.log("Notification Error:", error);
    alert("Failed to enable notifications!");
  }
};

function urlBase64ToUint8Array(base64String) {
  const padding = "=".repeat((4 - base64String.length % 4) % 4);

  const base64 = (base64String + padding)
    .replace(/-/g, "+")
    .replace(/_/g, "/");

  const rawData = window.atob(base64);

  return Uint8Array.from(
    [...rawData].map((char) => char.charCodeAt(0))
  );
}

export default enableNotifications;