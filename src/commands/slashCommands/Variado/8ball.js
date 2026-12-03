const { Locale } = require('discord.js')
const {SlashCommandBuilder, EmbedBuilder} = require('discord.js')
const { COLOR, EIGHT_BALL_OPTIONS } = require('@/config')
const { EIGHT_BALL } = require('@/images')

module.exports = {
    CMD: new SlashCommandBuilder()
        .setName("eightball")
        .setNameLocalizations({
            [Locale.SpanishES]: "bola8",
            [Locale.SpanishLATAM]: "bola8"
        })
        .setDescription("8ball will give you the answer to your question")
        .setDescriptionLocalizations({
            [Locale.SpanishES]: "Bola 8 te dará la respuesta a tu pregunta",
            [Locale.SpanishLATAM]: "Bola 8 te dará la respuesta a tu pregunta"
        })
        .addStringOption(option =>
            option.setName("question")
            .setNameLocalizations({
                [Locale.SpanishES]: "pregunta",
                [Locale.SpanishLATAM]: "pregunta"
            })
                .setDescription("Question you want the ball to answer")
                .setDescriptionLocalizations({
                    [Locale.SpanishES]: 'Pregunta que deseas que la bola te responda',
                    [Locale.SpanishLATAM]: 'Pregunta que deseas que la bola te responda'
                })
                .setRequired(true)
        ),
    async execute(interaction){
        
        let pregunta = interaction.options.getString("question")

        const randomIndex = Math.floor(Math.random() * EIGHT_BALL_OPTIONS.length)
        const item = EIGHT_BALL_OPTIONS[randomIndex]
        
        return interaction.reply({
            embeds: [
                new EmbedBuilder()
                    .setTitle(`${interaction.user?.username} pregunto: **${pregunta}**`)
                        .setColor(COLOR)
                    .setThumbnail(EIGHT_BALL)
                    .setDescription(`\`${item}\``)
            ]
        })
    }
}