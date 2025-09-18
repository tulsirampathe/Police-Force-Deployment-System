// fetch data of all stations
let stationData1 = [];
try {
  fetch("http://localhost:8080/station/getStation")
    .then((response) => response.json())
    .then((data) => {
      stationData1 = data;
      stationDetails(stationData1);
      console.log(stationData1); // Check the fetched data in the console
    });
} catch (error) {
  console.log("Error: ", error);
}

// Show stations in webpage
function stationDetails(stationData1) {
  stationData1.forEach((item) => {
    let fetchData = [];
    // Get Data from database
    fetch("http://localhost:8080/officer/getOfficer")
      .then((response) => response.json())
      .then((data) => {
        fetchData = data;
      })
      .catch((error) => {
        console.error("Error fetching data:", error);
      });

    var details = document.createElement("details");

    var summary = document.createElement("summary");
    summary.innerHTML = `<p>Station ID: ${item.station_id}</p>  <p>Station Name: ${item.station_name}</p> <p>Station Place: ${item.station_place}</p> <p>Station Head: ${item.station_head}</p> <p>Requried Officer: ${item.officer_req}</p> <p>Password: ${item.password}</p>`;

    var h = document.createElement("h1");
    h.textContent = "Welcom to Our Statioin";
    h.style.textAlign = "center";

    details.appendChild(summary);
    details.appendChild(h);

    // Select the container div and append the details element to it
    var container = document.getElementById("station_id");
    container.appendChild(details);
  });
}