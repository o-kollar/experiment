import webpush from "web-push";
const { VAPID_PUBLIC_KEY, VAPID_PRIVATE_KEY, VAPID_SUBJECT, PUSH_SUBSCRIPTION, PUSH_TITLE, PUSH_BODY } = process.env;
for (const [k, v] of Object.entries({ VAPID_PUBLIC_KEY, VAPID_PRIVATE_KEY, PUSH_SUBSCRIPTION }))
  if (!v) { console.error(`Missing ${k}`); process.exit(1); }
webpush.setVapidDetails(VAPID_SUBJECT || "mailto:push@example.com", VAPID_PUBLIC_KEY, VAPID_PRIVATE_KEY);
const subscription = JSON.parse(PUSH_SUBSCRIPTION);
const payload = JSON.stringify({ title: PUSH_TITLE || "Push Experiment", body: PUSH_BODY || "Hello from GitHub Actions", url: "./" });
try {
  const res = await webpush.sendNotification(subscription, payload);
  console.log("Push sent, status:", res.statusCode);
} catch (err) {
  console.error("Push failed:", err.statusCode, err.body || err.message);
  if (err.statusCode === 404 || err.statusCode === 410)
    console.error("Subscription expired/gone — re-subscribe in the PWA and update PUSH_SUBSCRIPTION.");
  process.exit(1);
}
