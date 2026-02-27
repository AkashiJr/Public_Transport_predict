let transportData = [];

function getTransport(){
    let stopid = document.getElementById("stopId").value;
    if (!stopid){
        alert("Please select a Stop ID");
        return;
    }
    fetch(`https://data.etabus.gov.hk/v1/transport/kmb/stop-eta/${stopid}`)
    .then(response => response.json())
    .then(data => {
        transportData = data.data;
        if (!transportData || transportData.length === 0){
            document.getElementById("arrival").innerText = "Arrival Time: No Data";
            document.getElementById("eta").innerText = "ETA: -";
            return;
        }
        let first = transportData[0];
        let arrivalTime = new Date(first.eta);
        let etaTime = new Date(arrivalTime.getTime() + 5 * 60000);
        document.getElementById("arrival").innerText = "Arrival Time: " + arrivalTime.toLocaleTimeString();
        document.getElementById("eta").innerText = "Departure: " + etaTime.toLocaleTimeString();
    })
    .catch(error => {
        console.error(error);
        alert("Error fetching data");
    });
}

function addFavourite(){
    if (!transportData || transportData.length === 0){
        alert("No data to favourite");
        return;
    }
    let first = transportData[0];
    let favourites = JSON.parse(localStorage.getItem("favourites")) || [];
    let exists = favourites.find(fav => fav.eta === first.eta);
    if (exists){
        alert("Already added to favourites");
        return;
    }
    favourites.push({
        eta: first.eta
    });
    localStorage.setItem("favourites", JSON.stringify(favourites));
    alert("Added to favourites");
}

function goFavourite(){
    window.location.href = "favourite.html";
}