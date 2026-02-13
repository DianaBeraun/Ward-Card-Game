// What we need for War card game
/**
 * - My plan
 * I'll build this using 4 main classes:
 *  1. Card 
 *  2. Deck
 *  3. Player
 *  4. Game 
 */
/** 
 * - Step by step Flow
 *      1. Create a card class 
 *          'suit
 *          'value
 *          ' Rank
 *      2.Create a Deck class
 *          'cards "Array of card objects" 
 *          'builddeck? creates 52 card deck'
 *          'Shuffle 
 *      3. Player class
 *           Create 2 Players
 *              'Maybe give them a name?'
 *      4. Game class
 *           Deal 26 Cards to each player
 *           After play all rounds
 *              'Project final scores'
 *              'Pick the winner
 *      5. End Game
 *              Final Score
 *                  'decide who wins the game
 */

//---- Card Suits---
let cardSuits = ["Spades 🗡️", "Hearts ❤️", "Diamonds 💎", "Clubs 🍀"]

// Card Class ----//

class Card {
    constructor(suit, value, ranks) {
        this.suit = suit;
        this.value = value;
        this.ranks = ranks;
        // I'll add face property for test
        this.face = ranks;
        // Keep name for gameplay logging
        this.name = `${ranks} of ${suit}`;
    }

    describe() {
        return `${this.face} of ${this.suit}`;
    }
}

//---Deck Class---//

class Deck {
    constructor() {
        this.deck = [] ;
        this.ranks = [
            "2",
            "3",
            "4",
            "5",
            "6",
            "7",
            "8",
            "9",
            "10",
            "Jack",
            "Queen",
            "King",
            "Ace"
        ];
       this.suits = cardSuits
    //  let cardSuits = ["Spades 🗡️", "Hearts ❤️", "Diamonds 💎", "Clubs 🍀"]

    }
    createDeck() {
        for (let i = 0; i < this.suits.length; i++) {
            for (let j = 0; j < this.ranks.length; j++) {
                let card = new Card(this.suits[i], j + 2, this.ranks[j]);
                this.deck.push(card)
            }
        }
    }

    // *Now Lest crate a way to shuffle the cards
    shuffleDeck() {
        for (let i = this.deck.length - 1; i > 0; i--) {
            let j = Math.floor(Math.random() * (i + 1));
        
         // Now to Swap cards
            [this.deck[i], this.deck[j]] = [this.deck[j], this.deck[i]];
        }
    }
}

// This was used to test my class Deck-------
const deck = new Deck
deck.createDeck()
deck.shuffleDeck()

console.log(deck.deck)


//---- Player Class----//

class Player {
    constructor(name) {
        this.name = name;
        this.score = 0;
        this.hand = [];
    }

    addPoint() {
        this.score++;
    }

    playCard() {
        return this.hand.shift();
    }
}

//---- Game class or Game Setup ----//

class Game {
    constructor() {
        this.deck = new Deck();
        // Player names written directly here
        this.player1 = new Player("Alice");
        this.player2 = new Player("Bob"); 
    }
    // Now I'm going to pass out (deal cards) to my players/
    dealCards() {
        while (this.deck.deck.length > 0) {
            this.player1.hand.push(this.deck.deck.shift());
            this.player2.hand.push(this.deck.deck.shift());
        }

        console.log(this.player1.hand)
        console.log(this.player2.hand)
    }    

    // Now let's start the game!
    startGame() {
        this.deck.createDeck();
        this.deck.shuffleDeck();
        this.dealCards();

        for (let i = 0; i < this.player1.hand.length; i++) {
            if(this.player1.hand[i].value > this.player2.hand[i].value) {
                this.player1.score ++

                 console.log(`
                    P1 Card: ${this.player1.hand[i].name}
                    P2 Card: ${this.player2.hand[i].name}
                    Alice Wins a point!
                    Current Score: p1: ${this.player1.score}, p2: ${this.player2.score}
                    `)
            //--- This was another option that I was trying to make it work-----        
                //let card1 = this.player1.hand[i];
                //console.log(`${this.player1.name} plays ${card1.name}`)
                //let card2 = this.player2.hand[i];
                // console.log(`${this.player2.name} plays ${card2.name}`);
            } 
            else if (this.player2.hand[i].value > this.player1.hand[i].value) {
                this.player2.score ++

                console.log(`
                    P1 Card: ${this.player1.hand[i].name}
                    P2 Card: ${this.player2.hand[i].name}
                    Bob Wins a point!
                    Current Score: p1: ${this.player1.score}, p2: ${this.player2.score}
                    `)
            }
            else {
                console.log(`
                    P1 Card: ${this.player1.hand[i].name}
                    P2 Card: ${this.player2.hand[i].name}
                    Tie: It's a tie! 
                    Current Score: p1: ${this.player1.score}, p2: ${this.player2.score}
                    `)
            }
        }
//---- Final Scores ----//
         // After all rounds, this will show final scores//
    console.log(`Final Scores:`);
    console.log(`${this.player1.name}: ${this.player1.score}`);
    console.log(`${this.player2.name}: ${this.player2.score}`);

    // This will decide who wins the game//
    if (this.player1.score > this.player2.score) {
        console.log(`${this.player1.name} wins the game! 🏆`);
    } else if (this.player2.score > this.player1.score) {
        console.log(`${this.player2.name} wins the game! 🏆`);
    } else {
        console.log("The game ends in a tie! 🤝");
    }
   } 
} 


// ---- Start game or Rund the game automatically -----//
const game = new Game ("Alice", "Bob")
game.startGame();



//----EXTRA CREDIT! MOCHA/CHAI----//
    //Export classess for testing
        if (typeof module !== "undefined") {
    module.exports = { Card, Deck, Player, Game };
}