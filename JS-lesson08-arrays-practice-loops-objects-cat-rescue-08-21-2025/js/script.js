const statusButton = document.querySelector("button");
const pets = document.querySelector(".all-pets");

const createPet = function (name, species) {
    const pet = {
        name: "name",
        species: "species",
        isTired: Number(5),
        sleep: function () {
            console.log(`${name} needs a nap. Zzz...`);
            isTired = Number(1);
        },
        play: function () {
            if (isTired === Number(10)) {
                console.log(`Too tired to play.`);
                this.sleep();
            } else {
                console.log(`Yay! ${name} loves to play!`);
                isTired = Number(isTired + 1);
            };
        }
    }

    return pet;
};

var sora = createPet("Sora", "ferret");
var clover = createPet("Clover", "rabbit");
var baxter = createPet("Baxter", "hamster");
var cleo = createPet("Cleo", "rat");
var francine = createPet("Francine", "turtle");

//console.log(sora, clover, baxter, cleo, francine);

sora.sleep();
baxter.play();