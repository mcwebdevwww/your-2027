
// =============================================
// YOUR 2027 - COMPLETE JAVASCRIPT
// =============================================


// 1. SUPABASE CONNECTION

const SUPABASE_URL = "https://hmomkdzcmrjqtlmlxzqy.supabase.co";

// Your public publishable key
const SUPABASE_KEY = "sb_publishable_riMcbSgTzBBwCOd25dREiA_Uy0Gvgkj";

const db = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_KEY
);

console.log("Supabase connection initialized!");


// 2. NEW YEAR COUNTDOWN

const newYear = new Date(2027, 0, 1, 0, 0, 0);

function updateCountdown() {
    const now = new Date();
    const difference = Math.max(0, newYear - now);

    const days = Math.floor(difference / 86400000);
    const hours = Math.floor((difference % 86400000) / 3600000);
    const minutes = Math.floor((difference % 3600000) / 60000);
    const seconds = Math.floor((difference % 60000) / 1000);

    document.getElementById("days").textContent =
        String(days).padStart(3, "0");

    document.getElementById("hours").textContent =
        String(hours).padStart(2, "0");

    document.getElementById("minutes").textContent =
        String(minutes).padStart(2, "0");

    document.getElementById("seconds").textContent =
        String(seconds).padStart(2, "0");
}

updateCountdown();
setInterval(updateCountdown, 1000);


// 3. EXACTLY 10 QUESTIONS

const questions = [
    {
        title: "What is your full name?",
        subtitle: "Your 2027 story deserves a name.",
        type: "text",
        key: "name",
        placeholder: "Enter your name"
    },
    {
        title: "What should we call you?",
        subtitle: "Your nickname (optional).",
        type: "text",
        key: "nickname",
        placeholder: "Enter your nickname"
    },
    {
        title: "What is your date of birth?",
        subtitle: "Optional. You can skip this question.",
        type: "date",
        key: "birthday"
    },
    {
        title: "How would you describe yourself?",
        subtitle: "Choose the personality that suits you.",
        type: "choice",
        key: "personality",
        options: [
            "Introvert",
            "Extrovert",
            "Ambivert",
            "Depends on my mood"
        ]
    },
    {
        title: "What is your current relationship status?",
        subtitle: "Optional. You can skip this question.",
        type: "choice",
        key: "relationship",
        options: [
            "Single",
            "In a relationship",
            "It's complicated",
            "Prefer not to say"
        ]
    },
    {
        title: "What is your biggest goal for 2027?",
        subtitle: "What do you want to achieve?",
        type: "choice",
        key: "goal",
        options: [
            "Academic success",
            "Career growth",
            "Travel the world",
            "Personal growth",
            "Financial goals",
            "Make new friends"
        ]
    },
    {
        title: "What do you want most in 2027?",
        subtitle: "Choose your biggest wish.",
        type: "choice",
        key: "wish",
        options: [
            "Happiness",
            "Success",
            "Love and friendship",
            "Adventure",
            "Peace",
            "Unexpected surprises"
        ]
    },
    {
        title: "Describe your 2026 in one word.",
        subtitle: "Choose what best describes your year.",
        type: "choice",
        key: "year2026",
        options: [
            "Amazing",
            "Memorable",
            "Challenging",
            "Unpredictable",
            "Peaceful",
            "Ordinary"
        ]
    },
    {
        title: "What is your favourite colour?",
        subtitle: "Choose your favourite shade.",
        type: "choice",
        key: "colour",
        options: [
            "Gold",
            "Blue",
            "Purple",
            "Red",
            "Green",
            "Black",
            "White",
            "Pink"
        ]
    },
    {
        title: "Choose your 2027 vibe!",
        subtitle: "What kind of year do you want?",
        type: "choice",
        key: "vibe",
        options: [
            "Main character energy",
            "Silent success",
            "Adventure mode",
            "Lucky year",
            "Unexpected plot twists",
            "Peaceful life"
        ]
    }
];


