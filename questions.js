const gameData = {
    rounds: [
        {
            id: 1,
            name: "Yeah Science, Rich!",
            description: "Solve 3 short tech riddles",
            symbol: "W",
            characterName: "Walter",
            questionsCount: 3,
            pointsPerQuestion: 5,
            timeLimit: 5,
            questions: [
                {
                    id: 1,
                    type: "multiple",
                    question: "I’m old but wise, I count with ease. From bits and bytes to math degrees. What am I?",
                    options: ["Calculator", "Computer", "Slide Rule", "Logarithm Table"],
                    correct: 1
                },
                {
                    id: 2,
                    type: "multiple", 
                    question: "I’m not in the sky but store from above, keeping your files safe is what I love. What am I?",
                    options: ["Cloud Storage", "Hard Drive", "USB Stick", "Data Center"],
                    correct: 0
                },
                {
                    id: 3,
                    type: "multiple",
                    question: "I’m a window to worlds, both big and small. Move your mouse, and you’ll see it all. What am I?",
                    options: ["Virtual Reality Headset", "Web Browser", "Operating System", "Monitor"],
                    correct: 3
                }
            ]
        },
        {
            id: 2,
            name: "Better Call Saul",
            description: "Convert hexadecimal / octal values into decimal to crack passwords",
            symbol: "S",
            characterName: "Saul",
            questionsCount: 2,
            pointsPerQuestion: 10,
            timeLimit: 5,
            questions: [
                {
                    id: 1,
                    type: "input",
                    question: "Convert binary 1010100 to decimal:",
                    correct: "84"
                },
                {
                    id: 2,
                    type: "input",
                    question: "Convert the hexadecimal value AA to decimal:",
                    correct: "170"
                }
            ]
        },
        {
            id: 3,
            name: "I Am the Danger",
            description: "Symbol-based math puzzle equations",
            symbol: "H",
            characterName: "Hank",
            questionsCount: 3,
            pointsPerQuestion: 15,
            timeLimit: 10,
            questions: [
                {
                    id: 1,
                    type: "input",
                    question: "♠ + ♠ + ♠ = 21, \n♥ + ♥ + ♠ = 13, \n♥ + ♦ + ♦ = 13,  \n\nWhat is ♠ - ♥ + ♦ = ?",
                    explanation: "& = 8, @ = 4, # = 10\nSo: @@ * & + # = 4 * 2 * 8 + 10 = 64 + 10 = 74",
                    correct: "9"
                },
                {
                    id: 3,
                    type: "input",
                    question: "★ + ★ + ★ = 6,  \n☆ + ☆ + ★ = 16,  \n☆ + ♣ + ♣ = 17,  \n\nWhat is ★★ + ☆☆ - ♣ = ?",
                    explanation: "☆ = 7, ★ = 5, ◆ = 8.5\nSo: ☆ + ★ + ◆ = 7 + 5 + 8.5 = 20.5",
                    correct: "94"
                },
             {
                    id: 3,
                    type: "input",
                    question: "% + % + % = 15, \n$ + $ + % = 13, \n$ + & + & = 22,  \n\nWhat is %% + $ - & = ?",
                    explanation: "☆ = 7, ★ = 5, ◆ = 8.5\nSo: ☆ + ★ + ◆ = 7 + 5 + 8.5 = 20.5",
                    correct: "50"
                }
            ]
        },
        {
            id: 4,
            name: "Say My Name",
            description: "Given a small code snippet & input, predict the output",
            symbol: "J",
            characterName: "Jesse",
            questionsCount: 2,
            pointsPerQuestion: 20,
            timeLimit: 15,
            questions: [
                {
                    id: 1,
                    type: "code",
                    question: "What will be the output of this Python code?",
                    code: `for i in range(3):
    print(i)
`,
                    options: ["0 1 2", "1 2 3", "0 1 2 3", "1 2" ],
                    correct: 0
                },
                {
                    id: 1,
                    type: "code",
                    question: "What will be the output of this Python code?",
                    code: `x = [1, 2, 3]
x.append(4)
print(x)
`,
                    options: ["[1, 2, 3]", "[1, 2, 3, 4]", "[4, 1, 2, 3]", "Error"],
                    correct: 1
                }
            ]
        },
        {
            id: 5,
            name: "Heisenberg",
            description: "Direct tech GK questions (CEOs, latest innovations, big tech)",
            symbol: "He",
            characterName: "Heisenberg",
            questionsCount: 5,
            pointsPerQuestion: 5,
            timeLimit: 10,
            questions: [
                {
                    id: 1,
                    type: "multiple",
                    question: "What does 'PDF' stand for?",
                    options: ["Public Data File", "Portable Document Format", "Private Document File", "Program Data Format"],
                    correct: 1
                },
                {
                    id: 2,
                    type: "multiple",
                    question: "Which company inherited Instagram?",
                    options: ["Facebook", "Twitter", "Telegram", "Snapchat"],
                    correct: 0
                },
                {
                    id: 3,
                    type: "multiple",
                    question: "What does 'VPN' stand for?",
                    options: ["Virtual Private Network", "Very Private Network", "Virtual Public Network", "Verified Private Network"],
                    correct: 0
                },
                {
                    id: 4,
                    type: "multiple",
                    question: "Who is the CEO of OpenAI (as of 2025)?",
                    options: ["Elon Musk", "Sundar Pichai", "Sam Altman", "Satya Nadella"],
                    correct: 2
                },
                {
                    id: 5,
                    type: "multiple",
                    question: "Which company developed Siri, the voice assistant?",
                    options: ["Google", "Amazon", "Apple", "Microsoft"],
                    correct: 2
                }
            ]
        }
    ],
    
    // Breaking Bad quotes for different scenarios
    quotes: {
        correct: [
            "Yeah Science, Rich!",
            "We're gonna make so much money!",
            "That's what I'm talking about!"
        ],
        incorrect: [
            "I am the danger!",
            "You're goddamn right it's wrong!",
            "We need to cook better!"
        ],
        roundComplete: [
            "Say my name.",
            "I am the one who knocks!",
            "Better Call Saul for the next round!"
        ]
    },
    
    // Completion messages based on score
    getCompletionMessage: (score, maxScore) => {
        const percentage = (score / maxScore) * 100;
        
        if (percentage >= 90) {
            return "You are the danger! Perfect chemistry knowledge!";
        } else if (percentage >= 80) {
            return "Yeah Science! You know your stuff, Mr. White would be proud!";
        } else if (percentage >= 70) {
            return "Not bad, but we need to cook better next time!";
        } else if (percentage >= 60) {
            return "Better Call Saul... you need some help!";
        } else {
            return "I am the one who... needs more practice!";
        }
    }
};