const express = require('express');
const app = express();
app.get('/', (req, res) => res.send('Online on PC!'));
app.listen(process.env.PORT || 3000);

const { Client } = require('discord.js-selfbot-v13');

const client = new Client({
  checkUpdate: false,
  ws: {
    properties: {
      os: 'Windows',
      browser: 'Discord Client',
      device: ''
    }
  }
});

client.on('ready', () => {
  console.log(`Logged in as ${client.user.tag} on PC!`);
});

client.login(process.env.TOKEN);
