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
// Inspect active client platforms from a member's presence
function getConnectedDevices(member) {
  const status = member?.presence?.clientStatus;
  if (!status) return ['Offline / Hidden'];

  const devices = [];
  if (status.desktop) devices.push('PC / Desktop');
  if (status.mobile) devices.push('iPhone / Mobile');
  if (status.web) devices.push('Browser / Web');

  // Console or PlayStation links often appear in activities rather than clientStatus
  const activities = member?.presence?.activities ?? [];
  const hasPlayStation = activities.some(
    (act) => act.name?.toLowerCase().includes('playstation') || act.assets?.large_text?.toLowerCase().includes('ps')
  );
  if (hasPlayStation) devices.push('PlayStation / Console');

  return devices.length ? devices : ['Unknown'];
}
