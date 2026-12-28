import { mathAgent } from "../mastra/agents/math-agent";
import "dotenv/config"

async function main() {
  const response = await mathAgent.generate(
    [
      {
        role: "user",
        content: "タクシー運転手が1時間あたり9461円稼ぎ、1日12時間働く場合、1日の収入はいくらですか？",
      },
    ],
    {
      maxSteps: 5, // 最大5ステップのツール使用を許可
    }
  );
  
  console.log("応答:", response.text);
}

main();