let complaints =
    JSON.parse(localStorage.getItem("complaints")) || [];

document.getElementById("total").innerText =
    complaints.length;

document.getElementById("open").innerText =
    complaints.filter(c => c.status === "Open").length;

document.getElementById("progress").innerText =
    complaints.filter(c => c.status === "In Progress").length;

document.getElementById("resolved").innerText =
    complaints.filter(c => c.status === "Resolved").length;