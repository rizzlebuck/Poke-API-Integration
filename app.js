const form = document.getElementById('pokemonForm');
const pokeContainer = document.getElementById('pokemonResult'); 

async function searchPokemon(event) {
    event.preventDefault(); 

    const input = document.getElementById('pokemonInput');
    const pokemonNameOrId = input.value.trim().toLowerCase();

    if (!pokemonNameOrId) return;

    pokeContainer.innerHTML = `<p>Loading...</p>`;

    try {
        const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${pokemonNameOrId}`);
        if (!response.ok) throw new Error('Pokemon not found');
        
        const data = await response.json();

        pokeContainer.innerHTML = `
            <h3>${data.name.toUpperCase()}</h3>
            <img src="${data.sprites.front_default}" alt="${data.name}" />
            <p>ID: ${data.id}</p>
            <p>Type: ${data.types.map(t => t.type.name).join(', ')}</p>
        `;
    } catch (error) {
        pokeContainer.innerHTML = `<p style="color: red;">Error: Pokémon not found.</p>`;
        console.error("Error fetching Pokémon:", error);
    }
}

// Attach the event listener to the form
form.addEventListener('submit', searchPokemon);
