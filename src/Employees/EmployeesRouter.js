const express = require("express");
const router = express.Router();
const EmployeesService = require('./EmployeesService')
const authenticateToken = require("../middleware/AuthMiddleware");

router.post("/api/employees", authenticateToken, async (req, res) => {
  try {
    let result = await EmployeesService.createEmployees(req.body);
    res.send({
      message: "Create Success!",
      result: result,
    });
  } catch (error) {
    res.send({
      message: JSON.stringify(error),
      result: "Create Not Success!",
    });
  }
});
router.put("/api/employees", authenticateToken, async (req, res) => {
  try {
    let result = await EmployeesService.updateEmployees(req.body);
    res.send({
      message: "Update Success!",
      result: result,
    });
  } catch (error) {
    res.send({
      message: JSON.stringify(error),
      result: "Update Not Success!",
    });
  }
});
// router.delete("/api/employees", authenticateToken, async (req, res) => {
//   try {
//     let result = await EmployeesService.delteeEmployees(req.body);
//     res.send({
//       message: "Delete Success!",
//       result: result,
//     });
//   } catch (error) {
//     res.send({
//       message: JSON.stringify(error),
//       result: "Delete Not Success!",
//     });
//   }
// });

router.get("/api/employees", authenticateToken, async (req, res) => {
  try {
    const result = await EmployeesService.getEmployees();
    res.send({
      message: "Get Success!",
      result: result,
    });
  } catch (error) {
    res.send({
      message: JSON.stringify(error),
      result: "Get Not Success!",
    });
  }
});

module.exports = router;
