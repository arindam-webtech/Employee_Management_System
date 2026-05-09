const { pool } = require("../db");

const createEmployee = async (req, res) => {
  try {
    const {
      first_name,
      last_name,
      email,
      phone,
      department,
      role,
      salary,
      hire_date,
    } = req.body;

    const query = `
      INSERT INTO employees
      (first_name, last_name, email, phone, department, role, salary, hire_date)
      VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
      RETURNING *;
    `;

    const values = [
      first_name,
      last_name,
      email,
      phone || null,
      department,
      role,
      salary,
      hire_date,
    ];

    const result = await pool.query(query, values);
    return res.status(201).json(result.rows[0]);
  } catch (error) {
    return res.status(500).json({ error: "Failed to create employee." });
  }
};

const getAllEmployees = async (req, res) => {
  try {
    const { search } = req.query;
    let query = "SELECT * FROM employees";
    let values = [];

    if (search) {
      query += `
        WHERE
          CONCAT(first_name, ' ', last_name) ILIKE $1
          OR email ILIKE $1
          OR department ILIKE $1
      `;
      values = [`%${search}%`];
    }

    query += " ORDER BY id ASC;";

    const result = await pool.query(query, values);
    return res.status(200).json(result.rows);
  } catch (error) {
    return res.status(500).json({ error: "Failed to fetch employees." });
  }
};

const getEmployeeById = async (req, res) => {
  try {
    const { id } = req.params;
    const result = await pool.query("SELECT * FROM employees WHERE id = $1;", [
      id,
    ]);

    if (result.rowCount === 0) {
      return res.status(404).json({ error: "Employee not found." });
    }

    return res.status(200).json(result.rows[0]);
  } catch (error) {
    return res.status(500).json({ error: "Failed to fetch employee." });
  }
};

const updateEmployee = async (req, res) => {
  try {
    const { id } = req.params;
    const {
      first_name,
      last_name,
      email,
      phone,
      department,
      role,
      salary,
      hire_date,
    } = req.body;

    const query = `
      UPDATE employees
      SET
        first_name = $1,
        last_name = $2,
        email = $3,
        phone = $4,
        department = $5,
        role = $6,
        salary = $7,
        hire_date = $8
      WHERE id = $9
      RETURNING *;
    `;

    const values = [
      first_name,
      last_name,
      email,
      phone || null,
      department,
      role,
      salary,
      hire_date,
      id,
    ];

    const result = await pool.query(query, values);

    if (result.rowCount === 0) {
      return res.status(404).json({ error: "Employee not found." });
    }

    return res.status(200).json(result.rows[0]);
  } catch (error) {
    return res.status(500).json({ error: "Failed to update employee." });
  }
};

const deleteEmployee = async (req, res) => {
  try {
    const { id } = req.params;
    const result = await pool.query(
      "DELETE FROM employees WHERE id = $1 RETURNING id;",
      [id]
    );

    if (result.rowCount === 0) {
      return res.status(404).json({ error: "Employee not found." });
    }

    return res.status(200).json({ message: "Employee deleted successfully." });
  } catch (error) {
    return res.status(500).json({ error: "Failed to delete employee." });
  }
};

module.exports = {
  createEmployee,
  getAllEmployees,
  getEmployeeById,
  updateEmployee,
  deleteEmployee,
};
