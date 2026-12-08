const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const test = require("node:test");
const vm = require("node:vm");

function createElement(id = "") {
    return {
        id, textContent: "", style: {}, listeners: {},
        addEventListener(event, callback) { this.listeners[event] = callback; },
        getAttribute(name) { return name === "id" ? this.id : null; },
        click() { this.listeners.click(); },
    };
}

function loadGame(computerChoice) {
    const choices = ["rock", "paper", "scissors"].map(createElement);
    const elements = { "#msg": createElement(), "#user-score": createElement(), "#comp-score": createElement() };
    const document = { querySelectorAll: () => choices, querySelector: (selector) => elements[selector] };
    const script = fs.readFileSync(path.join(__dirname, "..", "Rock.js"), "utf8");
    vm.runInNewContext(script, { document, Math: { floor: Math.floor, random: () => computerChoice / 3 } });
    return { choices, elements };
}

test("paper beats rock", () => {
    const { choices, elements } = loadGame(0);
    choices[1].click();
    assert.equal(elements["#user-score"].textContent, 1);
    assert.equal(elements["#comp-score"].textContent, "");
    assert.match(elements["#msg"].textContent, /paper beats rock/);
});

test("scissors loses to rock", () => {
    const { choices, elements } = loadGame(0);
    choices[2].click();
    assert.equal(elements["#user-score"].textContent, "");
    assert.equal(elements["#comp-score"].textContent, 1);
    assert.match(elements["#msg"].textContent, /rock beats your scissors/);
});

test("matching moves do not change either score", () => {
    const { choices, elements } = loadGame(0);
    choices[0].click();
    assert.equal(elements["#user-score"].textContent, "");
    assert.equal(elements["#comp-score"].textContent, "");
    assert.match(elements["#msg"].textContent, /draw/i);
});
