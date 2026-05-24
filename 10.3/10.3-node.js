const axios = require("axios");

axios.get("https://json.geoiplookup.io/").then(response => {
        console.log(response.data);
        console.log(response.data.ip);
        console.log(response.data.country_name);
        console.log(response.data.city);
    }).catch(error => {
        console.log("Browser error");
        console.log(error);
    });