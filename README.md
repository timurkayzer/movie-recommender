# Movie Recommender

A simple movie recommendation engine powered by OpenAI's Embeddings and Chat Completion APIs. The application finds the most relevant movie from a pre-defined list based on user input and provides a short recommendation.

## Features

- **Semantic Search**: Uses OpenAI's `text-embedding-ada-002` to understand the context of user queries.
- **Similarity Calculation**: Implements dot product similarity to find the best match between user input and the movie database.
- **AI Recommendations**: Uses GPT-4 to generate personalized descriptions for the recommended movies.
- **Local Caching**: Embeddings are generated once and saved locally in `embeddings.json` for efficiency.

## Prerequisites

- Node.js (v18 or higher recommended)
- An OpenAI API Key

## Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd movie-recommender
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Configure environment variables:
   - Copy the example environment file:
     ```bash
     cp .env.example .env
     ```
   - Open `.env` and replace `TEST_OPENAI_KEY` with your actual OpenAI API Key:
     ```
     OPENAI_API_KEY=your_actual_key_here
     ```

## Usage

To start the application, run:

```bash
npm start
```

Upon the first run, the application will fetch embeddings for all movies in `movie-list.json` and save them to `embeddings.json`. This might take a few moments depending on the number of movies.

Once started, you can type your preferences or moods into the terminal (e.g., "I want to watch something space-themed" or "Give me a sad drama"), and the recommender will suggest a movie from the list.

## Project Structure

- `src/index.ts`: Entry point of the application. Handles user input and the main logic loop.
- `src/fetchData.ts`: Processes the movie list and ensures embeddings are generated and stored.
- `src/modules/`:
    - `embeddings.ts`: Handles communication with OpenAI's Embedding API and local file I/O.
    - `similarity.ts`: Contains the logic for calculating similarity between embeddings.
    - `completions.ts`: Handles communication with OpenAI's Chat Completion API for generating recommendations.
- `movie-list.json`: A list of movies that the recommender uses as its database.
- `embeddings.json`: Local cache for movie embeddings (generated automatically).

## License

This project is licensed under the ISC License.
