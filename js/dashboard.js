// Mock complaints to initialize database for realistic presentation
const initialComplaints = [
    {
        id: 1716612345001,
        title: "Water leakage in Wing B lobby",
        type: "Water",
        description: "There is a continuous water leakage near the elevator on the ground floor of Wing B.",
        priority: "High",
        status: "Open",
        assignedTo: "",
        remarks: ""
    },
    {
        id: 1716612345002,
        title: "Corridor lights not working",
        type: "Electricity",
        description: "The 3rd floor corridor lights in Wing A have been flickering and are now completely out.",
        priority: "Medium",
        status: "In Progress",
        assignedTo: "Rajesh Kumar (Electrician)",
        remarks: "Bulbs are procured, will replace today."
    },
    {
        id: 1716612345003,
        title: "CCTV camera malfunctioning",
        type: "Security",
        description: "The entrance camera facing the parking lot is blacked out.",
        priority: "High",
        status: "Resolved",
        assignedTo: "SecureTech Services",
        remarks: "Camera cable replaced and tested. Working fine."
    },
    {
        id: 1716612345004,
        title: "Garbage collection missed",
        type: "Cleaning",
        description: "Housekeeping missed garbage collection for flats 401 to 405 yesterday.",
        priority: "Low",
        status: "Resolved",
        assignedTo: "Housekeeping Team",
        remarks: "Collected first thing in the morning."
    }
];

// Initialize localStorage with mock complaints if empty
if (!localStorage.getItem("complaints") || JSON.parse(localStorage.getItem("complaints")).length === 0) {
    localStorage.setItem("complaints", JSON.stringify(initialComplaints));
}

// Load and display counts
function loadDashboardCounts() {
    let complaints = JSON.parse(localStorage.getItem("complaints")) || [];

    document.getElementById("total").innerText = complaints.length;
    document.getElementById("open").innerText = complaints.filter(c => c.status === "Open").length;
    document.getElementById("progress").innerText = complaints.filter(c => c.status === "In Progress").length;
    document.getElementById("resolved").innerText = complaints.filter(c => c.status === "Resolved").length;
}

// Run immediately
document.addEventListener("DOMContentLoaded", loadDashboardCounts);
