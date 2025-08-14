document.addEventListener("DOMContentLoaded", function () {
    const detailsButtons = document.querySelectorAll("#details-button");
    const changeLinks = document.querySelectorAll(".rightBox a");
    const locationLinks = document.querySelectorAll(".locationBox a");


    // detailsButtons.forEach(button => {
    //     button.addEventListener("click", function () {
    //         // alert("Redirecting to hostel details page...");
    //         window.location.href = "details.html"; // Change this to the actual URL
    //     });
    // });


    // changeLinks.forEach(link => {
    //     link.addEventListener("click", function (event) {
    //         event.preventDefault();
    //         alert("Change amount option coming soon!");
    //     });
    // });

    locationLinks.forEach(link => {
        link.addEventListener("click", function (event) {
            event.preventDefault();
            // alert("Opening location on map...");
            window.open("https://maps.app.goo.gl/9wWn6q5Uu7krGHdo8", "_blank"); // Replace with actual location
        });
    });

    

    window.addEventListener("resize", adjustLayout);
    adjustLayout();


    fetch('http://localhost:5000/api/pgs')
    .then(response => response.json())
    .then(data => {
        let pgList = document.getElementById('pg-list');
        data.forEach(pg => {
            let div = document.createElement('div');
            div.innerHTML = `<h3>${pg.name}</h3><p>${pg.city}, ${pg.state}</p><p>Price: ₹${pg.price}</p>`;
            pgList.appendChild(div);
        });
    })
    .catch(error => console.error('Error:', error));

});