import { QUESTS } from "./utils.js"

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