// 4. QUIZ STATE

let currentQuestion = 0;
let answers = {};

const questionArea = document.getElementById("questionArea");
const nextBtn = document.getElementById("nextBtn");
const backBtn = document.getElementById("backBtn");


// 5. HTML ESCAPING

function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[char]);
}


// 6. DISPLAY QUESTION

function showQuestion() {
    const q = questions[currentQuestion];

    document.getElementById("progressText").textContent =
        `QUESTION ${currentQuestion + 1} OF 10`;

    document.getElementById("progressFill").style.width =
        `${((currentQuestion + 1) / 10) * 100}%`;

    let html = `
        <h2 class="question-title">${q.title}</h2>
        <p class="question-subtitle">${q.subtitle}</p>
    `;

    if (q.type === "text" || q.type === "date") {
        const value = answers[q.key] || "";
        const required = q.key === "name" ? "required" : "";

        html += `
            <input
                id="answerInput"
                class="field-input"
                type="${q.type}"
                value="${escapeHTML(value)}"
                placeholder="${q.placeholder || ""}"
                ${required}
                ${q.key === "name" ? 'maxlength="40"' : ""}
                ${q.key === "nickname" ? 'maxlength="30"' : ""}
            >
        `;
    }

    if (q.type === "choice") {
        html += `<div class="option-list">`;

        q.options.forEach(option => {
            const selected = answers[q.key] === option
                ? "selected"
                : "";

            html += `
                <button
                    type="button"
                    class="option ${selected}"
                    data-value="${escapeHTML(option)}">
                    ${escapeHTML(option)}
                </button>
            `;
        });

        html += `</div>`;
    }

    questionArea.innerHTML = html;

    questionArea.querySelectorAll(".option").forEach(button => {
        button.addEventListener("click", () => {
            answers[q.key] = button.dataset.value;

            questionArea.querySelectorAll(".option").forEach(item => {
                item.classList.remove("selected");
            });

            button.classList.add("selected");
        });
    });

    backBtn.disabled = currentQuestion === 0;

    nextBtn.textContent =
        currentQuestion === 9
            ? "REVEAL MY 2027 ✨"
            : "NEXT →";
}


// 7. SAVE CURRENT ANSWER

function saveCurrentAnswer() {
    const q = questions[currentQuestion];

    if (q.type === "text" || q.type === "date") {
        const input = document.getElementById("answerInput");
        const value = input.value.trim();

        if (q.key === "name" && !value) {
            alert("Please enter your name.");
            input.focus();
            return false;
        }

        if (q.key === "birthday" && value) {
            const date = new Date(value + "T00:00:00");
            const today = new Date();

            today.setHours(0, 0, 0, 0);

            if (Number.isNaN(date.getTime()) || date > today) {
                alert("Please enter a valid past birthday.");
                return false;
            }
        }

        answers[q.key] = value;
    }

    if (q.type === "choice" && !answers[q.key]) {
        if (q.key === "relationship") {
            answers[q.key] = "Prefer not to say";
        } else {
            alert("Please select an option to continue.");
            return false;
        }
    }

    return true;
}


// 8. NEXT BUTTON

nextBtn.addEventListener("click", () => {
    if (!saveCurrentAnswer()) return;

    if (currentQuestion < 9) {
        currentQuestion++;
        showQuestion();
    } else {
        revealPredictions();
    }
});


// 9. BACK BUTTON

backBtn.addEventListener("click", () => {
    if (currentQuestion > 0) {
        currentQuestion--;
        showQuestion();
    }
});


// 10. PREDICTION BANK

