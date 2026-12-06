const reportTable = document.getElementById("reportTable");
const searchInput = document.getElementById("searchInput");

function getReports() {
    try {
        return JSON.parse(
            localStorage.getItem("animalReports") || "[]"
        );
    } catch (error) {
        console.error("Error loading reports:", error);
        return [];
    }
}

function displayReports() {

    if (!reportTable || !searchInput) return;

    const reports = getReports();
    const search = searchInput.value.toLowerCase();

    reportTable.innerHTML = "";

    const filteredReports = reports.filter(report =>
        (report.animalName || "Unknown").toLowerCase().includes(search) ||
        (report.animalType || "").toLowerCase().includes(search) ||
        (report.reportType || "").toLowerCase().includes(search) ||
        (report.location || "").toLowerCase().includes(search)
    );

    filteredReports.forEach(report => {

        const row = document.createElement("tr");

        const pictureCell = document.createElement("td");

        if (report.picture) {

            const img = document.createElement("img");

            img.src = report.picture;
            img.alt = "Animal Picture";

            img.style.width = "80px";
            img.style.height = "70px";
            img.style.objectFit = "cover";
            img.style.borderRadius = "8px";

            pictureCell.appendChild(img);

        } else {

            pictureCell.textContent = "No Picture";

        }

        row.appendChild(pictureCell);

        const values = [
            report.animalName || "Unknown",
            report.animalType || "Unknown",
            report.reportType || "Unknown",
            report.vaccination || "Unknown",
            report.location || "Unknown",
            report.reporter || "Unknown",
            report.contact || report.studentNumber || "N/A"
        ];

        values.forEach(value => {

            const cell = document.createElement("td");

            cell.textContent = value;

            row.appendChild(cell);

        });

        const statusCell = document.createElement("td");

        const statusSelect = document.createElement("select");

        statusSelect.className = "status-select";

        ["Pending", "In Progress", "Resolved"].forEach(status => {

            const option = document.createElement("option");

            option.value = status;
            option.textContent = status;

            if ((report.status || "Pending") === status) {
                option.selected = true;
            }

            statusSelect.appendChild(option);

        });

        statusSelect.addEventListener("change", function() {

            updateStatus(report.id, this.value);

        });

        statusCell.appendChild(statusSelect);

        row.appendChild(statusCell);

        const actionCell = document.createElement("td");

        const deleteButton = document.createElement("button");

        deleteButton.textContent = "Delete";
        deleteButton.className = "delete-btn";

        deleteButton.addEventListener("click", function() {

            deleteReport(report.id);

        });

        actionCell.appendChild(deleteButton);

        row.appendChild(actionCell);

        reportTable.appendChild(row);

    });

    updateDashboard(reports);

    const emptyMessage = document.getElementById("emptyMessage");

    if (emptyMessage) {

        emptyMessage.textContent =
            filteredReports.length === 0
                ? "No animal reports found."
                : "";

    }

}

function updateDashboard(reports) {

    setCount("totalReports", reports.length);

    setCount(
        "pendingReports",
        reports.filter(r => (r.status || "Pending") === "Pending").length
    );

    setCount(
        "resolvedReports",
        reports.filter(r => r.status === "Resolved").length
    );

    setCount(
        "vaccinatedCount",
        reports.filter(r => r.vaccination === "Vaccinated").length
    );

    setCount(
        "notVaccinatedCount",
        reports.filter(r => r.vaccination === "Not Vaccinated").length
    );

    setCount(
        "unknownCount",
        reports.filter(r =>
            !r.vaccination || r.vaccination === "Unknown"
        ).length
    );

}

function setCount(elementId, value) {

    const element = document.getElementById(elementId);

    if (element) {
        element.textContent = value;
    }

}

function updateStatus(id, newStatus) {

    const reports = getReports();

    const updatedReports = reports.map(report => {

        if (String(report.id) === String(id)) {

            return {
                ...report,
                status: newStatus
            };

        }

        return report;

    });

    localStorage.setItem(
        "animalReports",
        JSON.stringify(updatedReports)
    );

    displayReports();

}

function deleteReport(id) {

    const confirmDelete = confirm(
        "Are you sure you want to delete this animal report?"
    );

    if (!confirmDelete) return;

    const reports = getReports();

    const updatedReports = reports.filter(
        report => String(report.id) !== String(id)
    );

    localStorage.setItem(
        "animalReports",
        JSON.stringify(updatedReports)
    );

    displayReports();

}

if (searchInput) {

    searchInput.addEventListener("input", displayReports);

}

window.addEventListener("storage", function(event) {

    if (event.key === "animalReports") {
        displayReports();
    }

});

displayReports();
