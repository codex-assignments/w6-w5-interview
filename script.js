'use strict';

const mainEl = document.getElementById("mainEl")

// fetch function

async function getPokemon(url) {
    const res = await fetch(url)
    if (!res.ok) {
        return
    }
    const data = await res.json()
    return data
}

function render(pokemonObject) {
    const p = document.createElement("p");
    p.textContent = "Name: " + pokemonObject.name
    mainEl.appendChild(p)

}

// main run function

async function main() {
    const pokemon = await getPokemon("https://pokeapi.co/api/v2/pokemon/6");
    console.log(pokemon)
    render(pokemon)
}

main()