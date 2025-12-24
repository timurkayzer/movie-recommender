import movieList from '../movie-list.json';
import {checkEmbeddingExist, getEmbedding, saveEmbeddings} from "./modules/embeddings";
import {Embedding} from "./interfaces/embedding";

export async function fetchData() {
    if(!await checkEmbeddingExist()) {
        const embeddings: Embedding[] = [];
        for(const movie of movieList) {
            const embedding = await getEmbedding(movie);
            if(embedding) {
                embeddings.push({
                    key: movie,
                    value: embedding
                })
            }
        }
        await saveEmbeddings(embeddings);
    }
}