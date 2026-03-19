const STORAGE_KEY = "gym_students";

const defaultStudents = [
  {
    id: "s1",
    name: "Harun",
    age: 26,
    phone: "9876543210",
    plan: "Monthly",
    joinDate: "2026-02-14",
    expiryDate: "2026-03-14",
  },
  {
    id: "s2",
    name: "Lathif",
    age: 28,
    phone: "9123456780",
    plan: "Quarterly",
    joinDate: "2026-01-10",
    expiryDate: "2026-04-10",
  },
];

function readLocal() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [...defaultStudents];
    return JSON.parse(raw);
  } catch (err) {
    return [...defaultStudents];
  }
}

function writeLocal(data) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

export async function fetchStudents() {
  try {
    // Replace with real API call when backend is available
    // const { data } = await api.get("/students");
    const data = readLocal();
    return data;
  } catch {
    throw new Error("Unable to load students");
  }
}

export async function addStudent(student) {
  try {
    const existing = readLocal();
    const newStudent = { ...student, id: `s_${Date.now()}` };
    const updated = [newStudent, ...existing];
    writeLocal(updated);
    // await api.post("/students", newStudent);
    return newStudent;
  } catch (error) {
    throw new Error("Unable to add student");
  }
}

export async function updateStudent(id, updates) {
  try {
    const existing = readLocal();
    const updated = existing.map((s) => (s.id === id ? { ...s, ...updates } : s));
    writeLocal(updated);
    // await api.put(`/students/${id}`, updates);
    return updated.find((s) => s.id === id);
  } catch (error) {
    throw new Error("Unable to update student");
  }
}

export async function deleteStudent(id) {
  try {
    const existing = readLocal();
    const updated = existing.filter((s) => s.id !== id);
    writeLocal(updated);
    // await api.delete(`/students/${id}`);
    return true;
  } catch (error) {
    throw new Error("Unable to delete student");
  }
}
