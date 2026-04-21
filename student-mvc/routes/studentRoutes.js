const express = require("express");
const router = express.Router();
const controller = require("../controllers/studentController");
const validate = require("../middleware/validate");

router.get("/", (req, res) => {
  res.send("Route Working ✅");
});
router.get("/add", controller.showAddForm);
router.post("/add", validate, controller.addStudent);
router.get("/edit/:id", controller.showEditForm);
router.post("/edit/:id", validate, controller.updateStudent);
router.get("/delete/:id", controller.deleteStudent);

module.exports = router;