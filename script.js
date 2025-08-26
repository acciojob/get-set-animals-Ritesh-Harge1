// script.js

class Animal {
  constructor(species) {
    this._species = species;
  }

  // getter for species
  get species() {
    return this._species;
  }

  // logs: The <species> makes a sound
  makeSound() {
    console.log(`The ${this._species} makes a sound`);
  }
}

class Cat extends Animal {
  constructor(species) {
    super(species);
  }

  purr() {
    console.log("purr");
  }
}

class Dog extends Animal {
  constructor(species) {
    super(species);
  }

  bark() {
    console.log("woof");
  }
}

// Export for Node/CommonJS tests
if (typeof module !== "undefined" && module.exports) {
  module.exports = { Animal, Cat, Dog };
}

// Attach to window/global for browser-based tests (if present)
if (typeof window !== "undefined") {
  window.Animal = Animal;
  window.Cat = Cat;
  window.Dog = Dog;
}

