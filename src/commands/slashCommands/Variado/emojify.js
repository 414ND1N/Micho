const { Locale } = require('discord.js')
const {SlashCommandBuilder } = require('discord.js')

module.exports = {
    cooldown: 5,
    CMD: new SlashCommandBuilder()
        .setName("emojify")
        .setNameLocalizations({
            [Locale.SpanishES]: "emojificar",
            [Locale.SpanishLATAM]: "emojificar"
        })
        .setDescription('Work with emojis.')
        .setDescriptionLocalizations({
            [Locale.SpanishES]: 'Trabaja con emojis.',
            [Locale.SpanishLATAM]: 'Trabaja con emojis.'
        })
        .addSubcommand(subcommand =>
            subcommand.setName("write")
            .setNameLocalizations({
                [Locale.SpanishES]: "escribir",
                [Locale.SpanishLATAM]: "escribir"
            })
                .setDescription("Write a text with emojis.")
                .setDescriptionLocalizations({
                    [Locale.SpanishES]: "Escribe un texto con emojis.",
                    [Locale.SpanishLATAM]: "Escribe un texto con emojis."
                })
                .addStringOption(option =>
                    option
                        .setName("text")
                        .setNameLocalizations({
                            [Locale.SpanishES]: "texto",
                            [Locale.SpanishLATAM]: "texto"
                        })
                        .setDescription("Text to convert with emojis.")
                        .setDescriptionLocalizations({
                            [Locale.SpanishES]: "Texto a convertir con emojis.",
                            [Locale.SpanishLATAM]: "Texto a convertir con emojis."
                        })
                        .setRequired(true)
                        .setMaxLength(100)
                        .setMinLength(1)
                )
                .addBooleanOption(option =>
                    option
                        .setName("hidden")
                        .setNameLocalizations({
                            [Locale.SpanishES]: "invisible",
                            [Locale.SpanishLATAM]: "invisible"
                        })
                        .setDescription("Show the text for others.")
                        .setDescriptionLocalizations({
                            [Locale.SpanishES]: "Mostrar el texto para los demás.",
                            [Locale.SpanishLATAM]: "Mostrar el texto para los demás."
                        })
                )
        ),
    async execute(interaction){
        try {

            await interaction.deferReply()
            const { options } = interaction

            switch (interaction.options.getSubcommand()) {
                case 'write':

                    const texto = options.getString("text")
                    const hidden = options.getBoolean("hidden")

                    var emoji_text = texto
                        .toLowerCase()
                        .split('')
                        .map(char => {
                            if (char === ' ') return ' '
                            if (char.match(/[a-z]/)) return `:regional_indicator_${char}:`
                            return char
                        })
                        .join('')

                    if (emoji_text.length > 2000) {
                        return interaction.editReply({
                            content: `El texto es muy largo!`,
                            ephemeral: true
                        })
                    }

                    return interaction.editReply({
                        content: emoji_text,
                        ephemeral: hidden
                    })
                 
                default:
                    console.log("No existe el subcomando!")
                    interaction.editReply({
                        content: `No existe el subcomando!`,
                        ephemeral: true
                    })
                    return
            }
            
        } catch (error) {
            //console.log(error)
            return interaction.editReply({
                content: `Ha ocurrido un error al ejecutar el comando!`,
                ephemeral: true
            })
        }
    }
} 

