// Station Deshbord

// Function to open the pop-up form
function open_station() {
  document.getElementById("station-form").style.display = "block";
}

// Function to close the pop-up form
function close_station() {
  document.getElementById("station-form").style.display = "none";
}

// Function to close the pop-up form
function close_editStation() {
  document.getElementById("edit-stationForm").style.display = "none";
}

// Add station
const add_station = document.querySelector("#save_station");
add_station.addEventListener("submit", async (e) => {
  e.preventDefault();

  const formdata = new FormData(add_station);
  const res = Object.fromEntries(formdata);
  const payload = JSON.stringify(res);
  console.log(payload);

  try {
    const response = await fetch("http://localhost:8080/station/saveStation", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: payload,
    });

    if (!response.ok) throw new Error("Failed to add new officer.");

    console.log("New Station Added");
  } catch (error) {
    console.log("Error: ", error);
  }
  e.target.reset();
  location.reload(true);
  document.getElementById("station-form").style.display = "none";
});

// fetch data of all stations
let stationData = [];
try {
  fetch("http://localhost:8080/station/getStation")
    .then((response) => response.json())
    .then((data) => {
      stationData = data;
      fetchStations(stationData);
      console.log(stationData); // Check the fetched data in the console
    });
} catch (error) {
  console.log("Error: ", error);
}

