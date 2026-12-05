const express = require('express');
const app = express();
app.get('/', (req, res) => res.send('RPC is Alive!'));
app.listen(process.env.PORT || 3000);

const { Client, RichPresence } = require('discord.js-selfbot-v13');
const client = new Client({ checkUpdate: false });

client.on('ready', async () => {
  console.log(`تم التشغيل بنجاح: ${client.user.tag}`);

  const rpc = new RichPresence(client)
    .setApplicationId('1578914421391237203')
    .setType('PLAYING')
    .setName('505')
    .setDetails('السطر الأول')
    .setState('السطر الثاني')
    .setStartTimestamp(Date.now())
    .setAssetsLargeImage('img_3398')
    .addButton('اسم الزر', 'https://example.com');

  client.user.setActivity(rpc);
});

client.login(process.env.TOKEN);
