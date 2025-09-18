const home = document.querySelector("#home-nav");
const station = document.querySelector("#station-nav");
const freeOfficer = document.querySelector("#freeOfficer-nav");

const homeDiv = document.querySelector("#homeDiv");
const stationDiv = document.querySelector("#stationDiv");
const freeOfficerDiv = document.querySelector("#freeOfficerDiv");

home.addEventListener("click", () => {
  stationDiv.style.display = "none";
  freeOfficerDiv.style.display = "none";
  homeDiv.style.display = "block";
});

station.addEventListener("click", () => {
  homeDiv.style.display = "none";
  freeOfficerDiv.style.display = "none";
  stationDiv.style.display = "block";
});

freeOfficer.addEventListener("click", () => {
  homeDiv.style.display = "none";
  stationDiv.style.display = "none";
  freeOfficerDiv.style.display = "block";
});

// Open add officer form
function open_officer() {
  document.getElementById("officer-form").style.display = "block";
}

// close add officer form
function close_officer() {
  document.getElementById("officer-form").style.display = "none";
}

// close add officer form
function close_edit() {
  document.getElementById("edit-form").style.display = "none";
}

let dataArray = []; // Initialize an empty array to store officer data

// Get Data from database
fetch("http://localhost:8080/officer/getOfficer")
  .then((response) => response.json())
  .then((data) => {
    dataArray = data;
    populateTable(dataArray);
  })
  .catch((error) => {
    console.error("Error fetching data:", error);
  });

// Function to populate the table with data
function populateTable(dataArray) {
  // console.log(dataArray);

  let tableBody = document.getElementById("home_table");
  tableBody.innerHTML = "";

  dataArray.forEach((item) => {
    let row = tableBody.insertRow();
    let cell1 = row.insertCell(0);
    let cell2 = row.insertCell(1);
    let cell3 = row.insertCell(2);
    let cell4 = row.insertCell(3);
    let cell5 = row.insertCell(4);
    let cell6 = row.insertCell(5);
    let cell7 = row.insertCell(6);

    cell1.textContent = item.officer_id;
    cell2.textContent = item.officer_name;
    cell3.textContent = item.officer_email;
    cell4.textContent = item.officer_phoneNo;
    cell5.textContent = item.officer_skill;
    cell6.textContent = item.station_name || "Not Assigned";

    let edit = document.createElement("button");
    edit.textContent = "Edit";
    edit.classList.add("action-button");
    cell7.appendChild(edit);
    edit.onclick = () => handlUpdate(item);

    let Delete = document.createElement("button");
    Delete.textContent = "Delete";
    Delete.classList.add("action-button");
    cell7.appendChild(Delete);
    Delete.onclick = () => handlDelete(item);
  });
}

// Add Officer Form
const add_form = document.querySelector("#save_officer");
add_form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const formdata = new FormData(add_form);
  const res = Object.fromEntries(formdata);
  const payload = JSON.stringify(res);
  console.log(payload);

  try {
    const response = await fetch("http://localhost:8080/officer/saveOfficer", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: payload,
    });

    if (!response.ok) {
      throw new Error("Failed to add new officer.");
    }
    console.log("New Officer Added");
  } catch (error) {
    console.log("Error: ", error);
  }
  e.target.reset();
  location.reload(true);
  document.getElementById("officer-form").style.display = "none";
});

// Edit Officer Details
function handlUpdate(item) {
  console.log("Hello Update");

  // Open add officer form
  document.getElementById("edit-form").style.display = "block";

  var name = document.getElementById("Name");
  var email = document.getElementById("Email");
  var phone = document.getElementById("Phone");
  var skill = document.getElementById("Skill");

  name.value = item.officer_name;
  email.value = item.officer_email;
  phone.value = item.officer_phoneNo;
  skill.value = item.officer_skill;

  const edit_form = document.querySelector("#edit_Officer");
  edit_form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const officer_id = item.officer_id;
    const officer_name = name.value;
    const officer_email = email.value;
    const officer_phoneNo = phone.value;
    const officer_skill = skill.value;
    const station_name = item.station_name;

    const officer = {
      officer_name,
      officer_email,
      officer_phoneNo,
      officer_skill,
      station_name,
    };
    console.log(officer);

    try {
      const response = await fetch(
        `http://localhost:8080/officer/editOfficer/${officer_id}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(officer),
        }
      );

      if (!response.ok) {
        throw new Error("Failed to update officer.");
      }
      console.log("Officer Updated");
    } catch (error) {
      console.error("Error updating officer: ", error);
    }

    document.getElementById("edit-form").style.display = "none";
    location.reload(true);
  });
}

// Delete Officer
async function handlDelete(item) {
  console.log("Hello Delete");
  try {
    const response = await fetch(
      `http://localhost:8080/officer/deleteOfficer/${item.officer_id}`,
      {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
        },
      }
    );

    if (!response.ok) {
      throw new Error("Failed to delete Officer.");
    }

    console.log("Officer Deleted");
  } catch (error) {
    console.error("Error deleting student:", error.message);
  }
  location.reload(true);
}
