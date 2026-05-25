function saveComplaint(){

    let title =
        document.getElementById("title").value;

    let type =
        document.getElementById("type").value;

    let description =
        document.getElementById("description").value;

    let priority =
        document.getElementById("priority").value;

    if(
        title === "" ||
        type === "" ||
        description === "" ||
        priority === ""
    ){
        alert("Please fill all fields");
        return;
    }

    let complaints =
        JSON.parse(localStorage.getItem("complaints")) || [];

    let complaint = {
        id: Date.now(),
        title,
        type,
        description,
        priority,
        status:"Open",
        assignedTo:"",
        remarks:""
    };

    complaints.push(complaint);

    localStorage.setItem(
        "complaints",
        JSON.stringify(complaints)
    );

    alert("Complaint Submitted");

    location.reload();
}

function loadComplaints(){

    let complaints =
        JSON.parse(localStorage.getItem("complaints")) || [];

    let complaintList =
        document.getElementById("complaintList");

    complaintList.innerHTML = "";

    complaints.forEach(c => {

        complaintList.innerHTML += `
            <tr>
                <td>${c.title}</td>
                <td>${c.type}</td>
                <td>${c.priority}</td>
                <td>${c.status}</td>
            </tr>
        `;
    });
}

loadComplaints();