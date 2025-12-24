import { fetchData } from "./fetchData";
import {getEmbedding, getSavedEmbeddings} from "./modules/embeddings";
import {dotProduct} from "./modules/similarity";
import {getCompletions} from "./modules/completions";

fetchData().then(()=> {
    process.stdin.on('data', handleMessages);
})

async function handleMessages(data: Buffer) {
    const message = data.toString().trim();
    if (!message) return;

    const inputEmbedding = await getEmbedding(message);
    const savedEmbeddings = await getSavedEmbeddings();

    if(savedEmbeddings && inputEmbedding) {
        const similarities = savedEmbeddings
            .map(embedding => ({key: embedding.key, similarity:dotProduct(inputEmbedding, embedding.value)}))
            .sort((a, b) => a.similarity > b.similarity ? -1 : 1);

        if(similarities?.[0]?.key) {
            const completion = await getCompletions(`You are a movie suggesting helper. Recommend to user the ${similarities[0].key} movie and tell a couple of lines about it.`);
            console.log(completion);
        }
    }
    else {
        console.log("Sorry, I can't help you right now.");
    }


}