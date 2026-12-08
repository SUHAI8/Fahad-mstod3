const express = require('express');
const app = express();
app.get('/', (req, res) => res.send('RPC is Alive!'));
app.listen(process.env.PORT || 3000);

const { Client, RichPresence } = require('discord.js-selfbot-v13');
const client = new Client({ checkUpdate: false });

client.on('ready', async () => {
  console.log(`Logged in successfully as ${client.user.tag}`);

  const rpc = new RichPresence(client)
    .setApplicationId('1578914421391237203')
    .setType('LISTENING')
    .setName('Spotify')
    .setDetails('شيله بن جخدب')
    .setState('Arctic Monkeys')
    .setStartTimestamp(Date.now())
    .setAssetsLargeImage('اسم_الصورة_الجديد')
    .addButton('Listen on Spotify', 'https://open.spotify.com/track/0BxE4FqsDD1Ot4YuBXwAP8');

  client.user.setActivity(rpc);
});

client.login(process.env.TOKEN);
