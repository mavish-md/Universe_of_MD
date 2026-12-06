
const gameInformation = {
    rps: {
        name: "Rock Paper Scissors",
        description: "Choose rock, paper or scissors. Can you predict MD's next move?"
    },

    memory: {
        name: "Memory Challenge",
        description: "Remember the sequence of symbols and test your memory against the challenge."
    },

    tictactoe: {
        name: "Tic-Tac-Toe",
        description: "Take turns placing your marks. Try to defeat MD with your strategy."
    },

    number: {
        name: "Number Guessing",
        description: "MD has selected a secret number. Use the clues to discover it."
    },

    math: {
        name: "Math Puzzle",
        description: "Solve randomly generated mathematical challenges before time runs out."
    },

    battle: {
        name: "Arena Battle",
        description: "Enter a turn-based contest and compete against MD in the Sakaar arena."
    }
};

// Display visitor name
const visitorName = sessionStorage.getItem("mdVisitorName");
const welcomeText = document.getElementById("gameWelcomeText");

if (welcomeText && visitorName) {
    welcomeText.textContent =
        `Welcome, ${visitorName}. MD is waiting for your challenge.`;
}

// Game selection
const gameCards = document.querySelectorAll(".game-card");

const selectedGameName = document.getElementById("selectedGameName");
const selectedGameDescription = document.getElementById("selectedGameDescription");
const selectedGameStatus = document.getElementById("selectedGameStatus");

gameCards.forEach(card => {
    card.addEventListener("click", () => {

        const gameID = card.dataset.game;
        const game = gameInformation[gameID];

        if (!game) return;

        // Remove previous selection
        gameCards.forEach(item => {
            item.classList.remove("active");
        });

        // Highlight selected game
        card.classList.add("active");

        // Update selected game information
        selectedGameName.textContent = game.name;
        selectedGameDescription.textContent = game.description;
        selectedGameStatus.textContent = "SELECTED";
    });
});
