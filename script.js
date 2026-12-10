
const regenter = [
    { years: "1523–1560", name: "Gustav Vasa" },
    { years: "1560–1568", name: "Erik XIV" },
    { years: "1568–1592", name: "Johan III" },
    { years: "1592–1599", name: "Sigismund" },
    { years: "1604–1611", name: "Karl IX" },
    { years: "1611–1632", name: "Gustav II Adolf" },
    { years: "1632–1654", name: "Kristina" },
    { years: "1654–1660", name: "Karl X Gustav" },
    { years: "1660–1697", name: "Karl XI" },
    { years: "1697–1718", name: "Karl XII" },
    { years: "1719–1720", name: "Ulrika Eleonora" },
    { years: "1720–1751", name: "Fredrik I" },
    { years: "1751–1771", name: "Adolf Fredrik" },
    { years: "1771–1792", name: "Gustav III" },
    { years: "1792–1809", name: "Gustav IV Adolf" },
    { years: "1809–1818", name: "Karl XIII" },
    { years: "1818–1844", name: "Karl XIV Johan" },
    { years: "1844–1859", name: "Oskar I" },
    { years: "1859–1872", name: "Karl XV" },
    { years: "1872–1907", name: "Oskar II" },
    { years: "1907–1950", name: "Gustaf V" },
    { years: "1950–1973", name: "Gustaf VI Adolf" },
    { years: "1973–nu", name: "Carl XVI Gustaf" }
];

function renderQuiz() {
    const quiz = document.getElementById("quiz");

    quiz.innerHTML = "";

    document.getElementById("total").textContent =
        regenter.length;

    regenter.forEach((regent, index) => {
        quiz.innerHTML += `
            <div class="question">
                <span class="years">${regent.years}</span>

                <input
                    type="text"
                    id="answer-${index}"
                    placeholder="Regentens namn"
                    autocomplete="off"
                >
            </div>
        `;
    });
}

function correctAnswers() {
    let score = 0;

    regenter.forEach((regent, index) => {
        const input = document.getElementById(
            `answer-${index}`
        );

        const answer = input.value.toLowerCase();
        const correct = regent.name.toLowerCase();

        input.classList.remove("correct", "wrong");

        if (answer === correct) {
            score++;
            input.classList.add("correct");
        } else {
            input.classList.add("wrong");
        }
    });

    document.getElementById("score").textContent = score;

    const percentage = Math.round(
        (score / regenter.length) * 100
    );

    document.getElementById("result").textContent =
        `Du fick ${score} av ${regenter.length} rätt (${percentage} %)!`;

    // Visa facit på de felaktiga svaren
    regenter.forEach((regent, index) => {
        const input = document.getElementById(
            `answer-${index}`
        );

        if (!input.classList.contains("correct")) {
            input.placeholder = `Rätt svar: ${regent.name}`;
        }
    });
}

function resetQuiz() {
    document.getElementById("score").textContent = "0";
    document.getElementById("result").textContent = "";

    renderQuiz();
}

renderQuiz();
