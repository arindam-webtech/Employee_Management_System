const requireAuth = (req, res, next) => {
  console.log("Auth middleware triggered");
  if (!req.session || !req.session.user) {
    return res.status(401).json({ error: "Unauthorized" });
  }

  return next();
};

module.exports = {
  requireAuth,
};
