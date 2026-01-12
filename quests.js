const QUESTS = [
  { id: 1, title: "Debug the bug", reward: 5, cost: 2, type: "dev" },
  { id: 2, title: "Refactor the jungle", reward: 3, cost: 1, type: "dev" },
  { id: 3, title: "Fight the deadline", reward: 8, cost: 4, type: "boss" },
  { id: 4, title: "Ship the feature", reward: 6, cost: 3, type: "dev" }
]

export function getAllQuests() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const internetOk = true
            if(!internetOk) {
                return reject(new Error( "Shit happens"))
            }

            resolve(QUESTS)
        }, 800)
    })
}

export async function getQuestsSafe(){
    try{
        const quests = await getAllQuests()
        return quests
    }catch(error){
        console.error("Failed to fetch quests safely:", error)
        return []
    }
}

// const todoQuests = getQuestsSafe()
// todoQuests.then(quests => console.log('typa shii ive gotta do', quests))