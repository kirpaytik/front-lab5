const axios = require("axios");

axios.get("https://vk.com").then(response => {
        console.log(response.data);
    }).catch(error => {
        console.log("Node.js error:");
        console.log(error);
    });
