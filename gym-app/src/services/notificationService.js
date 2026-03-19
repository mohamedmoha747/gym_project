import api from "./api";

const STORAGE_KEY = "gym_notifications";

const defaultNotifications = [
  {
    id: "n1",
    title: "Membership expiring soon",
    message: "Harun's monthly plan expires in 3 days.",
    type: "warning",
    date: "2026-03-22",
  },
  {
    id: "n2",
    title: "New payment received",
    message: "Payment received from Lathif for ₹2500.",
    type: "success",
    date: "2026-03-12",
  },
];

function readLocal() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [...defaultNotifications];
    return JSON.parse(raw);
  } catch {
    return [...defaultNotifications];
  }
}

function writeLocal(data) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

export async function fetchNotifications() {
  try {
    // const { data } = await api.get("/notifications");
    return readLocal();
  } catch (error) {
    throw new Error("Unable to load notifications");
  }
}

export async function addNotification(notification) {
  try {
    const existing = readLocal();
    const newNotification = { ...notification, id: `n_${Date.now()}` };
    const updated = [newNotification, ...existing];
    writeLocal(updated);
    return newNotification;
  } catch (error) {
    throw new Error("Unable to create notification");
  }
}
