

function example(url) {
    fetch(url, {
        headers: {
            "X-Requested-With": "XMLHttpRequest",
        }
    })
        .then(response => response.json())
        .then(data => { // the data is the parsed json from the response.
            const exList = document.getElementById("example_list");
            exList.innerHTML = "";

            (data.context).forEach(deck => { // this goes through context, and no matter what you called your variable, it'll iterate through it.
                const ThisHTMLElement = `
                    <li>
                      <p>Deck name: ${deck.name}</p>
                    </li>`
                exList.innerHTML += ThisHTMLElement;
            });
        });
}