
// ==========================================
// THE LAST SECRET - DETECTIVE MYSTERY GAME
// ==========================================


// 1. GET HTML ELEMENTS

const introScreen = document.getElementById("introScreen");
const gameScreen = document.getElementById("gameScreen");
const endScreen = document.getElementById("endScreen");

const modal = document.getElementById("modal");
const modalTitle = document.getElementById("modalTitle");
const modalText = document.getElementById("modalText");


// 2. GAME VARIABLES

let collectedClues = [];
let questionedSuspects = [];

const realThief = "daniel";


// 3. CLUES INFORMATION

const clues = {

    window: {
        title: "Broken Window",
        description: "You examine the broken window. Most of the glass is outside the mansion. This means someone broke the window FROM INSIDE to make it look like an outside robbery."
    },

    glove: {
        title: "Black Glove",
        description: "You find a black leather glove. Inside it, there is a small embroidered letter D. Someone tried to hide their initials."
    },

    letter: {
        title: "Secret Letter",
        description: "The letter says: Daniel, you have until Friday to repay the money. Otherwise, everyone will discover what you did. It is signed by an unknown person."
    },

    clock: {
        title: "Broken Clock",
        description: "The clock stopped at 10:15 PM. The owner confirms that the electricity went out at exactly that time."
    },

    footprint: {
        title: "Footprints",
        description: "You discover footprints outside the room. They belong to someone wearing expensive formal shoes. There are no signs of mud."
    }

};


// 4. SUSPECTS INFORMATION

const suspects = {

    sarah: {
        name: "Sarah",
        role: "Housekeeper",
        answer: "I was cleaning the kitchen all evening. I heard something fall during the blackout, but I never went near the diamond room."
    },

    james: {
        name: "James",
        role: "Butler",
        answer: "I was serving drinks to the guests. I remember seeing Daniel near the hallway before the lights went out."
    },

    emily: {
        name: "Emily",
        role: "Owner's Daughter",
        answer: "I was in my bedroom. My father and I had an argument earlier, but I would never steal his diamond."
    },

    daniel: {
        name: "Daniel",
        role: "Business Partner",
        answer: "I was outside in the garden at 10:15 PM. I never entered the diamond room. I was wearing my brown leather gloves that evening."
    }

};


// 5. START THE GAME

function startGame() {

    introScreen.classList.add("hidden");
    endScreen.classList.add("hidden");

    gameScreen.classList.remove("hidden");

    resetInvestigation();

}


// 6. RESET INVESTIGATION

function resetInvestigation() {

    collectedClues = [];
    questionedSuspects = [];

    document.getElementById("evidenceCount").textContent = "0 / 5";

    document.getElementById("evidenceList").innerHTML =
        '<p class="empty">No evidence collected yet.</p>';

    document.getElementById("interviewText").textContent =
        "Select a suspect to begin questioning.";

    document.getElementById("suspectChoice").value = "";

    document.querySelectorAll(".found").forEach(element => {
        element.textContent = "";
    });

    document.querySelectorAll(".clue-card").forEach(card => {
        card.style.borderColor = "";
    });

}


// 7. INVESTIGATE CLUES

function investigate(clueName) {

    // Check if already investigated

    if (collectedClues.includes(clueName)) {

        showModal(
            "Already Investigated",
            "You already collected this evidence!"
        );

        return;
    }

    // Add clue to collected evidence

    collectedClues.push(clueName);

    const clue = clues[clueName];

    // Update evidence counter

    document.getElementById("evidenceCount").textContent =
        collectedClues.length + " / 5";

    // Update evidence list

    const evidenceList = document.getElementById("evidenceList");

    if (collectedClues.length === 1) {
        evidenceList.innerHTML = "";
    }

    const evidenceItem = document.createElement("div");

    evidenceItem.className = "evidence-item";
    evidenceItem.textContent = "✓ " + clue.title;

    evidenceList.appendChild(evidenceItem);

    // Mark clue as found

    document.getElementById("found-" + clueName).textContent =
        "✓ FOUND";

    // Change card border

    const card = document.querySelector(
        '[onclick="investigate(\'' + clueName + '\')"]'
    );

    if (card) {
        card.style.borderColor = "#8ed6a1";
    }

    // Show clue information

    showModal(clue.title, clue.description);

}


// 8. QUESTION SUSPECTS

function question(suspectName) {

    const suspect = suspects[suspectName];

    if (!suspect) {
        return;
    }

    const interviewText =
        document.getElementById("interviewText");

    // Show suspect's information

    interviewText.innerHTML =
        "<strong>" + suspect.name +
        " - " + suspect.role +
        "</strong><br><br>" +
        '"' + suspect.answer + '"';

    // Remember questioned suspects

    if (!questionedSuspects.includes(suspectName)) {

        questionedSuspects.push(suspectName);

    }

}


// 9. SOLVE THE CASE

function solveCase() {

    const choice =
        document.getElementById("suspectChoice").value;

    // Check if a suspect was selected

    if (choice === "") {

        showModal(
            "No Accusation",
            "Please choose a suspect first!"
        );

        return;
    }

    // Require at least 3 clues

    if (collectedClues.length < 3) {

        showModal(
            "Not Enough Evidence",
            "You need to investigate at least 3 clues before solving the case!"
        );

        return;
    }

    // Show ending screen

    gameScreen.classList.add("hidden");
    endScreen.classList.remove("hidden");

    const endTitle =
        document.getElementById("endTitle");

    const endMessage =
        document.getElementById("endMessage");

    const finalDetails =
        document.getElementById("finalDetails");


    // Correct accusation

    if (choice === realThief) {

        endTitle.textContent = "CASE SOLVED!";

        endMessage.textContent =
            "Congratulations, Detective! You discovered the real thief and solved the mystery!";

        finalDetails.innerHTML =
            "<strong>THE THIEF WAS DANIEL!</strong><br><br>" +
            "The black glove had his initial. " +
            "The secret letter revealed his financial problems. " +
            "James saw him near the hallway. " +
            "Daniel lied about being in the garden.";

    }

    // Wrong accusation

    else {

        endTitle.textContent = "CASE UNSOLVED";

        endMessage.textContent =
            "Unfortunately, your accusation was incorrect. You accused " +
            suspects[choice].name + ".";

        finalDetails.innerHTML =
            "<strong>THE REAL THIEF WAS DANIEL!</strong><br><br>" +
            "Daniel had serious financial problems. " +
            "He stole the diamond and staged the broken window " +
            "to make it look like an outside robbery.";

    }

    // Investigation statistics

    finalDetails.innerHTML +=
        "<br><br>Evidence collected: " +
        collectedClues.length + " / 5" +
        "<br>Suspects questioned: " +
        questionedSuspects.length + " / 4";

}


// 10. SHOW POPUP

function showModal(title, description) {

    modalTitle.textContent = title;

    modalText.textContent = description;

    modal.classList.remove("hidden");

}


// 11. CLOSE POPUP

function closeModal() {

    modal.classList.add("hidden");

}


// 12. PLAY AGAIN

function restartGame() {

    modal.classList.add("hidden");

    endScreen.classList.add("hidden");

    introScreen.classList.remove("hidden");

    resetInvestigation();

}


// 13. START WITH A CLEAN GAME

resetInvestigation();
