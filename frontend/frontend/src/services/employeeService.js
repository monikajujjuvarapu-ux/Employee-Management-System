const BASE_URL = "https://employee-management-system-2-tz4y.onrender.com/api/employees";


// GET
export const getEmployees = async () => {
  const res = await fetch(BASE_URL);
  return await res.json();
};

// POST
export const addEmployee = async (data) => {
  const res = await fetch(BASE_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data)
  });
  return await res.json();
};

// DELETE
export const deleteEmployee = async (id) => {
  const res = await fetch(`${BASE_URL}/${id}`, {
    method: "DELETE"
  });
  return await res.json();
};

// PUT (🔥 YOU WERE MISSING THIS)
export const updateEmployee = async (id, data) => {
  const res = await fetch(`${BASE_URL}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data)
  });
  return await res.json();
};