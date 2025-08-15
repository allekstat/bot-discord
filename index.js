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
    const output_console =
    `
    ${cliente.user.tag} está em execução
    Aperte Ctrl + C para encerrar o bot
    `;
    console.log(output_console);
});
client.on(Events.MessageCreate, async function (mensagem)
{
    if (!mensagem.mentions.users.has(process.env.CLIENT_ID)) return;/// se não mencionar o bot, não faz nada
    if (mensagem.content.trim().startsWith(`<@${process.env.CLIENT_ID}>`))/// começou a mensagem mencionando o bot
    {
        if (mensagem.content.trim().endsWith('?'))/// está fazendo uma pergunda
        {
            await mensagem.reply({ stickers: ['1405964449688322180'] });
        }
    }
});
client.login(process.env.DISCORD_TOKEN);