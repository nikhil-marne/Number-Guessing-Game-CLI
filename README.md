# 🎮 Number Guessing Game CLI

A fun and interactive command-line number guessing game built with Node.js. Challenge yourself across three difficulty levels and try to beat your high scores!

This project is part of the [roadmap.sh Number Guessing Game](https://roadmap.sh/projects/number-guessing-game) project.

## ✨ Features

- **Three Difficulty Levels**
  - Easy: 10 chances to guess
  - Medium: 5 chances to guess
  - Hard: 3 chances to guess

- **Smart Hint System**
  - Temperature-based feedback (🔥 Very close, 🌡️ Warm, ❄️ Cold, 🧊 Freezing)
  - Directional hints (higher/lower than your last guess)
  - Type "hint" anytime during gameplay

- **High Score Tracking**
  - Separate high scores for each difficulty level
  - Tracks your best performance (fewest attempts)

- **Game Statistics**
  - Attempt counter
  - Time tracking
  - Hints used counter

- **Smart Input Validation**
  - Prevents invalid inputs
  - Detects duplicate guesses
  - Ensures numbers are within range (1-100)

## 🚀 Getting Started

### Prerequisites

- Node.js (version 12 or higher)

### Installation

1. Clone the repository:
```bash
git clone https://github.com/nikhil-marne/Number-Guessing-Game-CLI.git
```

2. Navigate to the project directory:
```bash
cd Number-Guessing-Game-CLI
```

### Running the Game

```bash
node game.js
```

## 🎯 How to Play

1. Run the game using the command above
2. Select your difficulty level (1, 2, or 3)
3. Start guessing numbers between 1 and 100
4. The game will tell you if your guess is too high or too low
5. Type "hint" at any time to get helpful clues
6. Try to guess the number before running out of chances!
7. Beat your high scores by guessing in fewer attempts

## 📸 Game Preview

```
============================================================
🎮  WELCOME TO THE NUMBER GUESSING GAME!  🎮
============================================================

RULES:
• I'm thinking of a number between 1 and 100
• Choose your difficulty level for different chances
• Guess the correct number before you run out of chances
• I'll tell you if your guess is too high or too low
• Type "hint" during the game for a clue
============================================================

Please select the difficulty level:
1. Easy (10 chances)
2. Medium (5 chances)
3. Hard (3 chances)

Enter your choice (1-3): 2

Great! You have selected the Medium difficulty level.
Let's start the game!

Enter your guess (Attempt 1/5): 50
❌ Incorrect! The number is greater than 50.
   Chances remaining: 4

Enter your guess (Attempt 2/5): hint
💡 Hint: 🌡️  Getting warmer!
   The number is greater than 50

Enter your guess (Attempt 3/5): 75
🎉🎉🎉🎉🎉🎉🎉🎉🎉🎉🎉🎉🎉🎉🎉🎉🎉🎉🎉🎉🎉🎉🎉🎉🎉🎉🎉🎉🎉🎉
🎊 CONGRATULATIONS! You guessed the correct number in 3 attempts!
⏱️  Time taken: 12.45 seconds
💡 Hints used: 1
🎉🎉🎉🎉🎉🎉🎉🎉🎉🎉🎉🎉🎉🎉🎉🎉🎉🎉🎉🎉🎉🎉🎉🎉🎉🎉🎉🎉🎉🎉
```

## 🛠️ Technologies Used

- **Node.js** - Runtime environment
- **readline** - Built-in Node.js module for handling command-line input/output

## 📁 Project Structure

```
Number-Guessing-Game-CLI/
│
├── game.js          # Main game file with all game logic
└── README.md        # Project documentation
```

## 🎓 Learning Outcomes

This project helped me practice:
- Object-oriented programming in JavaScript
- Async/await and Promise handling
- User input validation
- Game state management
- Command-line interface development

## 🤝 Contributing

Contributions, issues, and feature requests are welcome! Feel free to check the [issues page](https://github.com/nikhil-marne/Number-Guessing-Game-CLI/issues).

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

## 🔗 Links

- [Project Inspiration - roadmap.sh](https://roadmap.sh/projects/number-guessing-game)
- [GitHub Repository](https://github.com/nikhil-marne/Number-Guessing-Game-CLI)

## 👤 Author

**Nikhil Marne**

- GitHub: [@nikhil-marne](https://github.com/nikhil-marne)

---

⭐ If you enjoyed this game, please consider giving it a star on GitHub!