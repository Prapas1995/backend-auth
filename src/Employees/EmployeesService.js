const Employees = require("./Employees");
// const bcrypt = require('bcrypt');

const createEmployees = async (body) => {
  const employees = await Employees.create(body);
  return employees;
};
const updateEmployees = async (body) => {
  const employees = await Employees.findByPk(body.id);
  console.log('body =>',body)
  console.log('body.id =>',body.id)
  if (employees) {
    employees.id = body.id;
    employees.first_name = body.first_name;
    employees.last_name = body.last_name;
    employees.email = body.email;
    employees.phone = body.phone;
    employees.age = body.age;
    await employees.save(); // Persists the changes to the database
    console.log('await=>',employees)
  }
  return employees;
};

const getEmployees = async () => {
  const employees = await Employees.findAll();
  return employees;
};
// const delteeEmployees = async (body) => {
//   const employees = await Employees.destroy({
//     where: {
//       id: userId,
//     },
//   });
//   return employees;

// };

module.exports = {
  createEmployees,
  updateEmployees,
  // delteeEmployees,
  getEmployees,
};
