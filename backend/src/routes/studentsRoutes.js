const express = require('express');
const students = require('../constants/index');

const router = express.Router();

router.get("/", (req, res) => {
    res.json(students)
});

router.get("/:id", (req, res) => {
    const student = students.find((std) => std.id === Number(req.params.id));

    if(!student) {
        res.json({message: "Student does not exist"})
    }
     res.json(student);
});

router.post('/', (req, res) => {
    const {firstName, lastName, email, gender, city} = req.body;

    const newStudent = {
        id: students.length + 1,
        firstName,
        lastName,
        email,
        gender,
        city
    }
    students.push(newStudent);
    res.json(newStudent);
})

router.delete('/:id', (req, res) => {
    const index = students.findIndex((std) => std.id === Number(req.params.id));

    if(index === -1) {
        return res.json({message: 'Student not found'})
    }

    const deletedStudent = students.splice(index,1);
    res.json(deletedStudent[0]);
})

module.exports = router;