$(document).ready(function () {
    console.log("main.js loaded");

    $.getJSON("data.json", function (data) {
        console.log("JSON loaded!", data);

        $.each(data, function (index, spot) {
            const latitude = spot.location[0];
            const longitude = spot.location[1];

            const googleMaps = `https://www.google.com/maps?q=${latitude},${longitude}`;

            $("#locations").append(`
                <tr>
                    <td>${spot.name}</td>
                    <td>${spot.description}</td>
                    <td><a href="${googleMaps}" target="_blank">View Location</a></td>
                </tr>
            `);
        });
    }).fail(function () {
        console.log("Could not load data.json");
    });
});