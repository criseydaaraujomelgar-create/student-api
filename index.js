const express = require('express');
const app = express();
const PORT = 3000;

// Middleware para parsear JSON
app.use(express.json());

// Array de estudiantes (datos quemados)
let students = [
  {
    id: 1,
    firstName: "Juan",
    lastName: "Pérez",
    age: 20,
    email: "juan.perez@email.com",
    phone: "+503 7000 0000",
    address: {
      country: "El Salvador",
      city: "San Salvador"
    },
    isActive: true,
    courses: ["Matemáticas", "Programación", "Base de Datos"]
  },
  {
    id: 2,
    firstName: "María",
    lastName: "García",
    age: 22,
    email: "maria.garcia@email.com",
    phone: "+503 7000 0001",
    address: {
      country: "El Salvador",
      city: "Santa Ana"
    },
    isActive: true,
    courses: ["Programación", "Redes"]
  }
];

// Variable para generar IDs automáticos
let nextId = 3;

// 1. GET - Obtener todos los estudiantes
app.get('/api/students', (req, res) => {
  res.status(200).json({
    success: true,
    count: students.length,
    data: students
  });
});

// 2. GET - Obtener estudiante por ID
app.get('/api/students/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const student = students.find(s => s.id === id);

  if (!student) {
    return res.status(404).json({
      success: false,
      message: `Estudiante con ID ${id} no encontrado`
    });
  }

  res.status(200).json({
    success: true,
    data: student
  });
});

// 3. POST - Crear nuevo estudiante
app.post('/api/students', (req, res) => {
  const { firstName, lastName, age, email, phone, address, isActive, courses } = req.body;

  if (!firstName || !lastName || !email) {
    return res.status(400).json({
      success: false,
      message: "Los campos firstName, lastName y email son obligatorios"
    });
  }

  const newStudent = {
    id: nextId++,
    firstName,
    lastName,
    age: age || 18,
    email,
    phone: phone || "",
    address: address || { country: "", city: "" },
    isActive: isActive !== undefined ? isActive : true,
    courses: courses || []
  };

  students.push(newStudent);

  res.status(201).json({
    success: true,
    message: "Estudiante creado exitosamente",
    data: newStudent
  });
});

// 4. PUT - Actualizar estudiante
app.put('/api/students/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const index = students.findIndex(s => s.id === id);

  if (index === -1) {
    return res.status(404).json({
      success: false,
      message: `Estudiante con ID ${id} no encontrado`
    });
  }

  const { firstName, lastName, age, email, phone, address, isActive, courses } = req.body;

  students[index] = {
    ...students[index],
    firstName: firstName || students[index].firstName,
    lastName: lastName || students[index].lastName,
    age: age || students[index].age,
    email: email || students[index].email,
    phone: phone || students[index].phone,
    address: address || students[index].address,
    isActive: isActive !== undefined ? isActive : students[index].isActive,
    courses: courses || students[index].courses
  };

  res.status(200).json({
    success: true,
    message: "Estudiante actualizado exitosamente",
    data: students[index]
  });
});

// 5. DELETE - Eliminar estudiante
app.delete('/api/students/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const index = students.findIndex(s => s.id === id);

  if (index === -1) {
    return res.status(404).json({
      success: false,
      message: `Estudiante con ID ${id} no encontrado`
    });
  }

  const deletedStudent = students.splice(index, 1)[0];

  res.status(200).json({
    success: true,
    message: "Estudiante eliminado exitosamente",
    data: deletedStudent
  });
});

// Endpoint raíz
app.get('/', (req, res) => {
  res.json({
    message: "API de Estudiantes - Express.js",
    endpoints: {
      "GET /api/students": "Obtener todos",
      "GET /api/students/:id": "Obtener por ID",
      "POST /api/students": "Crear estudiante",
      "PUT /api/students/:id": "Actualizar estudiante",
      "DELETE /api/students/:id": "Eliminar estudiante"
    }
  });
});

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
});