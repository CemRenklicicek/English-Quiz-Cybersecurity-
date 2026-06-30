const questions = [
{
question: "1. What is true about the Morris Worm?",
answers: ["Originally intended to destroy data",
"It contained a flaw that caused uncontrolled replication",
"It targeted financial institutions specifically"],
correct: 1
},
{
question: "2. How can attackers strategically use stolen personal information?",
answers: [
"Crafting targeted attacks that increase success rates",
"Deleting it almost immediately",
"Using it for heavy entertainment purposes"
],
correct: 0
},
{
question: "3. How has cybercrime grown so rapidly?",
answers: [
"Hackers gained legal protection and understanding",
"More financial and business activity moved online",
"Digital transactions were encouraged"
],
correct: 1
},
{
question: "4. What makes ransomware very effective against organizations?",
answers: [
"It permanently deletes important data almost right away",
"It disrupts operations by locking critical data",
"It makes a computer lag horribly"
],
correct: 1
},
{
question: "5. What is the role of the Internet Of Things?",
answers: [
"Linking everyday physical devices to the internet",
"Connecting computers with each other",
"Replacing all manual devices with robots"
],
correct: 0
},
{
question: "6. What does the term 'zombie' computers mean?",
answers: [
"A device that lags horribly",
"A device that stores stolen data",
"A compromised device remotely controlled by an attacker"
],
correct: 2
},
{
question: "7. What is often considered the most dangerous aspect of the dark web?",
answers: [
"It contains creepy imagery",
"It contains protected information",
"It contains large-scale criminal activity"
],
correct: 2
},
{
question: "8. What benefits does artificial intelligence provide in cybersecurity?",
answers: [
"It can analyze large volumes of data to detect patterns",
"It prevents all cyberattacks automatically",
"It replaces all existing software"
],
correct: 0
},
{
question: "9. Cybercriminals today typically operate alone rather than organized groups.",
answers: ["True", "False"],
correct: 1
},
{
question: "10. The OODA loop was developed in a research facility.",
answers: ["True", "False"],
correct: 1
},
{
question: "11. Most cyberattacks succeed primarily due to weaknesses in technology rather than human behavior.",
answers: ["True", "False"],
correct: 0
},
{
question: "12. The OODA loop was designed to make fast and informed decisions during an attack.",
answers: ["True", "False"],
correct: 0
},
{
question: "13. Artificial intelligence influences cyberattacks altogether.",
answers: ["True", "False"],
correct: 1
},
{
question: "14. What can fix security vulnerabilities? (Select TWO answers)",
answers: [
"Taking antivirus warnings neutrally",
"Clicking useful links before expiration",
"Using strong passwords",
"Regularly updating software"
],
correct: [2,3]
},
{
question: "15. How do companies like IBM contribute to cybersecurity? (Select TWO answers)",
answers: [
"Developing AI tools to analyze threats",
"Eliminating the need for human analysts",
"Providing systems that help detect attacks",
"Preventing all cyberattacks completely"
],
correct: [0,2]
}
];

let currentQuestion = 0;
let score = 0;

const startScreen = document.getElementById("start-screen");
const quizScreen = document.getElementById("quiz-screen");
const feedbackScreen = document.getElementById("feedback-screen");
const resultScreen = document.getElementById("result-screen");

const questionText = document.getElementById("question");
const answersDiv = document.getElementById("answers");
const scoreText = document.getElementById("score");

document.getElementById("play-btn").addEventListener("click", () => {
    startScreen.classList.add("hidden");
    quizScreen.classList.remove("hidden");
    loadQuestion();
});

