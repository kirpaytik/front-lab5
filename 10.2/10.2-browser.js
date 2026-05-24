axios.get("https://vk.com").then(response => {
        console.log(response.data);
    }).catch(error => {
        console.log("Browser error:");
        console.log(error);
    });
