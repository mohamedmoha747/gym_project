import api from "./api";

const STORAGE_KEY = "gym_fees";

const defaultFees = [
  {
    id: "f1",
    studentId: "s1",
    studentName: "Harun",
    amount: 2000,
    dueDate: "2026-03-25",
    paid: false,
    paidOn: null,
  },
  {
    id: "f2",
    studentId: "s2",
    studentName: "Lathif",
    amount: 2500,
    dueDate: "2026-04-10",
    paid: true,
    paidOn: "2026-03-12",
  },
];

function readLocal() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [...defaultFees];
    return JSON.parse(raw);
  } catch {
    return [...defaultFees];
  }
}

function writeLocal(data) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

export async function fetchFees() {
  try {
    // const { data } = await api.get("/fees");
    return readLocal();
  } catch (error) {
    throw new Error("Unable to load fees");
  }
}

export async function addFee(fee) {
  try {
    const existing = readLocal();
    const newFee = { ...fee, id: `f_${Date.now()}`, paid: false, paidOn: null };
    const updated = [newFee, ...existing];
    writeLocal(updated);
    // await api.post("/fees", newFee);
    return newFee;
  } catch (error) {
    throw new Error("Unable to create fee entry");
  }
}

export async function updateFeeStatus(id, paid) {
  try {
    const existing = readLocal();
    const updated = existing.map((f) =>
      f.id === id
        ? { ...f, paid, paidOn: paid ? new Date().toISOString().slice(0, 10) : null }
        : f
    );
    writeLocal(updated);
    // await api.put(`/fees/${id}`, { paid });
    return updated.find((f) => f.id === id);
  } catch (error) {
    throw new Error("Unable to update fee status");
  }
}
