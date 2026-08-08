const express = require('express');
const router = express.Router();
const {
  createStudent,
  getStudents,
  getStudentById,
  updateStudent,
  deleteStudent,
} = require('../controllers/studentController');

router.post('/', createStudent);       // POST   /api/students
router.get('/', getStudents);          // GET    /api/students
router.get('/:id', getStudentById);    // GET    /api/students/:id
router.put('/:id', updateStudent);     // PUT    /api/students/:id
router.delete('/:id', deleteStudent);  // DELETE /api/students/:id

module.exports = router;