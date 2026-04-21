module.exports = (req, res, next) => {
  const { name, age, course } = req.body;

  if (!name || !age || !course) {
    return res.send("All fields are required!");
  }

  next();
};