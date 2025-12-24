import {OpenAI} from "openai";
import {Embedding} from "../interfaces/embedding";
import * as fs from "node:fs/promises";

const openai = new OpenAI();
const EMBEDDINGS_PATH = "./embeddings.json";

export async function getEmbedding(text: string) {
    const response = await openai.embeddings.create({
        input: text,
        model: "text-embedding-ada-002",
    });

    return response?.data?.[0]?.embedding;
}

export async function getSavedEmbeddings(): Promise<Embedding[] | null> {
    try {
        const savedData = await fs.readFile(EMBEDDINGS_PATH);
        return JSON.parse(savedData.toString());
    }
    catch (e) {
        console.error('error reading file', e);
        return null;
    }
}

export async function saveEmbeddings(data: Embedding[]) {
    try {
        const json = JSON.stringify(data);
        await fs.writeFile(EMBEDDINGS_PATH, json);
    }
    catch (e) {
        console.error('error writing file', e);
    }

}

export async function checkEmbeddingExist() {
    try {
        return !!(await getSavedEmbeddings());
    }
    catch (e) {
        return false;
    }
}