import { App } from "@slack/bolt"
import { config } from "dotenv";

config();

const app = new App({
    token: process.env.SLACK_BOT_TOKEN!,
    signingSecret: process.env.SLACK_SIGNING_SECRET!,
});

(async () => {
    app.event('member_joined_channel', async ({ event, say, client }) => {
        if (event.channel === process.env.CHANNEL_ID!) {
            const message = await say (`Hi <@${event.user}>! Welcome to my channel!!! :yay: :yay:`);

            client.reactions.add({
            channel: event.channel,
            name: "yay",
            timestamp: message.ts as string,
        });
        }
    });

    await app.start(process.env.PORT || 3000)

    app.logger.info('Your slack bot is running!');
})();

// This will match any message that contains 👋
// Change the app.message ('to your message here!!')
// then in say(`you can replace this with anything`)
app.message(':wave:', async ({ message, say }) => {
  // Handle only newly posted messages here
  if (
    message.subtype === undefined ||
    message.subtype === 'bot_message' ||
    message.subtype === 'file_share' ||
    message.subtype === 'thread_broadcast'
  ) {
    await say(`hii what's up <@${message.user}>?`);
  }
});

app.message('AAA', async ({ message, say }) => {
  if (
    message.subtype === undefined ||
    message.subtype === 'bot_message' ||
    message.subtype === 'file_share' ||
    message.subtype === 'thread_broadcast'
  ) {
    await say(`:goog:`);
  }
});

// The echo command simply echoes on command
// you can rename this! /echo to whatever!
// command text is your text after /echo.
// Hopefully update this soon
app.command('/echo', async ({ command, ack, respond }) => {
  // Acknowledge command request
  await ack();

  await respond(`You said: ${command.text}`);
});

app.command('/join-rocketblaster', async ({ command, ack, client, respond }) => {
  // Acknowledge command request
  await ack();

  const CHANNEL_ID = process.env.CHANNEL_ID!

  try { await client.conversations.invite ({
    channel: CHANNEL_ID,
    users: command.user_id,
  });

  await respond(`You've been added to <#${CHANNEL_ID}>`);
} catch (error: any) {
  if (error.data?.error === 'already_in_channel') {
    await respond(`You're already in <#${CHANNEL_ID}>`)
  } 
  else {
    await respond(`Failed to join <#${CHANNEL_ID}>`)
  }
} 
});