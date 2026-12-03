// 1. PET DATA

const defaultPet = {
  hunger: 80,
  happiness: 80,
  energy: 80,
  cleanliness: 80,
};

let pet = loadGame();

// 2. LOAD SAVED GAME

function loadGame() {
  const savedPet = localStorage.getItem("myPet");

  if (savedPet) {
    return JSON.parse(savedPet);
  }

  return { ...defaultPet };
}

// 3. SAVE GAME

function saveGame() {
  localStorage.setItem("myPet", JSON.stringify(pet));
}

// 4. UPDATE THE SCREEN

function updateScreen(message = "") {
  const stats = ["hunger", "happiness", "energy", "cleanliness"];

  stats.forEach((stat) => {
    document.getElementById(`${stat}-value`).textContent = pet[stat] + "%";

    document.getElementById(`${stat}-bar`).style.width = pet[stat] + "%";
  });

  // Calculate average stats

  const average = Object.values(pet).reduce((sum, value) => sum + value, 0) / 4;

  // Change pet expression

  let expression = "🐱";

  if (average < 50) {
    expression = "😿";
  } else if (average > 85) {
    expression = "😻";
  }

  document.getElementById("pet").textContent = expression;

  // Default messages

  if (message === "") {
    if (average < 25) {
      message = "I'm not feeling very well...";
    } else if (average < 50) {
      message = "Can you take better care of me?";
    } else {
      message = "I'm having a lovely day! ❤️";
    }
  }

  document.getElementById("message").textContent = message;

  saveGame();
}

// 5. CHANGE PET STATS

function changeStat(stat, amount) {
  pet[stat] = Math.max(0, Math.min(100, pet[stat] + amount));
}

// 6. FEED THE PET

function feedPet() {
  if (pet.hunger === 100) {
    updateScreen("I'm full! No more food please!");
    return;
  }

  changeStat("hunger", 20);
  changeStat("happiness", 5);
  changeStat("cleanliness", -3);

  updateScreen("Yummy! That was delicious! 🍎");
}

// 7. PLAY WITH THE PET

function playWithPet() {
  if (pet.energy < 15) {
    updateScreen("I'm too tired to play. Let me sleep!");
    return;
  }

  changeStat("happiness", 20);
  changeStat("energy", -15);
  changeStat("hunger", -10);
  changeStat("cleanliness", -10);

  updateScreen("YAY! I love playing with you! 🎾");
}

// 8. LET THE PET SLEEP

function sleepPet() {
  if (pet.energy === 100) {
    updateScreen("I'm already fully rested!");
    return;
  }

  changeStat("energy", 30);
  changeStat("hunger", -10);

  updateScreen("Zzz... I had a nice nap! 💤");
}

// 9. CLEAN THE PET

function cleanPet() {
  if (pet.cleanliness === 100) {
    updateScreen("I'm already squeaky clean!");
    return;
  }

  changeStat("cleanliness", 30);
  changeStat("happiness", 5);
  changeStat("energy", -5);

  updateScreen("I feel so fresh and clean! 🛁");
}

// 10. BUTTON EVENT LISTENERS

document.getElementById("feed-btn").addEventListener("click", feedPet);

document.getElementById("play-btn").addEventListener("click", playWithPet);

document.getElementById("sleep-btn").addEventListener("click", sleepPet);

document.getElementById("clean-btn").addEventListener("click", cleanPet);

// 11. STATS CHANGE OVER TIME

setInterval(() => {
  changeStat("hunger", -2);
  changeStat("happiness", -1);
  changeStat("energy", -1);
  changeStat("cleanliness", -1);

  updateScreen();
}, 10000);

// 12. RESET GAME

function resetGame() {
  pet = { ...defaultPet };

  updateScreen("A new adventure begins! 🐱");
}

document.getElementById("reset-btn").addEventListener("click", resetGame);

// 13. INITIAL SCREEN

updateScreen("Hello! I'm happy to meet you!");