const predictionBank = {
    studies: [
        "A new learning opportunity could open an exciting door.",
        "Your dedication may bring a memorable academic achievement.",
        "A subject you once found difficult might become your strength.",
        "2027 could be a year of discovering new skills."
    ],

    friendship: [
        "An unexpected friendship could become a beautiful memory.",
        "You might reconnect with someone from your past.",
        "A new group of people could bring exciting experiences.",
        "A small conversation might lead to a lasting friendship."
    ],

    career: [
        "A new opportunity could help you explore your ambitions.",
        "You may discover a hidden talent worth developing.",
        "A fresh challenge could help you grow professionally.",
        "Your next big idea might surprise you."
    ],

    adventure: [
        "A memorable journey might become one of your favourite stories.",
        "An unexpected invitation could bring some excitement.",
        "You might discover a new place worth remembering.",
        "A spontaneous plan could turn into a wonderful memory."
    ],

    happiness: [
        "Small moments could become your biggest reasons to smile.",
        "You may find happiness in unexpected places.",
        "A special achievement could brighten your year.",
        "You might learn to appreciate the little things more."
    ],

    surprises: [
        "An unexpected opportunity might change your plans.",
        "A surprising conversation could create a new possibility.",
        "Your year might bring a plot twist worth remembering.",
        "Something you did not plan could become a favourite memory."
    ]
};


function randomItem(array) {
    return array[Math.floor(Math.random() * array.length)];
}


// 11. PERSONALISED PREDICTION

function getPersonalisedPrediction() {
    const goal = answers.goal;

    if (goal === "Academic success") {
        return randomItem(predictionBank.studies);
    }

    if (
        goal === "Career growth" ||
        goal === "Financial goals"
    ) {
        return randomItem(predictionBank.career);
    }

    if (goal === "Travel the world") {
        return randomItem(predictionBank.adventure);
    }

    if (goal === "Make new friends") {
        return randomItem(predictionBank.friendship);
    }

    return randomItem(predictionBank.happiness);
}


// 12. SAVE DATA TO SUPABASE

async function savePredictionToSupabase(data) {

    const { error } = await db
        .from("predictions")
        .insert({
            name: data.name,
            nickname: data.nickname || null,

            // Optional personal answers are not stored.
            birthday: null,
            relationship: null,

            personality: data.personality || null,
            goal: data.goal || null,
            wish: data.wish || null,
            year_2026: data.year2026 || null,
            favourite_colour: data.colour || null,
            vibe: data.vibe || null,

            prediction: data.prediction,
            lucky_number: data.luckyNumber,
            lucky_colour: data.luckyColour
        });

    if (error) {
        console.error("Supabase save error:", error);
        throw error;
    }

    console.log("Prediction saved successfully!");
}


// 13. REVEAL PREDICTIONS

async function revealPredictions() {

    nextBtn.disabled = true;
    nextBtn.textContent = "PREPARING YOUR FUTURE...";

    questionArea.innerHTML = `
        <div style="text-align:center;padding:55px 5px;">
            <div style="font-size:55px;margin-bottom:20px;">✨</div>

            <h2 style="color:#eac477;">
                Reading Your 2027 Story...
            </h2>

            <p style="color:#999;margin-top:15px;">
                Your personalized surprise is being prepared.
            </p>
        </div>
    `;

    document.querySelector(".quiz-buttons").style.display = "none";

    await new Promise(resolve => setTimeout(resolve, 2500));

    const categories = [
        ["Studies & Career", predictionBank.studies],
        ["Friendship", predictionBank.friendship],
        ["Love & Connections", predictionBank.happiness],
        ["Adventure & Travel", predictionBank.adventure],
        ["Personal Growth", predictionBank.happiness],
        ["Unexpected Surprise", predictionBank.surprises]
    ];

    const predictions = categories.map(([title, bank], index) => ({
        title,
        text: index === 0
            ? getPersonalisedPrediction()
            : randomItem(bank)
    }));

    const favouriteColour = answers.colour;
    const luckyNumber = Math.floor(Math.random() * 99) + 1;

    document.getElementById("resultName").textContent =
        `Hello, ${answers.nickname || answers.name}!`;

    document.getElementById("luckyNumber").textContent =
        luckyNumber;

    document.getElementById("luckyColour").textContent =
        favouriteColour;

    document.getElementById("predictionCards").innerHTML =
        predictions.map(item => `
            <div class="prediction-card">
                <h3>✦ ${escapeHTML(item.title)}</h3>
                <p>${escapeHTML(item.text)}</p>
            </div>
        `).join("");

    window.currentResult = {
        name: answers.name,
        nickname: answers.nickname,
        birthday: answers.birthday,
        personality: answers.personality,
        relationship: answers.relationship,
        goal: answers.goal,
        wish: answers.wish,
        year2026: answers.year2026,
        colour: answers.colour,
        vibe: answers.vibe,
        prediction: predictions,
        luckyNumber,
        luckyColour: favouriteColour
    };

    // Show the result even if the database is temporarily unavailable.
    document.getElementById("quizSection").style.display = "none";
    document.getElementById("resultSection").style.display = "block";

    document.getElementById("resultSection").scrollIntoView({
        behavior: "smooth",
        block: "start"
    });

    launchConfetti();

    // Save visitor data
    try {
        await savePredictionToSupabase(window.currentResult);

        console.log("Your 2027 prediction was saved!");
    } catch (error) {
        console.error("Unable to save prediction:", error);

        alert(
            "Your predictions are ready, but we couldn't save them to the database. Please try again later."
        );
    }
}


