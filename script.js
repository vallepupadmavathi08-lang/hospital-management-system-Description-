
let patients = JSON.parse(localStorage.getItem("patients")) || [];
let doctors = JSON.parse(localStorage.getItem("doctors")) || [];
let appointments = JSON.parse(localStorage.getItem("appointments")) || [];
let bills = JSON.parse(localStorage.getItem("bills")) || [];

function saveData() {
    localStorage.setItem("patients", JSON.stringify(patients));
    localStorage.setItem("doctors", JSON.stringify(doctors));
    localStorage.setItem("appointments", JSON.stringify(appointments));
    localStorage.setItem("bills", JSON.stringify(bills));
}

function showSection(id) {
    document.querySelectorAll(".section").forEach(section => {
        section.classList.add("hidden");
    });

    document.getElementById(id).classList.remove("hidden");
    updateDashboard();
}

// Add Patient
document.getElementById("patientForm").addEventListener("submit", function(e) {
    e.preventDefault();

    patients.push({
        id: Date.now(),
        name: pname.value.trim(),
        age: page.value,
        gender: pgender.value,
        disease: disease.value.trim()
    });

    saveData();
    displayPatients();
    this.reset();
    updateDashboard();
});

// Display Patients
function displayPatients() {
    const search = document.getElementById("patientSearch").value.toLowerCase();

    patientList.innerHTML = patients
        .filter(p => p.name.toLowerCase().includes(search))
        .map(p => `
            <tr>
                <td>${p.id}</td>
                <td>${escapeHTML(p.name)}</td>
                <td>${p.age}</td>
                <td>${escapeHTML(p.gender)}</td>
                <td>${escapeHTML(p.disease)}</td>
                <td>
                    <button class="delete-btn"
                    onclick="deletePatient(${p.id})">Delete</button>
                </td>
            </tr>
        `).join("");
}

function deletePatient(id) {
    patients = patients.filter(p => p.id !== id);
    saveData();
    displayPatients();
    updateDashboard();
}

// Add Doctor
document.getElementById("doctorForm").addEventListener("submit", function(e) {
    e.preventDefault();

    doctors.push({
        id: Date.now(),
        name: dname.value.trim(),
        specialization: specialization.value.trim(),
        phone: phone.value.trim()
    });

    saveData();
    displayDoctors();
    this.reset();
    updateDashboard();
});

function displayDoctors() {
    doctorList.innerHTML = doctors.map(d => `
        <tr>
            <td>${d.id}</td>
            <td>${escapeHTML(d.name)}</td>
            <td>${escapeHTML(d.specialization)}</td>
            <td>${escapeHTML(d.phone)}</td>
            <td>
                <button class="delete-btn"
                onclick="deleteDoctor(${d.id})">Delete</button>
            </td>
        </tr>
    `).join("");
}

function deleteDoctor(id) {
    doctors = doctors.filter(d => d.id !== id);
    saveData();
    displayDoctors();
    updateDashboard();
}

// Add Appointment
document.getElementById("appointmentForm").addEventListener("submit", function(e) {
    e.preventDefault();

    appointments.push({
        id: Date.now(),
        patient: aname.value.trim(),
        doctor: adoctor.value.trim(),
        date: adate.value
    });

    saveData();
    displayAppointments();
    this.reset();
    updateDashboard();
});

function displayAppointments() {
    appointmentList.innerHTML = appointments.map(a => `
        <tr>
            <td>${a.id}</td>
            <td>${escapeHTML(a.patient)}</td>
            <td>${escapeHTML(a.doctor)}</td>
            <td>${a.date}</td>
            <td>
                <button class="delete-btn"
                onclick="deleteAppointment(${a.id})">Delete</button>
            </td>
        </tr>
    `).join("");
}

function deleteAppointment(id) {
    appointments = appointments.filter(a => a.id !== id);
    saveData();
    displayAppointments();
    updateDashboard();
}

// Billing
document.getElementById("billForm").addEventListener("submit", function(e) {
    e.preventDefault();

    bills.push({
        id: Date.now(),
        patient: billPatient.value.trim(),
        amount: Number(billAmount.value)
    });

    saveData();
    displayBills();
    this.reset();
    updateDashboard();
});

function displayBills() {
    billList.innerHTML = bills.map(b => `
        <tr>
            <td>${b.id}</td>
            <td>${escapeHTML(b.patient)}</td>
            <td>₹${b.amount.toLocaleString("en-IN")}</td>
        </tr>
    `).join("");
}

// Dashboard
function updateDashboard() {
    patientCount.textContent = patients.length;
    doctorCount.textContent = doctors.length;
    appointmentCount.textContent = appointments.length;

    const total = bills.reduce((sum, b) => sum + b.amount, 0);
    revenue.textContent = "₹" + total.toLocaleString("en-IN");
}

// Escape user input before displaying it as HTML
function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[char]);
}

// Load saved records
displayPatients();
displayDoctors();
displayAppointments();
displayBills();
updateDashboard();
