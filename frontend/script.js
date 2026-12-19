const API_URL = "http://localhost:8080/api/students";

// Load students when the page opens
document.addEventListener("DOMContentLoaded", () => {
    getAllStudents();
});

// Get all students from Spring Boot
function getAllStudents() {

    fetch(API_URL)
        .then(response => {
            if (!response.ok) {
                throw new Error("Failed to fetch students");
            }

            return response.json();
        })
        .then(students => {
            displayStudents(students);
        })
        .catch(error => {
            console.error("Error:", error);
        });
}

// Display students in HTML table
function displayStudents(students) {

    const tableBody = document.getElementById("studentTableBody");

    tableBody.innerHTML = "";

    students.forEach(student => {

        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${student.id}</td>
            <td>${student.name}</td>
            <td>${student.email}</td>
            <td>${student.course}</td>

            <td>
                <button onclick="editStudent(${student.id})">
                    Edit
                </button>

                <button onclick="deleteStudent(${student.id})">
                    Delete
                </button>
            </td>
        `;

        tableBody.appendChild(row);

    });
}

// Add and Update Student using POST and PUT APIs
document.getElementById("studentForm").addEventListener("submit", function(event) {

    event.preventDefault();

    const id = document.getElementById("studentId").value;

    const student = {
        name: document.getElementById("name").value,
        email: document.getElementById("email").value,
        course: document.getElementById("course").value
    };

    // Decide HTTP method
    const method = id ? "PUT" : "POST";

    // Decide API URL
    const url = id ? `${API_URL}/${id}` : API_URL;

    fetch(url, {
        method: method,
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(student)
    })

    .then(response => {
        if (!response.ok) {
            throw new Error("Operation failed");
        }

        return response.json();
    })

    .then(data => {

        alert(id ? "Student updated successfully!" : "Student added successfully!");

        document.getElementById("studentForm").reset();

        document.getElementById("studentId").value = "";

        document.getElementById("formTitle").innerText = "Add New Student";

        document.getElementById("submitButton").innerText = "Add Student";

        getAllStudents();

    })

    .catch(error => {
        console.error("Error:", error);
        alert("Unable to save student!");
    });

});




// Delete Student using DELETE API
function deleteStudent(id) {

    const confirmDelete = confirm(
        "Are you sure you want to delete this student?"
    );

    if (!confirmDelete) {
        return;
    }

    fetch(`${API_URL}/${id}`, {
        method: "DELETE"
    })

    .then(response => {

        if (!response.ok) {
            throw new Error("Failed to delete student");
        }

        return response.text();

    })

    .then(message => {

        alert("Student deleted successfully!");

        // Refresh student table
        getAllStudents();

    })

    .catch(error => {

        console.error("Error:", error);

        alert("Unable to delete student!");

    });
}



// Get student details for editing
function editStudent(id) {

    fetch(`${API_URL}/${id}`)

        .then(response => {

            if (!response.ok) {
                throw new Error("Student not found");
            }

            return response.json();

        })

        .then(student => {

            document.getElementById("studentId").value = student.id;

            document.getElementById("name").value = student.name;

            document.getElementById("email").value = student.email;

            document.getElementById("course").value = student.course;

            document.getElementById("formTitle").innerText = "Update Student";

            document.getElementById("submitButton").innerText = "Update Student";

        })

        .catch(error => {

            console.error("Error:", error);

            alert("Unable to fetch student details!");

        });
}