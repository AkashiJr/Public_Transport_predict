window.onload = loadItinerary;

function loadItinerary(){
    let data = JSON.parse(localStorage.getItem("transportData"));
    if(!data) return;
    let table = document.getElementById("table");
    let now = new Date();
    data.forEach(bus => {
        let eta = new Date(bus.eta);
        let wait = Math.round((eta - now) / 60000);
        let row = table.insertRow();
        row.insertCell(0).innerText = wait;
        row.insertCell(1).innerText = bus.eta;
    });
}

function goBack(){
    window.location.href = "index.html";
}