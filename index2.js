async function fetchData() {
    const input = document.getElementById("pokemon-name");
    const pokemonImage = document.getElementById("pokemonsprite");
    const status = document.getElementById("status");
    const pokemonName = input.value.trim().toLowerCase();

    if (!pokemonName) {
        status.textContent = "Please enter a Pokémon name.";
        pokemonImage.style.display = "none";
        input.focus();
        return;
    }

    status.textContent = "Searching…";
    pokemonImage.style.display = "none";

    try {
        const response = await fetch(
            `https://pokeapi.co/api/v2/pokemon/${encodeURIComponent(pokemonName)}`
        );

        if (response.status === 404) {
            throw new Error("Pokémon not found. Check the spelling and try again.");
        }
        if (!response.ok) {
            throw new Error("Could not reach the Pokémon service. Please try again.");
        }

        const data = await response.json();
        const pokemonSprite = data.sprites.front_default;

        if (!pokemonSprite) {
            throw new Error("No sprite is available for this Pokémon.");
        }

        pokemonImage.src = pokemonSprite;
        pokemonImage.alt = `Sprite of ${data.name}`;
        pokemonImage.style.display = "block";
        status.textContent = `Found ${data.name.charAt(0).toUpperCase() + data.name.slice(1)}!`;
    } catch (error) {
        status.textContent = error.message || "Something went wrong. Please try again.";
    }
}

function mode() {
    const body = document.body;
    const isDark = getComputedStyle(body).backgroundColor === "rgb(0, 0, 0)";
    body.style.backgroundColor = isDark ? "white" : "black";
}