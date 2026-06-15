require('dotenv').config();
const { Client, GatewayIntentBits } = require('discord.js');

const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildVoiceStates
    ]
});

client.once('ready', () => {
    console.log(`✅ Bot connecté : ${client.user.tag}`);
});

client.on('voiceStateUpdate', async (oldState, newState) => {

    console.log("TEST VOCAL");

    if (!newState.channel) return;

    if (newState.channel.name.includes('Attente Staff')) {

        const logChannel = newState.guild.channels.cache.find(
            c => c.name.includes('logs-staff')
        );

        const adminRole = newState.guild.roles.cache.find(
            r => r.name.includes('Administrateur')
        );

        console.log("Salon trouvé :", logChannel?.name);
        console.log("Rôle trouvé :", adminRole?.name);

        if (!logChannel || !adminRole) {
            console.log("Salon ou rôle introuvable");
            return;
        }

        await logChannel.send(
`🚨 Un joueur attend un membre du staff !

👤 Joueur : ${newState.member}
🔊 Salon : ${newState.channel.name}

<@&${adminRole.id}>`
        );
    }
});

client.login(process.env.TOKEN);