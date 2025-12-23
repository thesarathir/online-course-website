function enroll() {
    alert("Thank you for enrolling! Our team will contact you soon.");
}

function toggleSyllabus() {
    var syllabus = document.getElementById("syllabusList");
    if (syllabus.style.display === "none") {
        syllabus.style.display = "block";
    } else {
        syllabus.style.display = "none";
    }
}
