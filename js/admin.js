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
    
    let iconClass = type === 'success' ? 'fa-circle-check' : 'fa-circle-info';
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
    }, 2500);
}

function loadAdminComplaints(){
    let complaints = JSON.parse(localStorage.getItem("complaints")) || [];
    let adminComplaintList = document.getElementById("adminComplaintList");

    adminComplaintList.innerHTML = "";

    if (complaints.length === 0) {
        adminComplaintList.innerHTML = `
            <tr>
                <td colspan="6">
                    <div class="empty-state">
                        <i class="fa-regular fa-folder-open"></i>
                        <p>No complaints in the system.</p>
                    </div>
                </td>
            </tr>
        `;
        return;
    }

    // Render from newest to oldest
    complaints.forEach((c, index) => {
        let priorityClass = "priority-low";
        if (c.priority === "Medium") priorityClass = "priority-medium";
        if (c.priority === "High") priorityClass = "priority-high";

        adminComplaintList.innerHTML += `
            <tr>
                <td style="font-weight: 500;">
                    <div>${c.title}</div>
                    <div style="font-size: 12px; color: var(--text-secondary); margin-top: 4px;">
                        Type: ${c.type} | ID: ${c.id}
                    </div>
                </td>
                
                <td>
                    <span class="badge-priority ${priorityClass}">${c.priority}</span>
                </td>

                <td>
                    <select onchange="updateStatus(${index}, this.value)" style="margin-top:0;">
                        <option value="Open" ${c.status === "Open" ? "selected" : ""}>Open</option>
                        <option value="In Progress" ${c.status === "In Progress" ? "selected" : ""}>In Progress</option>
                        <option value="Resolved" ${c.status === "Resolved" ? "selected" : ""}>Resolved</option>
                    </select>
                </td>

                <td>
                    <input
                        type="text"
                        value="${c.assignedTo || ''}"
                        placeholder="Assign staff name"
                        onchange="assignStaff(${index}, this.value)"
                        style="margin-top:0;"
                    >
                </td>

                <td>
                    <input
                        type="text"
                        value="${c.remarks || ''}"
                        placeholder="Add progress remarks"
                        onchange="addRemark(${index}, this.value)"
                        style="margin-top:0;"
                    >
                </td>
                
                <td>
                    <button class="btn-action-delete" onclick="deleteComplaint(${index})">
                        <i class="fa-solid fa-trash-can"></i> Delete
                    </button>
                </td>
            </tr>
        `;
    });
}

function updateStatus(index, value){
    let complaints = JSON.parse(localStorage.getItem("complaints"));
    complaints[index].status = value;
    localStorage.setItem("complaints", JSON.stringify(complaints));
    showToast(`Status updated to "${value}"`, "success");
}

function assignStaff(index, value){
    let complaints = JSON.parse(localStorage.getItem("complaints"));
    complaints[index].assignedTo = value;
    localStorage.setItem("complaints", JSON.stringify(complaints));
    showToast(`Assigned staff updated`, "success");
}

function addRemark(index, value){
    let complaints = JSON.parse(localStorage.getItem("complaints"));
    complaints[index].remarks = value;
    localStorage.setItem("complaints", JSON.stringify(complaints));
    showToast(`Remarks updated`, "success");
}

function deleteComplaint(index) {
    if (confirm("Are you sure you want to delete this complaint?")) {
        let complaints = JSON.parse(localStorage.getItem("complaints"));
        complaints.splice(index, 1);
        localStorage.setItem("complaints", JSON.stringify(complaints));
        showToast("Complaint deleted", "info");
        loadAdminComplaints();
    }
}

// Authentication logic
const ADMIN_PASSWORD = "admin123";

function togglePasswordVisibility() {
    const passwordInput = document.getElementById("adminPassword");
    const toggleIcon = document.getElementById("toggleIcon");
    if (passwordInput.type === "password") {
        passwordInput.type = "text";
        toggleIcon.className = "fa-solid fa-eye-slash";
    } else {
        passwordInput.type = "password";
        toggleIcon.className = "fa-solid fa-eye";
    }
}

function validateAdminPassword() {
    const passwordInput = document.getElementById("adminPassword");
    const errorMsg = document.getElementById("loginErrorMsg");
    const loginCard = document.getElementById("loginCard");
    const inputVal = passwordInput.value;

    if (inputVal === ADMIN_PASSWORD) {
        // Clear errors
        errorMsg.style.display = "none";
        passwordInput.value = "";
        
        // Save session state
        sessionStorage.setItem("adminLoggedIn", "true");
        
        // Hide gate & show console
        document.getElementById("loginGate").style.opacity = "0";
        document.getElementById("loginGate").style.visibility = "hidden";
        
        setTimeout(() => {
            document.getElementById("loginGate").style.display = "none";
            document.getElementById("adminConsole").style.display = "block";
            document.getElementById("logoutBtn").style.display = "inline-flex";
            loadAdminComplaints();
            showToast("Authenticated successfully. Welcome back!", "success");
        }, 400);
    } else {
        // Show validation error
        errorMsg.style.display = "flex";
        passwordInput.value = "";
        passwordInput.focus();

        // Shake animation
        loginCard.classList.add("shake");
        setTimeout(() => {
            loginCard.classList.remove("shake");
        }, 400);
        
        showToast("Incorrect password. Access denied!", "info");
    }
}

function logoutAdmin() {
    sessionStorage.removeItem("adminLoggedIn");
    showToast("Logged out successfully.", "info");

    // Hide console & show gate
    const loginGate = document.getElementById("loginGate");
    const adminConsole = document.getElementById("adminConsole");
    const logoutBtn = document.getElementById("logoutBtn");

    adminConsole.style.display = "none";
    logoutBtn.style.display = "none";
    
    // Reset gate states
    loginGate.style.display = "flex";
    loginGate.style.opacity = "1";
    loginGate.style.visibility = "visible";
    
    // Clear password input and reset visibility
    const passwordInput = document.getElementById("adminPassword");
    passwordInput.value = "";
    passwordInput.type = "password";
    document.getElementById("toggleIcon").className = "fa-solid fa-eye";
    document.getElementById("loginErrorMsg").style.display = "none";
    
    setTimeout(() => {
        passwordInput.focus();
    }, 100);
}

// Initial load check
document.addEventListener("DOMContentLoaded", () => {
    const isLoggedIn = sessionStorage.getItem("adminLoggedIn") === "true";
    const loginGate = document.getElementById("loginGate");
    const adminConsole = document.getElementById("adminConsole");
    const logoutBtn = document.getElementById("logoutBtn");

    if (isLoggedIn) {
        loginGate.style.display = "none";
        adminConsole.style.display = "block";
        logoutBtn.style.display = "inline-flex";
        loadAdminComplaints();
    } else {
        loginGate.style.display = "flex";
        adminConsole.style.display = "none";
        logoutBtn.style.display = "none";
        
        // Focus password input field
        setTimeout(() => {
            document.getElementById("adminPassword").focus();
        }, 100);
    }
});
