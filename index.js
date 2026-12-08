const express = require('express');
const app = express();
app.get('/', (req, res) => res.send('RPC is Alive!'));
app.listen(process.env.PORT || 3000);

const { Client, RichPresence } = require('discord.js-selfbot-v13');

const client = new Client({
  checkUpdate: false,
  ws: {
    properties: {
      browser: 'Discord Client',
      os: 'Windows',
      device: 'Discord Client'
    }
  }
});

client.on('ready', async () => {
  console.log(`Logged in as ${client.user.tag}`);

  const rpc = new RichPresence(client)
    .setApplicationId('1578914421391237203')
    .setType('PLAYING')
    .setName('Visual Studio Code')
    .setDetails('Developing on PC')
    .setState('Online')
    .setStartTimestamp(Date.now())
    .setAssetsLargeImage('img_5158');

  client.user.setActivity(rpc);
});

client.login(process.env.TOKEN);
