// Animal base class
class Animal {
  private _species: string;

  constructor(species: string) {
    this._species = species;
  }

  // Getter for species
  get species(): string {
    return this._species;
  }

  // Method to log sound
  makeSound(): void {
    console.log(`The ${this._species} makes a sound`);
  }
}

// Cat subclass
class Cat extends Animal {
  constructor(species: string) {
    super(species);
  }

  purr(): void {
    console.log("purr");
  }
}

// Dog subclass
class Dog extends Animal {
  constructor(species: string) {
    super(species);
  }

  bark(): void {
    console.log("woof");
  }
}

