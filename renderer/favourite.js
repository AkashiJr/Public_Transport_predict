function loadFavourites(){
    let favourites = JSON.parse(localStorage.getItem("favourites")) || [];
    let table = document.getElementById("favTable");
    table.innerHTML = "";
    if (favourites.length === 0){
        table.innerHTML = "<tr><td colspan='2'>No favourites saved</td></tr>";
        return;
    }
    favourites.forEach((fav, index) => {
        let row = `
        <tr>
            <td>${new Date(fav.eta).toLocaleString()}</td>
            <td>
                <button onclick="removeFavourite(${index})">
                Remove
                </button>
            </td>
        </tr>
        `;
        table.innerHTML += row;
    });
}

function removeFavourite(index){
    let favourites = JSON.parse(localStorage.getItem("favourites")) || [];
    favourites.splice(index, 1);
    localStorage.setItem("favourites", JSON.stringify(favourites));
    loadFavourites();
}

function goBack(){
    window.location.href = "index.html";
}

loadFavourites();