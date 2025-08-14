// Initialize data structures
let hostels = []
let students = []

// DOM Elements
const hostelForm = document.getElementById("hostel-form")
const studentForm = document.getElementById("student-form")
const hostelList = document.getElementById("hostel-list")
const studentList = document.getElementById("student-list")
const studentHostelSelect = document.getElementById("student-hostel")
const editStudentHostelSelect = document.getElementById("edit-student-hostel")
const tabButtons = document.querySelectorAll(".tab-btn")
const tabContents = document.querySelectorAll(".tab-content")

// Modal Elements
const editHostelModal = document.getElementById("edit-hostel-modal")
const editStudentModal = document.getElementById("edit-student-modal")
const confirmModal = document.getElementById("confirm-modal")
const confirmMessage = document.getElementById("confirm-message")
const confirmYesBtn = document.getElementById("confirm-yes")
const confirmNoBtn = document.getElementById("confirm-no")
const closeButtons = document.querySelectorAll(".close")

// Load data from localStorage
function loadData() {
  const savedHostels = localStorage.getItem("hostels")
  const savedStudents = localStorage.getItem("students")

  if (savedHostels) {
    hostels = JSON.parse(savedHostels)
  }

  if (savedStudents) {
    students = JSON.parse(savedStudents)
  }
}

// Save data to localStorage
function saveData() {
  localStorage.setItem("hostels", JSON.stringify(hostels))
  localStorage.setItem("students", JSON.stringify(students))
}

// Generate unique ID
function generateId() {
  return Math.random().toString(36).substr(2, 9)
}

// Render hostel list
function renderHostels() {
  hostelList.innerHTML = ""

  hostels.forEach((hostel) => {
    const row = document.createElement("tr")
    row.innerHTML = `
      <td>${hostel.id}</td>
      <td>${hostel.name}</td>
      <td>${hostel.location}</td>
      <td>${hostel.rooms}</td>
      <td>
        <button class="action-btn edit-hostel" data-id="${hostel.id}">Edit</button>
        <button class="action-btn delete delete-hostel" data-id="${hostel.id}">Delete</button>
      </td>
    `
    hostelList.appendChild(row)
  })

  // Update hostel select options
  updateHostelSelects()
}

// Render student list
function renderStudents() {
  studentList.innerHTML = ""

  students.forEach((student) => {
    const hostel = hostels.find((h) => h.id === student.hostelId)
    const hostelName = hostel ? hostel.name : "Not assigned"

    const row = document.createElement("tr")
    row.innerHTML = `
      <td>${student.id}</td>
      <td>${student.name}</td>
      <td>${student.age}</td>
      <td>${student.course}</td>
      <td>${hostelName}</td>
      <td>
        <button class="action-btn edit-student" data-id="${student.id}">Edit</button>
        <button class="action-btn delete delete-student" data-id="${student.id}">Delete</button>
      </td>
    `
    studentList.appendChild(row)
  })
}

// Update hostel select options
function updateHostelSelects() {
  // Clear existing options
  studentHostelSelect.innerHTML = '<option value="">Select a hostel</option>'
  editStudentHostelSelect.innerHTML = '<option value="">Select a hostel</option>'

  // Add options for each hostel
  hostels.forEach((hostel) => {
    const option1 = document.createElement("option")
    option1.value = hostel.id
    option1.textContent = hostel.name
    studentHostelSelect.appendChild(option1)

    const option2 = document.createElement("option")
    option2.value = hostel.id
    option2.textContent = hostel.name
    editStudentHostelSelect.appendChild(option2)
  })
}

// Add new hostel
function addHostel(e) {
  e.preventDefault()

  const name = document.getElementById("hostel-name").value
  const location = document.getElementById("hostel-location").value
  const rooms = document.getElementById("hostel-rooms").value

  const newHostel = {
    id: generateId(),
    name,
    location,
    rooms,
  }

  hostels.push(newHostel)
  saveData()
  renderHostels()

  // Reset form
  hostelForm.reset()
}

// Add new student
function addStudent(e) {
  e.preventDefault()

  const name = document.getElementById("student-name").value
  const age = document.getElementById("student-age").value
  const course = document.getElementById("student-course").value
  const hostelId = document.getElementById("student-hostel").value

  const newStudent = {
    id: generateId(),
    name,
    age,
    course,
    hostelId,
  }

  students.push(newStudent)
  saveData()
  renderStudents()

  // Reset form
  studentForm.reset()
}

// Edit hostel
function editHostel(id) {
  const hostel = hostels.find((h) => h.id === id)

  if (hostel) {
    document.getElementById("edit-hostel-id").value = hostel.id
    document.getElementById("edit-hostel-name").value = hostel.name
    document.getElementById("edit-hostel-location").value = hostel.location
    document.getElementById("edit-hostel-rooms").value = hostel.rooms

    editHostelModal.style.display = "block"
  }
}

