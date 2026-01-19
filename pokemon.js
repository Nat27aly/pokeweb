const MAX_POKEMON = 151
const listWrapper = document.querySelector('.list-wrapper')
const searchInput = document.querySelector('#search-input')
const numberFilter = document.querySelector('#number')
const nameFilter = document.querySelector('#name')
const notFoundMessage = document.querySelector('#not-found-message')

let allPokemons = []

const BASE_URL = `https://pokeapi.co/api/v2/`

fetchAllPokemons()

async function fetchAllPokemons() {
  try {
    const res = await fetch(`${BASE_URL}pokemon?limit=${MAX_POKEMON}`)
    const data = await res.json()
    allPokemons = data.results
    displayPokemons(allPokemons)
  } catch (err) {
    console.error('Algo malo ha pasaoo: ', err)
  }
}

async function fetchPokemonDetails(id) {
  try {
    const [pokemon, pokemonSpecies] = await Promise.all([
      fetch(`${BASE_URL}pokemon/${id}`).then((res) => {
        return res.json()
      }),
      fetch(`${BASE_URL}pokemon-species/${id}`).then((res) => {
        return res.json()
      }),
    ])
    return true
  } catch (e) {
    console.error('Failed to fetch Pokemon data before redirect', e)
  }
}

function displayPokemons(pokemon) {
  listWrapper.innerHTML = ''

  pokemon.forEach((pokemon) => {
    const pokemonId = pokemon.url.split('/')[6]
    const listItem = document.createElement('div')
    listItem.className = 'list-item'
    listItem.innerHTML = `
    <div class="number-wrap">
    <p class="caption-fonts">#${pokemonId}</p>
    </div> 
    <div class="image-wrap">
    <img src="https://raw.githubusercontent.com/pokeapi/sprites/master/sprites/pokemon/other/dream-world/${pokemonId}.svg" alt="${pokemon.name} pokemon image"/>
    </div>
    <div class="name-wrap">
    <p class="body3-fonts">${pokemon.name}</p>
    </div> 
    `

    listItem.addEventListener('click', async () => {
      const success = await fetchPokemonDetails(pokemonId)
      if (success) {
        window.location.href = `./detail.html?id=${pokemonId}`
      }
    })
    listWrapper.appendChild(listItem)
  })
}
