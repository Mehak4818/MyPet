const pet = {
  name: "Mochi",
  species: "cat",
  hunger: 50,
  happiness: 70,
  energy: 80,

  eat() {
    this.hunger = Math.max(0, this.hunger - 20);
  },

  play() {
    this.happiness = Math.min(100, this.happiness + 15);
    this.energy = Math.max(0, this.energy - 10);
  },

  sleep() {
    this.energy = Math.min(100, this.energy + 20);
  },
};
pet.eat();
console.log(pet);

pet.play();
console.log(pet);

pet.sleep();
console.log(pet);
