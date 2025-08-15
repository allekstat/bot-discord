import 'dotenv/config';
import { Client, GatewayIntentBits, Events } from 'discord.js';
const client = new Client(
{
    intents:
    [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.MessageContent
    ],
});
client.once(Events.ClientReady, function (cliente)
{
    console.log(`✅ logado como ${cliente.user.tag}`);
});
client.on(Events.MessageCreate, async function (mensagem)
{
    if (mensagem.author.bot) return;
    if (mensagem.content.trim().toLowerCase() === '!ping')
    {
        await mensagem.reply('pong 🏓');
    }
});
client.login(process.env.DISCORD_TOKEN);