require("dotenv").config();

const { App } = require("@slack/bolt");
const axios = require("axios");

const app = new App({
  token: process.env.SLACK_BOT_TOKEN,
  appToken: process.env.SLACK_APP_TOKEN,
  socketMode: true
});

app.command("/biswajit-ping", async ({ ack, respond }) => {
  const start = Date.now();
  await ack();
  const latency = Date.now() - start;
  await respond({
    text: `Pong!\nLatency: ${latency}ms`
  });
});

app.command("/biswajit-help", async ({ ack, respond }) => {
  await ack();
  await respond({
    text: `Available Commands:
/biswajit-ping - Check bot latency
/biswajit-help - Show this help menu
/biswajit-catfact - Get a random cat fact
/biswajit-joke - Get a random joke`
  });
});

app.command("/biswajit-catfact", async ({ ack, respond }) => {
  await ack();

  try {
    const response = await axios.get("https://catfact.ninja/fact");
    await respond({
      text: `🐱 Cat Fact:\n${response.data.fact}`
    });
  } catch (error) {
    await respond({
      text: "Failed to fetch a cat fact."
    });
  }
});

app.command("/biswajit-joke", async ({ ack, respond }) => {
  await ack();

  try {
    const response = await axios.get(
      "https://official-joke-api.appspot.com/random_joke"
    );

    await respond({
      text: `${response.data.setup}\n\n${response.data.punchline}`
    });
  } catch (error) {
    await respond({
      text: "Failed to fetch a joke."
    });
  }
});

(async () => {
  await app.start();
  console.log("bot is running!");
})();

