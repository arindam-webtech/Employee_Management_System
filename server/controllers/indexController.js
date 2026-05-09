const getHealth = (req, res) => {
  res.json({ message: "Server is running" });
};

module.exports = {
  getHealth,
};
