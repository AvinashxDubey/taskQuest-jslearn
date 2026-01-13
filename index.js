import { createPlayer } from "./player.js";
import { getQuestsSafe } from "./quests.js";
import { summarizeQuests, listQuestTitles, filterAffordableQuests } from "./stats.js";

async function main() {
    const player = createPlayer("Biggie");
    player.rest(5);

    console.log("Tell em whos the playa: ");
    console.log(player.getStatus());

    console.log("\nQuests to do: ");
    const quests = await getQuestsSafe();
    console.log(quests);

    console.log('\nAll the quest title: ');
    console.log(listQuestTitles());

    const { energy } = player.getStatus();
    const affordableQuests = filterAffordableQuests(energy);
    console.log('\nHere are some affordable quests for yo broke ahh: ');
    console.log(affordableQuests);

    console.log('\n Summary of all quests: ');
    console.log(JSON.stringify(summarizeQuests(), null, 2));

    console.log("\nLet's do this shit? We start with the first, aight? ");
    if (affordableQuests.length > 0) {
        const firstQuest = affordableQuests[0];

        try {
            makeAMoveMyGuy(player, firstQuest);
            console.log(`Completed quest: ${firstQuest.title}`);
        } catch (err) {
            console.error('Failed: ', err.message);
        }
    }

    console.log('\nFinal Status of Playa: ');
    console.log(player.getStatus());
}

function makeAMoveMyGuy(player, quest){
    player.spendEnergy(quest.cost);
    player.earnCoins(quest.reward);
    player.rest(1);
};

main();