// 14. CONFETTI ANIMATION

function launchConfetti() {

    const colours = [
        "#eac477",
        "#ffffff",
        "#a78bfa",
        "#60a5fa"
    ];

    for (let i = 0; i < 65; i++) {

        const piece = document.createElement("div");

        piece.style.position = "fixed";
        piece.style.left = Math.random() * 100 + "vw";
        piece.style.top = "-15px";
        piece.style.width = "7px";
        piece.style.height = "10px";
        piece.style.background = randomItem(colours);
        piece.style.zIndex = "1000";
        piece.style.pointerEvents = "none";
        piece.style.borderRadius = "2px";

        document.body.appendChild(piece);

        const duration = 2000 + Math.random() * 2000;

        const animation = piece.animate([
            {
                transform: "translateY(0) rotate(0deg)",
                opacity: 1
            },
            {
                transform: `translate(${Math.random() * 150 - 75}px, 105vh) rotate(${Math.random() * 900}deg)`,
                opacity: 0
            }
        ], {
            duration,
            easing: "ease-in"
        });

        animation.onfinish = () => piece.remove();
    }
}


// 15. SHARE PREDICTION

document.getElementById("shareBtn").addEventListener(
    "click",
    async () => {

        const result = window.currentResult;

        if (!result) return;

        const text = `✨ MY 2027 STORY ✨

Name: ${result.name}

My 2027 predictions:

${result.prediction.map(p =>
    `${p.title}: ${p.text}`
).join("\n\n")}

Lucky Number: ${result.luckyNumber}
Lucky Colour: ${result.luckyColour}

Discover your 2027 story too!`;

        if (navigator.share) {
            try {
                await navigator.share({
                    title: "My 2027 Prediction",
                    text
                });
            } catch (error) {
                if (error.name !== "AbortError") {
                    alert("Unable to share right now.");
                }
            }
        } else {
            try {
                await navigator.clipboard.writeText(text);
                alert("Your prediction has been copied!");
            } catch {
                alert("Sharing is unavailable in this browser.");
            }
        }
    }
);


// 16. START AGAIN

document.getElementById("restartBtn").addEventListener(
    "click",
    () => {

        currentQuestion = 0;
        answers = {};

        window.currentResult = null;

        document.getElementById("resultSection").style.display = "none";
        document.getElementById("quizSection").style.display = "block";

        document.querySelector(".quiz-buttons").style.display = "flex";

        nextBtn.disabled = false;

        showQuestion();

        document.getElementById("quizSection").scrollIntoView({
            behavior: "smooth"
        });
    }
);


// 17. INITIALIZE WEBSITE

showQuestion();

console.log("YOUR 2027 website is ready!");
