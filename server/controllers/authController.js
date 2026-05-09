const bcrypt = require("bcrypt");
const { pool } = require("../db");

const login = async (req, res) => {
  try {
    const { username, password } = req.body;

    if (!username || !password) {
      return res
        .status(400)
        .json({ error: "Username and password are required." });
    }

    const result = await pool.query(
      "SELECT id, username, password_hash, role FROM users WHERE username = $1;",
      [username]
    );

    if (result.rowCount === 0) {
      return res.status(401).json({ error: "Invalid username or password." });
    }

    const user = result.rows[0];
    const isPasswordValid = await bcrypt.compare(password, user.password_hash);

    if (!isPasswordValid) {
      return res.status(401).json({ error: "Invalid username or password." });
    }

    req.session.user = {
      id: user.id,
      username: user.username,
      role: user.role,
    };

    return res.status(200).json({
      message: "Login successful.",
      user: req.session.user,
    });
  } catch (error) {
    return res.status(500).json({ error: "Login failed." });
  }
};

const logout = async (req, res) => {
  try {
    req.session.destroy((error) => {
      if (error) {
        return res.status(500).json({ error: "Logout failed." });
      }

      return res.status(200).json({ message: "Logout successful." });
    });
  } catch (error) {
    return res.status(500).json({ error: "Logout failed." });
  }
};

module.exports = {
  login,
  logout,
};
