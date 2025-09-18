const officer_nav = document.querySelector("#officer-nav");
const timetable_nav = document.querySelector("#timetable-nav");
const freeOficer_nav = document.querySelector("#freeOfficer-nav");

const officerDiv = document.querySelector("#officerDiv");
const timeTableDiv = document.querySelector("#timeTableDiv");
const freeOfficerDiv = document.querySelector("#freeOfficerDiv");

officer_nav.addEventListener("click", () => {
  timeTableDiv.style.display = "none";
  freeOfficerDiv.style.display = "none";
  officerDiv.style.display = "block";
  console.log("Hello officers");
});

timetable_nav.addEventListener("click", () => {
  officerDiv.style.display = "none";
  freeOfficerDiv.style.display = "none";
  timeTableDiv.style.display = "block";
  console.log("Hello time table");
});

freeOficer_nav.addEventListener("click", () => {
  officerDiv.style.display = "none";
  timeTableDiv.style.display = "none";
  freeOfficerDiv.style.display = "block";
  console.log("Hello free officer");
});

// GET Station Name From Login Station Page
var stationName = localStorage.getItem("stationName");
var officer_req = localStorage.getItem("officerReq");

console.log("Station ID :", stationName);
console.log("Officer Req :", officer_req);

let officerArray = []; // Initialize an empty array to store officer data

// Get Data from database
async function fetchData(stationName) {
  try {
    const response = await fetch(`http://localhost:8080/officer/getOfficer/${stationName}`);
    const data = await response.json();
    officerArray = data;
    officerTable(officerArray);
  } catch (error) {
    console.error("Error fetching data:", error);
  }
}

// Call the fetchData function with the stationName parameter
fetchData(stationName);

let officer_id = [];

// Function to populate the table with data
async function officerTable(officerArray) {
  let tableBody = document.getElementById("free_table");
  tableBody.innerHTML = "";

  officerArray.forEach((item) => {
      let row = tableBody.insertRow();
      let cell1 = row.insertCell(0);
      let cell2 = row.insertCell(1);
      let cell3 = row.insertCell(2);
      let cell4 = row.insertCell(3);
      let cell5 = row.insertCell(4);

      cell1.textContent = item.officer_id;
      cell2.textContent = item.officer_name;
      cell3.textContent = item.officer_email;
      cell4.textContent = item.officer_phoneNo;
      cell5.textContent = item.officer_skill;

      officer_id.push(item.officer_id);
    
  });

  console.log(officer_id);

  const { timetable } = generateTimetable(officer_id);

  // Privioues Time Table Clear
  try {
    const response = await fetch(
      `http://localhost:8080/station/clearTimeTable?tableName=${stationName}`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
      }
    );

    if (!response.ok) {
      throw new Error("Failed to delete time table.");
    }

    console.log("All Clear Time Table");
  } catch (error) {
    console.error("Error deleting time table:", error.message);
  }

  // Create timetable JSON object as required by the server
  const timetableObj = { timetable };
  console.log(timetable);

  const timetableJson = JSON.stringify(timetable);
  console.log("after JSON : ",timetableJson);

  try {
    const response = await fetch(
      `http://localhost:8080/station/insertTimetable?tableName=${stationName}`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: timetable,
      }
    );

    if (!response.ok) throw new Error("Failed to Save Time Table");

    console.log("Save Time Table");
  } catch (error) {
    console.log("Error: ", error);
  }

  timeTableIMP();
}

//create Time table 
function generateTimetable(officerArray) {
  const daysOfWeek = [
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
    "Sunday",
  ];
  const timetable = {};
  const officersNotWorking = {};

  for (const day of daysOfWeek) {
    timetable[day] = [];
    officersNotWorking[day] = [];
    const availableOfficers = officerArray.slice(); // Make a copy of the array

    while (timetable[day].length < officer_req && availableOfficers.length > 0) {
      const randomIndex = Math.floor(Math.random() * availableOfficers.length);
      const selectedOfficer = availableOfficers.splice(randomIndex, 1)[0];
      timetable[day].push(selectedOfficer);
    }

    // Officers who did not work on this day
    officersNotWorking[day] = availableOfficers;
  }

  return { timetable };
}

async function timeTableIMP() {
  try {
    const response = await fetch(
      `http://localhost:8080/station/getTimetable?tableName=${stationName}`
    );
    if (!response.ok) throw new Error("Failed to fetch timetable data");
    const timeData = await response.json();
    console.log("Time Table : ", timeData);

    const response1 = await fetch(
      "http://localhost:8080/officer/getOfficer"
    );
    if(!response1.ok) throw new Error("Failed to fetch Officer Data");
    const officeData = await response1.json();
    console.log("Officer Data : ", officeData);

    const tabletime = document.createElement("table");
    tabletime.classList.add("styled-table");

    const tablefree = document.createElement("table");
    tablefree.classList.add("styled-table");

    timeData.forEach((item) => {
      const row = tabletime.insertRow();
      const headerCell = row.insertCell(0);
      headerCell.textContent = item.dayOfWeek;
      headerCell.style.textAlign = "left";
      headerCell.style.fontWeight = "bold";

      const freerow = tablefree.insertRow();
      const headerCell1 = freerow.insertCell(0);
      headerCell1.textContent = item.dayOfWeek;
      headerCell1.style.textAlign = "left";
      headerCell1.style.fontWeight = "bold";

      let officers = item.officerWorking;

      // Check if officers is a JSON string, then parse it
      if (typeof officers === "string") {
        officers = JSON.parse(officers);
      }

      // Ensure officers is an array before using forEach
      if (Array.isArray(officers)) {
        // Add officer ID in timetable
        officers.forEach((dataItem) => {
          const cell = row.insertCell();

          // To take officer name
          const officer = officeData.find(officer => officer.officer_id === dataItem);

          cell.textContent = officer.officer_name;
        });
      } else {
        console.log("Invalid officerWorking data:", officers);
      }

      // Remove elements of officers from Allofficer_id
      let temp = officer_id;
      temp = temp.filter((item) => !officers.includes(item));
      // Add officer ID in free Table
      temp.forEach((dataItem) => {
        const cell = freerow.insertCell();

        // To take officer name
        const officer = officeData.find(officer => officer.officer_id === dataItem);

          cell.textContent = officer.officer_name;
      });
    });

    document.getElementById("timetableContainer").appendChild(tabletime);
    document.getElementById("freeContainer").appendChild(tablefree);
  } catch (error) {
    console.error("Error fetching or processing timetable data:", error);
  }
}