function loadQuestion() {

    const q = questions[currentQuestion];

    questionText.textContent = q.question;
    answersDiv.innerHTML = "";

    if(Array.isArray(q.correct)){

        let selected = [];

        q.answers.forEach((answer,index)=>{

            const btn = document.createElement("button");
            btn.textContent = answer;
            btn.classList.add("answer-btn");

            btn.onclick = () => {

                if(selected.includes(index)){
                    selected = selected.filter(i=>i!==index);
                    btn.style.background = "";

                }
                else {
                    selected.push(index);
                    btn.style.background = "#00ffff";
                    btn.style.color = "black";
                }
            };

            answersDiv.appendChild(btn);
        });

const submit = document.createElement("button");
submit.textContent = "Submit";
submit.classList.add("submit-btn");

submit.onclick = () => {

    selected.sort();

    const correct = 
    JSON.stringify(selected) ===
    JSON.stringify(q.correct);

    handleAnswer(correct);
};

answersDiv.appendChild(submit);

    }
    else {

        q.answers.forEach((answer,index)=>{

            const btn = document.createElement("button");

            btn.textContent = answer;
            btn.classList.add("answer-btn");

            btn.onclick = () => {
                handleAnswer(index === q.correct);
            };

            answersDiv.appendChild(btn);
        });
    }
}


const correctMessages = [
    "ACCESS GRANTED",
    "THREAT IDENTIFIED",
    "SECURITY CHECK PASSED",
    "ANTI-VIRUS INSTALLED",
    "NETWORK SECURED",
];

const wrongMessages = [
    "ACCESS DENIED",
    "SECURITY BREACH DETECTED",
    "THREAT MISSED",
    "SYSTEM COMPROMISED",
    "INTRUSION SUCCESSFUL",
]

const replayBtn = document.getElementById("replay-btn");
const homeBtn = document.getElementById("home-btn");

replayBtn.addEventListener("click", () => {

    score = 0;
    currentQuestion = 0;

    resultScreen.classList.add("hidden");
    quizScreen.classList.remove("hidden");

    loadQuestion();
});

homeBtn.addEventListener("click", () => {

    score = 0;
    currentQuestion = 0;

    resultScreen.classList.add("hidden");
    startScreen.classList.remove("hidden");
});


function handleAnswer(correct){

    quizScreen.classList.add("hidden");
    feedbackScreen.classList.remove("hidden");

    if(correct){

        score++;

        document.getElementById("feedback-text").textContent =
        correctMessages[
            Math.floor(Math.random() * correctMessages.length)
        ];
    } else {

        document.getElementById("feedback-text").textContent =
        wrongMessages[
            Math.floor(Math.random() * wrongMessages.length)
        ];
    }

    scoreText.textContent = 
    `Threats Neutralized: ${score}/15`;
}

document.getElementById("next-btn").addEventListener("click",()=>{

    currentQuestion++;

    feedbackScreen.classList.add("hidden");

    if(currentQuestion < questions.length){

        quizScreen.classList.remove("hidden");
        loadQuestion();
    }
    else {
        resultScreen.classList.remove("hidden");

     let rank = "";
     let description = "";

   if(score <= 4){

    rank = "COMPROMISED";
    description =
    "You have the basics to learn before facing real cyber threats. Spend more time recognizing common attacks and safe online practices.";

}
else if(score <= 8){

    rank = "VULNERABLE";
    description =
    "You understand some cybersecurity concepts but still miss important warning signs. With a little more practice you'll become much harder to fool.";

}
else if(score <= 11){

    rank = "SECURITY ANALYST";
    description =
    "You have a solid understanding of modern cybersecurity and can recognize many common threats. Continue sharpening your knowledge to improve your defensive skills.";

}
else if(score <= 14){

    rank = "CYBER DEFENDER";
    description =
    "You demonstrate strong cybersecurity awareness and make good security decisions. You're well prepared to identify threats and protect systems from common attacks.";

}
else{

    rank = "LEGIT THREAT HUNTER";
    description =
    "Outstanding work. Your answers show excellent cybersecurity knowledge and an ability to recognize both technical and human security risks.";

}

document.getElementById("final-score").innerHTML = `
<h3>Score: ${score}/15</h3>

<h2>${rank}</h2>

<p>${description}</p>
`;
    }




});