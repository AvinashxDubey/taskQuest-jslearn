export function createPlayer(name) {
    let energy = 0;
    let coins  = 0;

    return {
        name,

        getStatus() {
            return { name, energy, coins };
        },

        earnCoins(amount = 1) {
            coins += amount;
            return coins;
        },

        spendEnergy(amount) {
            if (amount > energy) {
                throw new Error("Not enough energy");
            }
            energy -= amount;
            return energy;
        },

        rest(amount = 2) {
            energy += amount;
            return energy;
        }
    }
}

// let playa = createPlayer("Hero");
// console.log(playa.getStatus());
// console.log("Earning da bread:", playa.earnCoins(10));
// console.log("chilling:", playa.rest(5));
// console.log("Spending that bag:", playa.spendEnergy(3));
// console.log(playa.getStatus());