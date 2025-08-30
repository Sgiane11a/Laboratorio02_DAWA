let students = [
    {
        "id": 1,
        "name": "Juan Pérez",
        "grade": 20,
        "age": 23,
        "email": "juan.perez@ejemplo.com",
        "phone": "+51 921145153",
        "enrollmentNumber": "2025001",
        "course": "Diseño y Desarrollo de Software C24",
        "year": 3,
        "subjects": ["Algoritmos", "Bases de Datos", "Redes"],
        "gpa": 3.8,
        "status": "Activo",
        "admissionDate": "2022-03-01"
    },
    {
        "id": 3,
        "name": "Gianella Cordova",
        "grade": 15,
        "age": 19,
        "email": "gianella.cordova@ejemplo.com",
        "phone": "+51 987123456",
        "enrollmentNumber": "921145153",
        "course": "fotware C24",
        "year": 5,
        "subjects": ["IA", "Compiladores"],
        "gpa": 3.2,
        "status": "Inactivo",
        "admissionDate": "2021-03-01"
    }
];

function getAll() {
    return students;
}

function getById(id) {
    return students.find(s => s.id === id);
}

function create(student) {
    const newId = students.length > 0 ? Math.max(...students.map(s => s.id)) + 1 : 1;
    student.id = newId;
    students.push(student);
    return student;
}

function update(id, updateData) {
    const index = students.findIndex(s => s.id === id);
    if (index !== -1) {
        students[index] = { ...students[index], ...updateData };
        return students[index];
    }
    return null;
}

function remove(id) {
    const index = students.findIndex(s => s.id === id);
    if (index !== -1) {
        return students.splice(index, 1)[0];
    }
    return null;
}

function listByStatus(status) {
    return students.filter(s => s.status.toLowerCase() === status.toLowerCase());
}

function listByGrade(minGpa) {
    return students.filter(s => s.gpa >= minGpa);
}


module.exports = {
    getAll,
    getById,
    create,
    update,
    remove,
    listByStatus,
    listByGrade
};