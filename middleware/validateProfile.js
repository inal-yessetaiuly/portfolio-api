function validateProfile(req, res, next) {
  const fields = ["name", "email", "title", "biography"];

  for (const field of fields) {
    const value = req.body?.[field];

    if (typeof value !== "string" || value.trim() === "") {
      const error = new Error(`${field} is required`);
      error.status = 400;
      return next(error);
    }
  }

  next();
}

module.exports = validateProfile;