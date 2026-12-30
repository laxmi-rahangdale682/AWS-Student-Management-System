const API = "/api/students";

const form = document.getElementById("studentForm");
const list = document.getElementById("studentList");

async function loadStudents() {
  try {
    const response = await fetch(API);
    const students = await response.json();

    list.innerHTML = "";

    if (students.length === 0) {
      list.textContent = "No students found.";
      return;
    }

    students.forEach(student => {
      const div = document.createElement("div");
      div.className = "student";

      const info = document.createElement("div");
      info.textContent =
        `${student.name} | ${student.email} | ${student.course}`;

      const actions = document.createElement("div");
      actions.className = "actions";

      const edit = document.createElement("button");
      edit.textContent = "Edit";
      edit.onclick = () => {
        document.getElementById("studentId").value = student.id;
        document.getElementById("name").value = student.name;
        document.getElementById("email").value = student.email;
        document.getElementById("course").value = student.course;
      };

      const del = document.createElement("button");
      del.textContent = "Delete";
      del.className = "delete";
      del.onclick = async () => {
        if (confirm("Delete this student?")) {
          await fetch(`${API}/${student.id}`, { method: "DELETE" });
          loadStudents();
        }
      };

      actions.append(edit, del);
      div.append(info, actions);
      list.append(div);
    });
  } catch (error) {
    list.textContent = "Unable to load students.";
  }
}

form.addEventListener("submit", async event => {
  event.preventDefault();

  const id = document.getElementById("studentId").value;

  const student = {
    name: document.getElementById("name").value,
    email: document.getElementById("email").value,
    course: document.getElementById("course").value
  };

  const method = id ? "PUT" : "POST";
  const url = id ? `${API}/${id}` : API;

  const response = await fetch(url, {
    method,
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(student)
  });

  if (response.ok) {
    form.reset();
    document.getElementById("studentId").value = "";
    loadStudents();
  } else {
    alert("Unable to save student. Check email or server.");
  }
});

loadStudents();