// Show stations in webpage
function fetchStations(stationData) {
  stationData.forEach((item) => {
    let fetchData = [];
    // Get Data from database
    fetch("http://localhost:8080/officer/getOfficer")
      .then((response) => response.json())
      .then((data) => {
        fetchData = data;
        officer_table(fetchData);
        assign_table(fetchData);
      })
      .catch((error) => {
        console.error("Error fetching data:", error);
      });

    var details = document.createElement("details");

    var summary = document.createElement("summary");
    summary.innerHTML = `<p>Station ID: ${item.station_id}</p>  <p>Station Name: ${item.station_name}</p> <p>Station Place: ${item.station_place}</p> <p>Station Head: ${item.station_head}</p> <p>Requried Officer: ${item.officer_req}</p> <p>Password: ${item.password}</p>`;

    // Update station Detais Button
    let Update = document.createElement("button");
    Update.textContent = "Update";
    Update.className = "action-button";
    Update.style.backgroundColor = "green";
    Update.style.color = "white";
    Update.style.marginLeft = "50%";

    Update.addEventListener("click", async function () {
      //Open the edit station from
      document.getElementById("edit-stationForm").style.display = "block";

      var name = document.getElementById("station_name");
      var place = document.getElementById("place");
      var head = document.getElementById("head");
      var req = document.getElementById("officer_req");
      var pass = document.getElementById("password");

      name.value = item.station_name;
      place.value = item.station_place;
      head.value = item.station_head;
      req.value = item.officer_req;
      pass.value = item.password;

      const update_form = document.querySelector("#edit_station");
      update_form.addEventListener("submit", async (e) => {
        e.preventDefault();

        const station_id = item.station_id;
        const station_name = name.value;
        const station_place = place.value;
        const station_head = head.value;
        const officer_req = req.value;
        const password = pass.value;

        const station = {
          station_id,
          station_name,
          station_place,
          station_head,
          officer_req,
          password,
        };
        
        console.log(station);

        try {
          const response = await fetch(
            `http://localhost:8080/station/editStation/${station_id}`,
            {
              method: "PUT",
              headers: {
                "Content-Type": "application/json",
              },
              body: JSON.stringify(station),
            }
          );

          if (!response.ok) {
            throw new Error("Failed to update station.");
          }
          console.log("Officer Updated");
        } catch (error) {
          console.error("Error updating station: ", error);
        }
        document.getElementById("edit-stationForm").style.display = "none";
      });
    });

    function close_editStation(){

    }

    // Add update button in detais
    details.appendChild(Update);

    // Assign Officer in station Table
    var button = document.createElement("details");
    var summary1 = document.createElement("summary");
    summary1.textContent = "Assign Officer";
    summary1.className = "summary-button";

    var outerDiv1 = document.createElement("div");
    outerDiv1.className = "outer-wrapper";

    var tableDiv1 = document.createElement("div");
    tableDiv1.className = "table-wrapper";

    var table1 = document.createElement("table");
    table1.className = "content-table"; // Add CSS class to table

    var thead1 = document.createElement("thead");
    var tbody1 = document.createElement("tbody");

    var header1 = [
      [
        "Officer ID",
        "Officer Name",
        "Officer Email",
        "Officer Phone",
        "Officer Skill",
        "Station",
        "Action",
      ],
    ];

    // Create table header
    var headerRow1 = document.createElement("tr");
    header1[0].forEach(function (item) {
      var th1 = document.createElement("th");
      th1.textContent = item;
      headerRow1.appendChild(th1);
    });
    thead1.appendChild(headerRow1);

    // Array of properties to include in the table
    const setClumn1 = [
      "officer_id",
      "officer_name",
      "officer_email",
      "officer_phoneNo",
      "officer_skill",
      "station_name",
    ];

    function assign_table(fetchData) {
      // Create table rows with specific values
      fetchData.forEach(function (rowData) {
        let row = document.createElement("tr");
        setClumn1.forEach(function (key) {
          let td = document.createElement("td");
          td.textContent = rowData[key] || "Not Assign"; // Use 'Not Assign' if the property is missing
          row.appendChild(td);
        });

        //Assign Button
        let button = document.createElement("button");
        button.textContent = "Assign";
        button.className = "action-button";

        button.addEventListener("click", async function () {
          button.style.backgroundColor = "green";
          button.style.color = "white";
          button.style.fontWeight = "bold";
          const stationName = { station_name: item.station_name };
          try {
            const response = await fetch(
              `http://localhost:8080/officer/setStation/${rowData["officer_id"]}`,
              {
                method: "PUT",
                headers: {
                  "Content-Type": "application/json",
                },
                body: JSON.stringify(stationName),
              }
            );

            if (!response.ok) {
              throw new Error("Failed to update setStation.");
            }
            console.log("Station Updated");
          } catch (error) {
            console.error("Error updating Station: ", error);
          }
        });

        row.appendChild(button);
        tbody1.appendChild(row);
      });
    }

    // Append table structure to the table
    table1.appendChild(thead1);
    table1.appendChild(tbody1);

    tableDiv1.appendChild(table1);

    outerDiv1.appendChild(tableDiv1);

    button.appendChild(summary1);
    button.appendChild(outerDiv1);

    // Station Officer's Table
    var outerDiv = document.createElement("div");
    outerDiv.className = "outer-wrapper";

    var tableDiv = document.createElement("div");
    tableDiv.className = "table-wrapper";

    var table = document.createElement("table");
    table.className = "content-table"; // Add CSS class to table

    var thead = document.createElement("thead");
    var tbody = document.createElement("tbody");

    var header = [
      [
        "Officer ID",
        "Officer Name",
        "Officer Email",
        "Officer Phone",
        "Officer Skill",
        "Action",
      ],
    ];

    // Create table header
    var headerRow = document.createElement("tr");
    header[0].forEach(function (item) {
      var th = document.createElement("th");
      th.textContent = item;
      headerRow.appendChild(th);
    });
    thead.appendChild(headerRow);

    // Array of properties to include in the table
    const setClumn = [
      "officer_id",
      "officer_name",
      "officer_email",
      "officer_phoneNo",
      "officer_skill",
    ];

    let s = "station_name";
    function officer_table(fetchData) {
      // To check officer = officer_required if true we disable assing button
      // let countOfficer = 0;
      // let check = 0;

      // Create table rows with specific values
      fetchData.forEach(function (rowData) {
        let row = document.createElement("tr");

        // if (rowData[s] == item.station_name) {
        //   check = 1;
        //   countOfficer++;
        // }

        let check1 = 0;
        setClumn.forEach(function (key) {
          if (rowData[s] == item.station_name) {
            let td = document.createElement("td");
            td.textContent = rowData[key];
            row.appendChild(td);
            check1 = 1;
          }
        });
        if (check1) {
          // if (countOfficer >= item.officer_req) {
          //   button.style.display = "none";
          // }
          // Remove Officer from station Button
          let remove = document.createElement("button");
          remove.textContent = "Remove";
          remove.className = "action-button";

          remove.addEventListener("click", async function () {
            remove.style.backgroundColor = "red";
            remove.style.color = "white";
            remove.style.fontWeight = "bold";
            const stationName = { station_name: "" };
            try {
              const response = await fetch(
                `http://localhost:8080/officer/setStation/${rowData["officer_id"]}`,
                {
                  method: "PUT",
                  headers: {
                    "Content-Type": "application/json",
                  },
                  body: JSON.stringify(stationName),
                }
              );

              if (!response.ok) {
                throw new Error("Failed to update setStation.");
              }
              console.log("Station Updated");
            } catch (error) {
              console.error("Error updating Station: ", error);
            }
          });
          row.appendChild(remove);
          tbody.appendChild(row);
        }
      });
    }
    // Append table structure to the table
    table.appendChild(thead);
    table.appendChild(tbody);

    tableDiv.appendChild(table);

    outerDiv.appendChild(tableDiv);

    details.appendChild(summary);
    details.appendChild(button);
    details.appendChild(outerDiv);

    // Select the container div and append the details element to it
    var container = document.getElementById("stationID");
    container.appendChild(details);
  });
}