// Update hostel
function updateHostel(e) {
  e.preventDefault()

  const id = document.getElementById("edit-hostel-id").value
  const name = document.getElementById("edit-hostel-name").value
  const location = document.getElementById("edit-hostel-location").value
  const rooms = document.getElementById("edit-hostel-rooms").value

  const index = hostels.findIndex((h) => h.id === id)

  if (index !== -1) {
    hostels[index] = {
      ...hostels[index],
      name,
      location,
      rooms,
    }

    saveData()
    renderHostels()
    renderStudents() // Re-render students to update hostel names

    // Close modal
    editHostelModal.style.display = "none"
  }
}

// Edit student
function editStudent(id) {
  const student = students.find((s) => s.id === id)

  if (student) {
    document.getElementById("edit-student-id").value = student.id
    document.getElementById("edit-student-name").value = student.name
    document.getElementById("edit-student-age").value = student.age
    document.getElementById("edit-student-course").value = student.course
    document.getElementById("edit-student-hostel").value = student.hostelId

    editStudentModal.style.display = "block"
  }
}

// Update student
function updateStudent(e) {
  e.preventDefault()

  const id = document.getElementById("edit-student-id").value
  const name = document.getElementById("edit-student-name").value
  const age = document.getElementById("edit-student-age").value
  const course = document.getElementById("edit-student-course").value
  const hostelId = document.getElementById("edit-student-hostel").value

  const index = students.findIndex((s) => s.id === id)

  if (index !== -1) {
    students[index] = {
      ...students[index],
      name,
      age,
      course,
      hostelId,
    }

    saveData()
    renderStudents()

    // Close modal
    editStudentModal.style.display = "none"
  }
}

// Delete hostel
function deleteHostel(id) {
  // Check if there are students assigned to this hostel
  const assignedStudents = students.filter((s) => s.hostelId === id)

  if (assignedStudents.length > 0) {
    confirmMessage.textContent = `This hostel has ${assignedStudents.length} student(s) assigned. Deleting it will remove the hostel assignment for these students. Are you sure you want to proceed?`

    confirmYesBtn.onclick = () => {
      // Remove hostel assignment from students
      students = students.map((student) => {
        if (student.hostelId === id) {
          return { ...student, hostelId: "" }
        }
        return student
      })

      // Delete hostel
      hostels = hostels.filter((h) => h.id !== id)

      saveData()
      renderHostels()
      renderStudents()

      confirmModal.style.display = "none"
    }

    confirmNoBtn.onclick = () => {
      confirmModal.style.display = "none"
    }

    confirmModal.style.display = "block"
  } else {
    // No students assigned, delete directly
    hostels = hostels.filter((h) => h.id !== id)
    saveData()
    renderHostels()
  }
}

// Delete student
function deleteStudent(id) {
  confirmMessage.textContent = "Are you sure you want to delete this student?"

  confirmYesBtn.onclick = () => {
    students = students.filter((s) => s.id !== id)
    saveData()
    renderStudents()
    confirmModal.style.display = "none"
  }

  confirmNoBtn.onclick = () => {
    confirmModal.style.display = "none"
  }

  confirmModal.style.display = "block"
}

// Tab switching
function switchTab(e) {
  const tabId = e.target.dataset.tab

  // Update active tab button
  tabButtons.forEach((btn) => {
    btn.classList.remove("active")
  })
  e.target.classList.add("active")

  // Show selected tab content
  tabContents.forEach((content) => {
    content.classList.remove("active")
  })
  document.getElementById(`${tabId}-tab`).classList.add("active")
}

// Event Listeners
document.addEventListener("DOMContentLoaded", () => {
  loadData()
  renderHostels()
  renderStudents()

  // Form submissions
  hostelForm.addEventListener("submit", addHostel)
  studentForm.addEventListener("submit", addStudent)
  document.getElementById("edit-hostel-form").addEventListener("submit", updateHostel)
  document.getElementById("edit-student-form").addEventListener("submit", updateStudent)

  // Tab switching
  tabButtons.forEach((button) => {
    button.addEventListener("click", switchTab)
  })

  // Close modals
  closeButtons.forEach((button) => {
    button.addEventListener("click", () => {
      editHostelModal.style.display = "none"
      editStudentModal.style.display = "none"
    })
  })

  // Click outside to close modals
  window.addEventListener("click", (e) => {
    if (e.target === editHostelModal) {
      editHostelModal.style.display = "none"
    }
    if (e.target === editStudentModal) {
      editStudentModal.style.display = "none"
    }
    if (e.target === confirmModal) {
      confirmModal.style.display = "none"
    }
  })

  // Edit and delete buttons
  document.addEventListener("click", (e) => {
    if (e.target.classList.contains("edit-hostel")) {
      editHostel(e.target.dataset.id)
    }

    if (e.target.classList.contains("delete-hostel")) {
      deleteHostel(e.target.dataset.id)
    }

    if (e.target.classList.contains("edit-student")) {
      editStudent(e.target.dataset.id)
    }

    if (e.target.classList.contains("delete-student")) {
      deleteStudent(e.target.dataset.id)
    }
  })
})

