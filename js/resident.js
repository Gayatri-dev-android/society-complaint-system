// Custom Toast helper
function showToast(message, type = 'success') {
    let container = document.getElementById("toastContainer");
    if (!container) {
        container = document.createElement("div");
        container.id = "toastContainer";
        container.className = "toast-container";
        document.body.appendChild(container);
    }
    
    let toast = document.createElement("div");
    toast.className = `toast toast-${type}`;
    
    let iconClass = type === 'success' ? 'fa-circle-check' : 'fa-triangle-exclamation';
    toast.innerHTML = `
        <i class="fa-solid ${iconClass}"></i>
        <span>${message}</span>
    `;
    
    container.appendChild(toast);
    
    setTimeout(() => {
        toast.style.transition = "opacity 0.5s ease, transform 0.5s ease";
        toast.style.opacity = "0";
        toast.style.transform = "translateY(-20px)";
        setTimeout(() => toast.remove(), 500);
    }, 3000);
}

function saveComplaint(){
    let title = document.getElementById("title").value.trim();
    let type = document.getElementById("type").value;
    let description = document.getElementById("description").value.trim();
    let priority = document.getElementById("priority").value;

    if(
        title === "" ||
        type === "" ||
        description === "" ||
        priority === ""
    ){
        showToast("Please fill in all the fields!", "info");
        return;
    }

    let complaints = JSON.parse(localStorage.getItem("complaints")) || [];

    let complaint = {
        id: Date.now(),
        title,
        type,
        description,
        priority,
        status: "Open",
        assignedTo: "",
        remarks: ""
    };

    complaints.push(complaint);

    localStorage.setItem(
        "complaints",
        JSON.stringify(complaints)
    );

    showToast("Complaint submitted successfully!");

    // Clear form inputs
    document.getElementById("title").value = "";
    document.getElementById("type").value = "";
    document.getElementById("description").value = "";
    document.getElementById("priority").value = "";

    // Refresh list in a split second to showcase transition
    setTimeout(() => {
        loadComplaints();
    }, 600);
}

function loadComplaints(){
    let complaints = JSON.parse(localStorage.getItem("complaints")) || [];
    let complaintList = document.getElementById("complaintList");

    complaintList.innerHTML = "";

    if (complaints.length === 0) {
        complaintList.innerHTML = `
            <tr>
                <td colspan="4">
                    <div class="empty-state">
                        <i class="fa-regular fa-folder-open"></i>
                        <p>No complaints submitted yet. Use the form above to raise one.</p>
                    </div>
                </td>
            </tr>
        `;
        return;
    }

    // Sort by newest first
    complaints.sort((a, b) => b.id - a.id);

    complaints.forEach(c => {
        let statusClass = "badge-open";
        if (c.status === "In Progress") statusClass = "badge-progress";
        if (c.status === "Resolved") statusClass = "badge-resolved";

        let priorityClass = "priority-low";
        if (c.priority === "Medium") priorityClass = "priority-medium";
        if (c.priority === "High") priorityClass = "priority-high";

        complaintList.innerHTML += `
            <tr>
                <td style="font-weight: 500;">${c.title}</td>
                <td>${c.type}</td>
                <td><span class="badge-priority ${priorityClass}">${c.priority}</span></td>
                <td><span class="badge ${statusClass}">${c.status}</span></td>
            </tr>
        `;
    });
}

// Initial load
document.addEventListener("DOMContentLoaded", loadComplaints);
