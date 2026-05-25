function loadAdminComplaints(){

    let complaints =
        JSON.parse(localStorage.getItem("complaints")) || [];

    let adminComplaintList =
        document.getElementById("adminComplaintList");

    adminComplaintList.innerHTML = "";

    complaints.forEach((c,index) => {

        adminComplaintList.innerHTML += `
            <tr>

                <td>${c.title}</td>

                <td>${c.priority}</td>

                <td>
                    <select onchange="updateStatus(${index}, this.value)">
                        <option ${c.status=="Open" ? "selected" : ""}>
                            Open
                        </option>

                        <option ${c.status=="In Progress" ? "selected" : ""}>
                            In Progress
                        </option>

                        <option ${c.status=="Resolved" ? "selected" : ""}>
                            Resolved
                        </option>
                    </select>
                </td>

                <td>
                    <input
                        type="text"
                        value="${c.assignedTo}"
                        onchange="assignStaff(${index}, this.value)"
                    >
                </td>

                <td>
                    <input
                        type="text"
                        value="${c.remarks}"
                        onchange="addRemark(${index}, this.value)"
                    >
                </td>

            </tr>
        `;
    });
}

function updateStatus(index, value){

    let complaints =
        JSON.parse(localStorage.getItem("complaints"));

    complaints[index].status = value;

    localStorage.setItem(
        "complaints",
        JSON.stringify(complaints)
    );
}

function assignStaff(index, value){

    let complaints =
        JSON.parse(localStorage.getItem("complaints"));

    complaints[index].assignedTo = value;

    localStorage.setItem(
        "complaints",
        JSON.stringify(complaints)
    );
}

function addRemark(index, value){

    let complaints =
        JSON.parse(localStorage.getItem("complaints"));

    complaints[index].remarks = value;

    localStorage.setItem(
        "complaints",
        JSON.stringify(complaints)
    );
}

loadAdminComplaints();