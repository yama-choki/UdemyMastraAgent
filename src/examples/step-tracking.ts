// src/examples/step-tracking.ts
import { mathAgent } from "../mastra/agents/math-agent"; 
import "dotenv/config"

async function main() { 
  const response = await mathAgent.generate( 
      [{ role: "user", content: "1時間9800円で6時間働く場合のタクシー運転⼿の1⽇の収⼊を計算してください。" }], 
      { 
        maxSteps: 5, 
        onStepFinish: ({ text, toolCalls, toolResults }) => { 
          console.log("ステップ完了:", { text, toolCalls, toolResults }); 
        }, 
      } 
    ); 
  console.log("最終応答:", response.text); 
} 
main();