
// ==============================
// MOBILE NAVIGATION
// ==============================

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("active");

    const icon = menuBtn.querySelector("i");

    icon.classList.toggle("fa-bars");
    icon.classList.toggle("fa-xmark");
});

document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("active");

        menuBtn.querySelector("i").classList.remove("fa-xmark");
        menuBtn.querySelector("i").classList.add("fa-bars");
    });
});


// ==============================
// LIGHT AND DARK MODE
// ==============================

const themeBtn = document.getElementById("themeBtn");

themeBtn.addEventListener("click", () => {

    document.body.classList.toggle("dark");

    const icon = themeBtn.querySelector("i");

    if (document.body.classList.contains("dark")) {
        icon.classList.replace("fa-moon", "fa-sun");

        localStorage.setItem("hospitalTheme", "dark");
    } else {
        icon.classList.replace("fa-sun", "fa-moon");

        localStorage.setItem("hospitalTheme", "light");
    }

});

// Restore saved theme
const savedTheme = localStorage.getItem("hospitalTheme");

if (savedTheme === "dark") {
    document.body.classList.add("dark");

    themeBtn.querySelector("i").classList.replace(
        "fa-moon", "fa-sun"
    );
}


// ==============================
// DOCTOR SEARCH AND FILTER
// ==============================

const doctorSearch = document.getElementById("doctorSearch");
const specializationFilter = document.getElementById("specializationFilter");

const doctorCards = document.querySelectorAll(".doctor-card");
const noResults = document.getElementById("noResults");

function filterDoctors() {

    const searchValue = doctorSearch.value.toLowerCase();
    const selectedSpecialization = specializationFilter.value;

    let visibleCount = 0;

    doctorCards.forEach(card => {

        const doctorName = card.dataset.name.toLowerCase();

        const specialization = card.dataset.specialization;

        const matchesSearch =
            doctorName.includes(searchValue) ||
            specialization.toLowerCase().includes(searchValue);

        const matchesFilter =
            selectedSpecialization === "all" ||
            specialization === selectedSpecialization;

        if (matchesSearch && matchesFilter) {

            card.style.display = "block";
            visibleCount++;

        } else {

            card.style.display = "none";

        }

    });

    noResults.style.display =
        visibleCount === 0 ? "block" : "none";

}

doctorSearch.addEventListener("input", filterDoctors);

specializationFilter.addEventListener("change", filterDoctors);


// ==============================
// BOOK NOW BUTTON
// ==============================

const doctorSelect = document.getElementById("doctorSelect");

document.querySelectorAll(".book-btn").forEach(button => {

    button.addEventListener("click", () => {

        const doctorName = button.dataset.doctor;

        doctorSelect.value = doctorName;

        document.getElementById("appointment").scrollIntoView({
            behavior: "smooth"
        });

    });

});


// ==============================
// APPOINTMENT DATE VALIDATION
// ==============================

const appointmentDate = document.getElementById("appointmentDate");

// Get today's date in local time
function getTodayDate() {

    const today = new Date();

    const year = today.getFullYear();

    const month = String(today.getMonth() + 1).padStart(2, "0");

    const day = String(today.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;

}

appointmentDate.min = getTodayDate();


// ==============================
// APPOINTMENT FORM SUBMISSION
// ==============================

const appointmentForm = document.getElementById("appointmentForm");

const confirmationModal = document.getElementById("confirmationModal");

const bookingDetails = document.getElementById("bookingDetails");

appointmentForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const patientName =
        document.getElementById("patientName").value.trim();

    const patientEmail =
        document.getElementById("patientEmail").value.trim();

    const patientPhone =
        document.getElementById("patientPhone").value.trim();

    const doctorName = doctorSelect.value;

    const date = appointmentDate.value;

    const time = document.getElementById("appointmentTime").value;

    const message =
        document.getElementById("patientMessage").value.trim();


    // Additional validation

    if (new Date(date + "T00:00:00") <
        new Date(getTodayDate() + "T00:00:00")) {

        alert("Please select today or a future date.");

        return;
    }

    if (!/^[0-9]{10}$/.test(patientPhone)) {

        alert("Please enter a valid 10-digit phone number.");

        return;
    }

    if (!patientName || !patientEmail || !doctorName ||
        !date || !time || !message) {

        alert("Please fill in all the required fields.");

        return;
    }


    // Format date

    const formattedDate = new Date(date + "T00:00:00")
        .toLocaleDateString("en-IN", {
            day: "numeric",
            month: "long",
            year: "numeric"
        });


    // Display booking details safely

    bookingDetails.replaceChildren();

    const details = [
        ["Patient Name", patientName],
        ["Email", patientEmail],
        ["Phone", patientPhone],
        ["Doctor", doctorName],
        ["Date", formattedDate],
        ["Time", time],
        ["Reason", message]
    ];

    details.forEach(([label, value]) => {

        const paragraph = document.createElement("p");

        const strong = document.createElement("strong");

        strong.textContent = label + ": ";

        paragraph.appendChild(strong);

        paragraph.appendChild(document.createTextNode(value));

        bookingDetails.appendChild(paragraph);

    });


    // Show confirmation popup

    confirmationModal.classList.add("active");

});


// ==============================
// CLOSE CONFIRMATION POPUP
// ==============================

const closeModal = document.getElementById("closeModal");

const doneBtn = document.getElementById("doneBtn");

function closeConfirmation() {

    confirmationModal.classList.remove("active");

    appointmentForm.reset();

    appointmentDate.min = getTodayDate();

}

closeModal.addEventListener("click", closeConfirmation);

doneBtn.addEventListener("click", closeConfirmation);


// Close popup by clicking outside

confirmationModal.addEventListener("click", function(event) {

    if (event.target === confirmationModal) {

        closeConfirmation();

    }

});


// Close popup using Escape key

document.addEventListener("keydown", function(event) {

    if (event.key === "Escape") {

        confirmationModal.classList.remove("active");

    }

});
