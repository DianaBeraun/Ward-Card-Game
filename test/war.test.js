const { expect } = require("chai");
const { Card, Deck, Player, Game } = require("../war.js");

describe("WAR Game Unit Tests", function() {

    describe("Deck", function() {
        it("should create 52 cards", function() {
            const deck = new Deck();
            deck.createDeck(); // this has to match my war.js
            expect(deck.deck.length).to.equal(52);
        });
    });

    describe("Player", function() {
        it("should start with score 0", function() {
            const player = new Player("TestPlayer");
            expect(player.score).to.equal(0);
        });

        it("should add a point correctly", function() {
            const player = new Player("TestPlayer");
            player.addPoint();
            expect(player.score).to.equal(1);
        });
    });

    describe("Card", function() {
        it("should correctly store suit, value and face", function() {
            const card = new Card("Hearts ❤️", 14, "A");
            expect(card.suit).to.equal("Hearts ❤️");
            expect(card.value).to.equal(14);
            expect(card.face).to.equal("A");
        });

        it("should correctly describe card", function() {
            const card = new Card("Spades 🗡️", 13, "K");
            expect(card.describe()).to.equal("K of Spades 🗡️");
        });
    });
});
