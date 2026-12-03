const { Locale } = require('discord.js')
const {SlashCommandBuilder,EmbedBuilder} = require('discord.js')
const { COLOR, BOT_NAME } = require('@/config')

module.exports = {
    CMD: new SlashCommandBuilder()
        .setName("ping")
        .setNameLocalizations({
            [Locale.SpanishES]: "ping",
            [Locale.SpanishLATAM]: "ping"
        })
        .setDescription(`Ping of ${BOT_NAME}`)
        .setDescriptionLocalizations({
            [Locale.SpanishES]: `Ping de ${BOT_NAME}`,
            [Locale.SpanishLATAM]: `Ping de ${BOT_NAME}`
        })
    ,
    async execute(interaction){

        return interaction.reply({
            embeds: [
                new EmbedBuilder()
                    .setColor(COLOR)
                    .setDescription(`Ping de ${interaction.client.ws.ping}ms`)
            ]
        })
    }
} 