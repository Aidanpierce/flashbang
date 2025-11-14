
if (document.readyState !== 'loading') {
    const params = new URLSearchParams(window.location.search)
    const input = params.get("input")
    let url = `/cards/input_api/?input=${input}`;
    inputScript(url);
} else {
    document.addEventListener('DOMContentLoaded', function () {
        const params = new URLSearchParams(window.location.search)
        const input = params.get("input")
        let url = `/cards/input_api/?input=${input}`;
        inputScript(url);
    });
}


function inputScript(url){

    fetch(url, {
        method: "GET",
        headers: {
            "X-Requested-With": "XMLHttpRequest",
        }
    })
        .then(response => response.json())
        .then(data => {
            console.log(data)
            const displayBlock = document.getElementById("inputDisplay");
            displayBlock.innerHTML = "";
            displayBlock.innerHTML = data.context;
        });

}