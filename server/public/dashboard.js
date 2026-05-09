const tableBody = document.getElementById("employeeTableBody");
const messageEl = document.getElementById("message");
const logoutBtn = document.getElementById("logoutBtn");
const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");
const resetBtn = document.getElementById("resetBtn");
const addEmployeeBtn = document.getElementById("addEmployeeBtn");
const employeeModal = document.getElementById("employeeModal");
const employeeForm = document.getElementById("employeeForm");
const cancelEmployeeBtn = document.getElementById("cancelEmployeeBtn");

const setMessage = (text, type) => {
  messageEl.textContent = text;
  messageEl.className = `message ${type || ""}`.trim();
};

const handleUnauthorized = () => {
  window.location.href = "/login.html";
};

const safeFetch = async (url, options = {}) => {
  const response = await fetch(url, {
    ...options,
    credentials: "include",
  });

  if (response.status === 401) {
    handleUnauthorized();
    throw new Error("Unauthorized");
  }

  return response;
};

const renderEmployees = (employees) => {
  tableBody.innerHTML = "";

  if (employees.length === 0) {
    const row = document.createElement("tr");
    row.innerHTML = `<td colspan="9">No employees found</td>`;
    tableBody.appendChild(row);
    return;
  }

  employees.forEach((employee) => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${employee.id}</td>
      <td>${employee.first_name} ${employee.last_name}</td>
      <td>${employee.email}</td>
      <td>${employee.phone || "-"}</td>
      <td>${employee.department}</td>
      <td>${employee.role}</td>
      <td>${employee.salary}</td>
      <td>${String(employee.hire_date).slice(0, 10)}</td>
      <td>
        <div class="inline-actions">
          <button type="button" class="secondary" data-action="edit" data-id="${employee.id}">Edit</button>
          <button type="button" class="danger" data-action="delete" data-id="${employee.id}">Delete</button>
        </div>
      </td>
    `;
    tableBody.appendChild(row);
  });
};

const loadEmployees = async (searchTerm = "") => {
  try {
    const query = searchTerm.trim();
    const endpoint = query
      ? `/employees?search=${encodeURIComponent(query)}`
      : "/employees";
    const response = await safeFetch(endpoint);
    const data = await response.json();

    if (!response.ok) {
      setMessage(data.error || "Failed to load employees.", "error");
      return;
    }

    renderEmployees(data);
  } catch (error) {
    if (error.message !== "Unauthorized") {
      setMessage("Unable to load employee data.", "error");
    }
  }
};

tableBody.addEventListener("click", async (event) => {
  const target = event.target;
  const action = target.getAttribute("data-action");
  const id = target.getAttribute("data-id");

  if (!action || !id) {
    return;
  }

  if (action === "edit") {
    setMessage("Edit form is not available in this compact dashboard view.", "success");
    return;
  }

  if (action === "delete") {
    const confirmed = window.confirm("Are you sure you want to delete this employee?");
    if (!confirmed) {
      return;
    }

    try {
      const response = await safeFetch(`/employees/${id}`, {
        method: "DELETE",
      });
      const data = await response.json();

      if (!response.ok) {
        setMessage(data.error || "Failed to delete employee.", "error");
        return;
      }

      setMessage(data.message || "Employee deleted successfully.", "success");
      await loadEmployees(searchInput.value);
    } catch (error) {
      if (error.message !== "Unauthorized") {
        setMessage("Unable to delete employee.", "error");
      }
    }
  }
});

searchBtn.addEventListener("click", async () => {
  await loadEmployees(searchInput.value);
});

searchInput.addEventListener("keydown", async (event) => {
  if (event.key === "Enter") {
    event.preventDefault();
    await loadEmployees(searchInput.value);
  }
});

resetBtn.addEventListener("click", async () => {
  searchInput.value = "";
  await loadEmployees();
});

addEmployeeBtn.addEventListener("click", () => {
  employeeModal.classList.add("show");
});

const closeEmployeeModal = () => {
  employeeModal.classList.remove("show");
  employeeForm.reset();
};

employeeForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  const formData = {
    first_name: document.getElementById("first_name").value.trim(),
    last_name: document.getElementById("last_name").value.trim(),
    email: document.getElementById("email").value.trim(),
    phone: document.getElementById("phone").value.trim(),
    department: document.getElementById("department").value.trim(),
    role: document.getElementById("role").value.trim(),
    salary: document.getElementById("salary").value,
    hire_date: document.getElementById("hire_date").value,
  };

  try {
    const response = await safeFetch("/employees", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(formData),
    });

    const data = await response.json();

    if (!response.ok) {
      const errorMessage = data.error || "Failed to create employee.";
      setMessage(errorMessage, "error");
      window.alert(errorMessage);
      return;
    }

    closeEmployeeModal();
    setMessage("Employee created successfully.", "success");
    await loadEmployees(searchInput.value);
  } catch (error) {
    if (error.message !== "Unauthorized") {
      setMessage("Unable to create employee.", "error");
      window.alert("Unable to create employee.");
    }
  }
});

cancelEmployeeBtn.addEventListener("click", () => {
  closeEmployeeModal();
});

employeeModal.addEventListener("click", (event) => {
  if (event.target === employeeModal || event.target.classList.contains("modal-overlay")) {
    closeEmployeeModal();
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && employeeModal.classList.contains("show")) {
    closeEmployeeModal();
  }
});

logoutBtn.addEventListener("click", async () => {
  try {
    const response = await safeFetch("/auth/logout", {
      method: "POST",
    });
    const data = await response.json();

    if (!response.ok) {
      setMessage(data.error || "Logout failed.", "error");
      return;
    }

    window.location.href = "/login.html";
  } catch (error) {
    if (error.message !== "Unauthorized") {
      setMessage("Unable to logout.", "error");
    }
  }
});

loadEmployees();
