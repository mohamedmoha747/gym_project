import { useEffect, useMemo, useState } from "react";
import { fetchStudents, addStudent, updateStudent, deleteStudent } from "../../services/studentService";
import { useToast } from "../../context/ToastContext";
import Modal from "../../components/Modal";
import Table from "../../components/Table";

const initialForm = {
  name: "",
  age: "",
  phone: "",
  plan: "Monthly",
  joinDate: "",
  expiryDate: "",
};

export default function Students() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filter, setFilter] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(initialForm);
  const { addToast } = useToast();

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      setError(null);
      try {
        const data = await fetchStudents();
        setStudents(data);
      } catch (err) {
        setError(err.message);
        addToast(err.message, "error");
      } finally {
        setLoading(false);
      }
    };

    load();
  }, [addToast]);

  const filtered = useMemo(() => {
    if (!filter) return students;
    const term = filter.toLowerCase();
    return students.filter(
      (s) =>
        s.name.toLowerCase().includes(term) ||
        s.plan.toLowerCase().includes(term) ||
        s.phone.toLowerCase().includes(term)
    );
  }, [students, filter]);

  const resetForm = () => {
    setForm(initialForm);
    setEditing(null);
  };

  const openAdd = () => {
    resetForm();
    setShowModal(true);
  };

  const openEdit = (student) => {
    setForm({
      name: student.name,
      age: student.age,
      phone: student.phone,
      plan: student.plan,
      joinDate: student.joinDate,
      expiryDate: student.expiryDate,
    });
    setEditing(student);
    setShowModal(true);
  };

  const onSave = async () => {
    const payload = {
      name: form.name,
      age: Number(form.age),
      phone: form.phone,
      plan: form.plan,
      joinDate: form.joinDate,
      expiryDate: form.expiryDate,
    };

    try {
      if (editing) {
        await updateStudent(editing.id, payload);
        setStudents((prev) => prev.map((s) => (s.id === editing.id ? { ...s, ...payload } : s)));
        addToast("Student updated", "success");
      } else {
        const newStudent = await addStudent(payload);
        setStudents((prev) => [newStudent, ...prev]);
        addToast("Student added", "success");
      }
      setShowModal(false);
      resetForm();
    } catch (err) {
      addToast(err.message, "error");
    }
  };

  const onDelete = async (student) => {
    if (!window.confirm(`Delete ${student.name}?`)) return;
    try {
      await deleteStudent(student.id);
      setStudents((prev) => prev.filter((s) => s.id !== student.id));
      addToast("Student deleted", "success");
    } catch (err) {
      addToast(err.message, "error");
    }
  };

  const columns = [
    { header: "Name", accessor: "name" },
    { header: "Age", accessor: "age" },
    { header: "Phone", accessor: "phone" },
    { header: "Plan", accessor: "plan" },
    { header: "Join Date", accessor: "joinDate" },
    { header: "Expiry", accessor: "expiryDate" },
    {
      header: "Actions",
      accessor: (row) => (
        <div className="d-flex gap-2">
          <button className="btn btn-sm btn-outline-primary" onClick={() => openEdit(row)}>
            Edit
          </button>
          <button className="btn btn-sm btn-outline-danger" onClick={() => onDelete(row)}>
            Delete
          </button>
        </div>
      ),
    },
  ];

  return (
    <div>
      <div className="d-flex align-items-center justify-content-between mb-3">
        <h3 className="mb-0">Students</h3>
        <div className="d-flex gap-2">
          <input
            type="search"
            className="form-control"
            placeholder="Search students..."
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
          />
          <button className="btn btn-primary" onClick={openAdd}>
            + Add Student
          </button>
        </div>
      </div>

      {error ? <div className="alert alert-danger">{error}</div> : null}

      <Table columns={columns} data={loading ? [] : filtered} emptyMessage={loading ? "Loading..." : "No students found."} />

      {showModal ? (
        <Modal
          title={editing ? "Edit Student" : "Add Student"}
          onClose={() => setShowModal(false)}
          actions={
            <button className="btn btn-primary" onClick={onSave}>
              {editing ? "Update" : "Create"}
            </button>
          }
        >
          <form className="row g-3">
            <div className="col-12">
              <label className="form-label">Name</label>
              <input
                className="form-control"
                value={form.name}
                onChange={(e) => setForm((prev) => ({ ...prev, name: e.target.value }))}
                placeholder="Member name"
              />
            </div>
            <div className="col-md-6">
              <label className="form-label">Age</label>
              <input
                type="number"
                className="form-control"
                value={form.age}
                onChange={(e) => setForm((prev) => ({ ...prev, age: e.target.value }))}
                placeholder="Age"
              />
            </div>
            <div className="col-md-6">
              <label className="form-label">Phone</label>
              <input
                className="form-control"
                value={form.phone}
                onChange={(e) => setForm((prev) => ({ ...prev, phone: e.target.value }))}
                placeholder="Phone number"
              />
            </div>
            <div className="col-md-6">
              <label className="form-label">Membership Plan</label>
              <select
                className="form-select"
                value={form.plan}
                onChange={(e) => setForm((prev) => ({ ...prev, plan: e.target.value }))}
              >
                <option>Monthly</option>
                <option>Quarterly</option>
                <option>Yearly</option>
              </select>
            </div>
            <div className="col-md-6">
              <label className="form-label">Join Date</label>
              <input
                type="date"
                className="form-control"
                value={form.joinDate}
                onChange={(e) => setForm((prev) => ({ ...prev, joinDate: e.target.value }))}
              />
            </div>
            <div className="col-md-6">
              <label className="form-label">Expiry Date</label>
              <input
                type="date"
                className="form-control"
                value={form.expiryDate}
                onChange={(e) => setForm((prev) => ({ ...prev, expiryDate: e.target.value }))}
              />
            </div>
          </form>
        </Modal>
      ) : null}
    </div>
  );
}
