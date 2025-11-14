
function helloWorld(url){

    fetch(url, {
        method: "GET",
        headers: {
            "X-Requested-With": "XMLHttpRequest",
        }
    })
    .then(response => response.json())
    .then(data => {
        const helloBlock = document.getElementById("helloWorld")
        helloBlock.innerHTML = ""
        helloBlock.innerHTML = data.context
    });

}