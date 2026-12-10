let deckId
let template =''
function handleClick() {
    fetch("https://apis.scrimba.com/deckofcards/api/deck/new/shuffle/")
        .then(res => res.json())
        .then(data => {
            console.log(data)
            deckId = data.deck_id
        })
}

document.getElementById("new-deck").addEventListener("click", handleClick)

document.getElementById("draw-cards").addEventListener("click", () => {
    fetch(`https://apis.scrimba.com/deckofcards/api/deck/${deckId}/draw/?count=2`)
        .then(res => res.json())
        .then((data) =>
        {      console.log(data)
                let array = data.cards
                console.log(array)
                for (let i = 0; i < array.length; i++){
                    template += `<img src = '${array[i].image}'/>`
                    console.log(template)
                }
                document.getElementById('container').innerHTML += template
                template = ""
            }
        )
})

