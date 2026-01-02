import readline from "node:readline"

class NumberGuessingGame {
    constructor() {
        this.highScores = { easy: Infinity, medium: Infinity, hard: Infinity };
        this.difficultyLevels = {
            '1': { name: 'Easy', chances: 10, key: 'easy' },
            '2': { name: 'Medium', chances: 5, key: 'medium' },
            '3': { name: 'Hard', chances: 3, key: 'hard' }
        };
        this.rl = readline.createInterface({
            input: process.stdin,
            output: process.stdout
        });
    }

    displayWelcome() {
        console.log('\n' + '='.repeat(60));
        console.log('🎮  WELCOME TO THE NUMBER GUESSING GAME!  🎮');
        console.log('='.repeat(60));
        console.log('\nRULES:');
        console.log('• I\'m thinking of a number between 1 and 100');
        console.log('• Choose your difficulty level for different chances');
        console.log('• Guess the correct number before you run out of chances');
        console.log('• I\'ll tell you if your guess is too high or too low');
        console.log('• Type "hint" during the game for a clue');
        console.log('='.repeat(60) + '\n');
    }

    displayHighScores() {
        console.log('\n📊 HIGH SCORES (Fewest Attempts):');
        console.log('─'.repeat(40));
        for (const [level, score] of Object.entries(this.highScores)) {
            const scoreText = score === Infinity ? 'Not set' : `${score} attempts`;
            console.log(`${level.charAt(0).toUpperCase() + level.slice(1)}: ${scoreText}`);
        }
        console.log('─'.repeat(40) + '\n');
    }

    question(prompt) {
        return new Promise((resolve) => {
            this.rl.question(prompt, resolve);
        });
    }

    async selectDifficulty() {
        console.log('Please select the difficulty level:');
        console.log('1. Easy (10 chances)');
        console.log('2. Medium (5 chances)');
        console.log('3. Hard (3 chances)');

        while (true) {
            const choice = (await this.question('\nEnter your choice (1-3): ')).trim();
            if (this.difficultyLevels[choice]) {
                const level = this.difficultyLevels[choice];
                console.log(`\nGreat! You have selected the ${level.name} difficulty level.`);
                console.log('Let\'s start the game!\n');
                return level;
            } else {
                console.log('Invalid choice! Please enter 1, 2, or 3.');
            }
        }
    }

    getHint(target, guess) {
        const diff = Math.abs(target - guess);

        if (diff <= 5) {
            return '🔥 You\'re very close!';
        } else if (diff <= 15) {
            return '🌡️  Getting warmer!';
        } else if (diff <= 30) {
            return '❄️  You\'re cold!';
        } else {
            return '🧊 You\'re freezing!';
        }
    }

    async playRound() {
        const level = await this.selectDifficulty();
        const targetNumber = Math.floor(Math.random() * 100) + 1;
        const chances = level.chances;
        let attempts = 0;
        const startTime = Date.now();
        const guessedNumbers = [];
        let hintsUsed = 0;

        while (attempts < chances) {
            const input = (await this.question(
                `Enter your guess (Attempt ${attempts + 1}/${chances}): `
            )).trim().toLowerCase();

            // Check for hint request
            if (input === 'hint') {
                hintsUsed++;
                console.log(`💡 Hint: ${this.getHint(targetNumber, guessedNumbers[guessedNumbers.length - 1] || 50)}`);
                if (guessedNumbers.length > 0) {
                    const lastGuess = guessedNumbers[guessedNumbers.length - 1];
                    if (lastGuess < targetNumber) {
                        console.log(`   The number is greater than ${lastGuess}`);
                    } else {
                        console.log(`   The number is less than ${lastGuess}`);
                    }
                }
                continue;
            }

            const guess = parseInt(input);

            if (Number.isNaN(guess)) {
                console.log('⚠️  Please enter a valid number or type "hint" for a clue!');
                continue;
            }

            if (guess < 1 || guess > 100) {
                console.log('⚠️  Please enter a number between 1 and 100!');
                continue;
            }

            if (guessedNumbers.includes(guess)) {
                console.log(`⚠️  You already guessed ${guess}! Try a different number.`);
                continue;
            }

            guessedNumbers.push(guess);
            attempts++;

            if (guess === targetNumber) {
                const endTime = Date.now();
                const timeTaken = ((endTime - startTime) / 1000).toFixed(2);

                console.log('\n' + '🎉'.repeat(30));
                console.log(`🎊 CONGRATULATIONS! You guessed the correct number in ${attempts} attempts!`);
                console.log(`⏱️  Time taken: ${timeTaken} seconds`);

                if (hintsUsed > 0) {
                    console.log(`💡 Hints used: ${hintsUsed}`);
                }

                // Update high score
                if (attempts < this.highScores[level.key]) {
                    this.highScores[level.key] = attempts;
                    console.log(`\n🏆 NEW HIGH SCORE for ${level.name} difficulty!`);
                }

                console.log('🎉'.repeat(30) + '\n');
                return true;
            } else if (guess < targetNumber) {
                console.log(`❌ Incorrect! The number is greater than ${guess}.`);
            } else {
                console.log(`❌ Incorrect! The number is less than ${guess}.`);
            }

            // Show remaining chances
            const remaining = chances - attempts;
            if (remaining > 0) {
                console.log(`   Chances remaining: ${remaining}\n`);
            }
        }

        // Game over - ran out of chances
        console.log('\n' + '💔'.repeat(30));
        console.log(`😢 Game Over! You ran out of chances.`);
        console.log(`The correct number was: ${targetNumber}`);
        console.log('💔'.repeat(30) + '\n');
        return false;
    }

    async playAgain() {
        const answer = (await this.question('Do you want to play again? (yes/no): ')).trim().toLowerCase();
        return answer === 'yes' || answer === 'y';
    }

    async start() {
        this.displayWelcome();

        let keepPlaying = true;
        while (keepPlaying) {
            await this.playRound();
            this.displayHighScores();
            keepPlaying = await this.playAgain();
        }

        console.log('\n👋 Thanks for playing! Goodbye!\n');
        this.rl.close();
    }
}

// Start the game
const game = new NumberGuessingGame();
game.start();