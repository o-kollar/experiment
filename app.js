const VAPID_PUBLIC_KEY = "BIC1YH5M5jjghDXMQNui0uG3UBo_kjOIOjETXpnI5bLseEjlwtqzaaGm5PNEjvqjcnCMsyg6GcAGEN5MzLzBYUs";
const statusEl = document.getElementById("status");
const subEl = document.getElementById("subscription");
function setStatus(t) { statusEl.textContent = t; }
function urlBase64ToUint8Array(base64String) {
  const padding = "=".repeat((4 - (base64String.length % 4)) % 4);
  const base64 = (base64String + padding).replace(/-/g, "+").replace(/_/g, "/");
  const raw = atob(base64);
  return Uint8Array.from([...raw].map((c) => c.charCodeAt(0)));
}
async function registerSW() {
  if (!("serviceWorker" in navigator)) throw new Error("Service workers not supported");
  return navigator.serviceWorker.register("sw.js");
}
async function showExisting() {
  const reg = await registerSW();
  const sub = await reg.pushManager.getSubscription();
  if (sub) { subEl.value = JSON.stringify(sub); setStatus("Already subscribed."); }
  else setStatus("Not subscribed yet.");
  return reg;
}
document.getElementById("subscribe").addEventListener("click", async () => {
  try {
    const permission = await Notification.requestPermission();
    if (permission !== "granted") { setStatus("Notification permission: " + permission); return; }
    const reg = await registerSW();
    await navigator.serviceWorker.ready;
    let sub = await reg.pushManager.getSubscription();
    if (!sub) sub = await reg.pushManager.subscribe({
      userVisibleOnly: true,
      applicationServerKey: urlBase64ToUint8Array(VAPID_PUBLIC_KEY),
    });
    subEl.value = JSON.stringify(sub);
    setStatus("Subscribed. Copy the JSON into the PUSH_SUBSCRIPTION secret.");
  } catch (e) { setStatus("Error: " + e.message); }
});
document.getElementById("test").addEventListener("click", async () => {
  const permission = await Notification.requestPermission();
  if (permission !== "granted") { setStatus("Notification permission: " + permission); return; }
  const reg = await registerSW();
  await reg.showNotification("Local test", { body: "This notification came from the PWA itself.", icon: "icon.svg" });
});
document.getElementById("copy").addEventListener("click", async () => {
  if (!subEl.value) return;
  await navigator.clipboard.writeText(subEl.value);
  setStatus("Subscription copied.");
});
showExisting().catch((e) => setStatus("Error: " + e.message));
