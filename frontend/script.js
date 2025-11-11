const API_BASE_URL = "http://localhost:3000/api";

const playerForm = document.getElementById("add-player-form");
const playerNameInput = document.getElementById("player-name");
const matchForm = document.getElementById("record-match-form");
const winnerSelect = document.getElementById("winner-select");
const loserSelect = document.getElementById("loser-select");
const playersBody = document.getElementById("players-body");
const leaderboardBody = document.getElementById("leaderboard-body");
const matchesBody = document.getElementById("matches-body");

document.addEventListener("DOMContentLoaded", () => {
  loadPlayers();
  loadLeaderboard();
  loadMatches();
  setupEventListeners();
});

function setupEventListeners() {
  playerForm.addEventListener("submit", handleAddPlayer);
  matchForm.addEventListener("submit", handleRecordMatch);
}

async function loadPlayers() {
  try {
    const response = await fetch(`${API_BASE_URL}/players`);
    const players = await response.json();

    displayPlayers(players);
    populatePlayerSelects(players);
  } catch (error) {
    console.error("Error loading players:", error);
    showError("Failed to load players");
  }
}

function displayPlayers(players) {
  if (players.length === 0) {
    playersBody.innerHTML =
      '<tr><td colspan="4" class="no-data">No players added yet</td></tr>';
    return;
  }

  playersBody.innerHTML = players
    .map(
      (player) => `
        <tr>
            <td>${player.name}</td>
            <td>${player.wins}</td>
            <td>${player.losses}</td>
            <td>
                <button class="btn btn-danger" onclick="deletePlayer(${player.id})">
                    Remove
                </button>
            </td>
        </tr>
    `,
    )
    .join("");
}

function populatePlayerSelects(players) {
  const options = players
    .map((player) => `<option value="${player.id}">${player.name}</option>`)
    .join("");

  winnerSelect.innerHTML = '<option value="">Select winner</option>' + options;
  loserSelect.innerHTML = '<option value="">Select loser</option>' + options;
}

async function handleAddPlayer(event) {
  event.preventDefault();

  const name = playerNameInput.value.trim();
  if (!name) return;

  try {
    const response = await fetch(`${API_BASE_URL}/players`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ player: { name } }),
    });

    if (response.ok) {
      playerNameInput.value = "";
      await loadPlayers();
      await loadLeaderboard();
      showSuccess("Player added successfully!");
    } else {
      const error = await response.json();
      showError(
        error.errors ? error.errors.join(", ") : "Failed to add player",
      );
    }
  } catch (error) {
    console.error("Error adding player:", error);
    showError("Failed to add player");
  }
}

async function deletePlayer(playerId) {
  if (
    !confirm(
      "Are you sure you want to remove this player? All their match history will be deleted.",
    )
  ) {
    return;
  }

  try {
    const response = await fetch(`${API_BASE_URL}/players/${playerId}`, {
      method: "DELETE",
    });

    if (response.ok) {
      await loadPlayers();
      await loadLeaderboard();
      await loadMatches();
      showSuccess("Player removed successfully!");
    } else {
      showError("Failed to remove player");
    }
  } catch (error) {
    console.error("Error deleting player:", error);
    showError("Failed to remove player");
  }
}

async function handleRecordMatch(event) {
  event.preventDefault();

  const winnerId = winnerSelect.value;
  const loserId = loserSelect.value;

  if (!winnerId || !loserId) {
    showError("Please select both winner and loser");
    return;
  }

  if (winnerId === loserId) {
    showError("Winner and loser must be different players");
    return;
  }

  try {
    const response = await fetch(`${API_BASE_URL}/matches`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        match: {
          winner_id: winnerId,
          loser_id: loserId,
        },
      }),
    });

    if (response.ok) {
      winnerSelect.value = "";
      loserSelect.value = "";
      await loadPlayers();
      await loadLeaderboard();
      await loadMatches();
      showSuccess("Match recorded successfully!");
    } else {
      const error = await response.json();
      showError(
        error.errors ? error.errors.join(", ") : "Failed to record match",
      );
    }
  } catch (error) {
    console.error("Error recording match:", error);
    showError("Failed to record match");
  }
}

async function loadLeaderboard() {
  try {
    const response = await fetch(`${API_BASE_URL}/leaderboard`);
    const players = await response.json();

    displayLeaderboard(players);
  } catch (error) {
    console.error("Error loading leaderboard:", error);
    showError("Failed to load leaderboard");
  }
}

function displayLeaderboard(players) {
  if (players.length === 0) {
    leaderboardBody.innerHTML =
      '<tr><td colspan="5" class="no-data">No players in leaderboard yet</td></tr>';
    return;
  }

  leaderboardBody.innerHTML = players
    .map((player, index) => {
      const rank = index + 1;
      const totalMatches = player.wins + player.losses;
      const winRate =
        totalMatches > 0 ? ((player.wins / totalMatches) * 100).toFixed(1) : 0;
      const winRateClass =
        winRate >= 60 ? "high" : winRate >= 40 ? "medium" : "low";
      const rankClass =
        rank === 1
          ? "rank-1"
          : rank === 2
          ? "rank-2"
          : rank === 3
          ? "rank-3"
          : "rank-other";

      return `
            <tr>
                <td><span class="rank-badge ${rankClass}">${rank}</span></td>
                <td><strong>${player.name}</strong></td>
                <td>${player.wins}</td>
                <td>${player.losses}</td>
                <td><span class="win-rate ${winRateClass}">${winRate}%</span></td>
            </tr>
        `;
    })
    .join("");
}

async function loadMatches() {
  try {
    const response = await fetch(`${API_BASE_URL}/matches`);
    const matches = await response.json();

    displayMatches(matches);
  } catch (error) {
    console.error("Error loading matches:", error);
    showError("Failed to load matches");
  }
}

function displayMatches(matches) {
  if (matches.length === 0) {
    matchesBody.innerHTML =
      '<tr><td colspan="3" class="no-data">No matches recorded yet</td></tr>';
    return;
  }

  const recentMatches = matches.slice(0, 10);

  matchesBody.innerHTML = recentMatches
    .map((match) => {
      const date = new Date(match.played_at || match.created_at);
      const formattedDate =
        date.toLocaleDateString() +
        " " +
        date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

      return `
            <tr>
                <td>${formattedDate}</td>
                <td><strong>${match.winner.name}</strong></td>
                <td>${match.loser.name}</td>
            </tr>
        `;
    })
    .join("");
}

function showSuccess(message) {
  showAlert(message, "success");
}

function showError(message) {
  showAlert(message, "error");
}

function showAlert(message, type) {
  const alertDiv = document.createElement("div");
  alertDiv.className = `alert alert-${type}`;
  alertDiv.textContent = message;

  const container = document.querySelector(".container");
  container.insertBefore(alertDiv, container.firstChild);

  setTimeout(() => {
    alertDiv.remove();
  }, 5000);

  // Scroll to top to show the alert
  window.scrollTo({ top: 0, behavior: "smooth" });
}
