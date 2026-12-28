import { simpleChatAgent } from "./mastra/agents/simple-chat";
import "dotenv/config";
import * as readline from "readline";

// readlineインターフェースの作成
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

// チャット履歴
const chatHistory: (
  | { role: "user"; content: string }
  | { role: "assistant"; content: string }
)[] = [];

// チャット関数
async function chat() {
  // ユーザー入力の取得
  rl.question("あなた: ", async (userInput) => {
    // 終了コマンドの確認
    if (userInput.toLowerCase() === "exit" || userInput.toLowerCase() === "quit") {
      console.log("チャットを終了します。");
      rl.close();
      return;
    }

    // ユーザーメッセージをチャット履歴に追加
    chatHistory.push({ role: "user", content: userInput });

    try {
      // エージェントに質問を送信
      const response = await simpleChatAgent.generate(chatHistory);

      // エージェントの応答をチャット履歴に追加
      chatHistory.push({ role: "assistant", content: response.text });

      // 応答を表示
      console.log(`アシスタント: ${response.text}`);

      // 次の質問を待つ
      chat();
    } catch (error) {
      console.error("エラーが発生しました:", error);
      chat();
    }
  });
}

// 開始メッセージ
console.log("チャットを開始します。終了するには 'exit' または 'quit' と入力してください。");
chat();