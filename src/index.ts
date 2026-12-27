import { simpleChatAgent } from "./mastra/agents/simple-chat";
import "dotenv/config"
// メイン関数
async function main() {
    try {
        // エージェントに質問を送信 
        const response = await simpleChatAgent.generate([
            {
                role: "user",
                content: "こんにちは！聖徳太子について教えてください。",
            },
        ]);
        // 応答を表⽰ 
        console.log("エージェントの応答:");
        console.log(response.text);
    } catch (error) {
        console.error("エラーが発⽣しました:", error);
    }
}
// メイン関数の実⾏ 
main(); 