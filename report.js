const reportForm = document.getElementById("reportForm");
const message = document.getElementById("message");

function getReports() {
    try {
        return JSON.parse(localStorage.getItem("animalReports") || "[]");
    } catch (error) {
        return [];
    }
}

function saveReport(report) {
    const reports = getReports();
    reports.unshift(report);
    localStorage.setItem("animalReports", JSON.stringify(reports));
}

if (reportForm) {
    reportForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const report = {
            id: Date.now().toString(),

            animalName: document.getElementById("animalName").value.trim() || "Unknown",

            animalType: document.getElementById("animalType").value,

            reportType: document.getElementById("reportType").value,

            vaccination: document.getElementById("vaccination").value,

            location: document.getElementById("location").value.trim(),

            description: document.getElementById("description").value.trim(),

            reporter: document.getElementById("reporter").value.trim(),

            studentNumber: document.getElementById("studentNumber").value.trim(),

            status: "Pending",

            date: new Date().toISOString()
        };

        if (
            !report.animalType ||
            !report.reportType ||
            !report.vaccination ||
            !report.location ||
            !report.description ||
            !report.reporter ||
            !report.studentNumber
        ) {
            message.style.color = "red";
            message.textContent = "Please complete all required fields.";
            return;
        }

        saveReport(report);

        message.style.color = "green";
        message.textContent = "Animal report submitted successfully!";

        reportForm.reset();
    });
}
