import { QUESTS } from "./utils.js"

export function summarizeQuests() {
    const totalReward = QUESTS.reduce ((acc, q) => acc + (q.reward ?? 0), 0)

    // GROUP BY TYPE
    const byType = QUESTS.reduce((acc, q) => {
        const type = q.type ?? 'unknown'
        acc[type] ??= []
        acc[type].push(q)
        return acc
    }, {})

    return { totalReward, byType }
}

export function listQuestTitles() {
    return QUESTS.map(q => q.title ?? 'Untitled Quest')
}

export function filterAffordableQuests(maxEnergy) {
    return QUESTS.filter(q => (q?.cost ?? Infinity ) <= maxEnergy)
} 