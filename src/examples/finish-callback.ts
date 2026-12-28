//src/examples/finish-callback.ts
import { mathAgent } from "../mastra/agents/math-agent"; 
import "dotenv/config"

async function main() { 
  const stream = await mathAgent.stream( 
    [{ role: "user", content: "運賃は定額600円。一日に10回運行します。タクシー運転⼿の1⽇の収⼊を計算してください。" }], 
    { 
      maxSteps: 5, 
      onFinish: ({ 
        steps, // 現在の実行で完了したステップの配列
        text, // 最終的な応答テキスト
        finishReason, // stop / length / tool-calls / content-filter など終了理由
        usage, // 実行全体、またはこの出力に対応する累計トークン使用量
        // reasoningDetails, // ステップごとの詳細な推論情報
      }) => { 
        console.log("ストリーム完了:", { 
                  totalSteps: steps.length, 
                  finishReason, 
                  usage, 
                  text,
                  // reasoningDetails, 
                }); 
      }, 
    } 
  );

  for await (const chunk of stream.textStream) { 
    process.stdout.write(chunk); 
  } 
} 
main(); 