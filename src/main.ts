import { RAGService } from "./services/rag.service";
import path from "path";
import readline from "readline";

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

const run = async () => {
  const filePath = path.resolve("sample.pdf"); // Your local PDF file
  const ragService = new RAGService();
  await ragService.initialize(filePath); // Preload once

  const askQuestion = () => {
    rl.question("\nAsk your question (or type 'exit' to quit): \n", async (question) => {
      if (question.toLowerCase() === "exit") {
        rl.close();
        process.exit(0);
      }

      const answer = await ragService.chatWithPDF(question);
      console.log("\nAnswer:\n", answer);

      askQuestion(); // Repeat
    });
  };

  askQuestion();
};

run();
