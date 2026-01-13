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