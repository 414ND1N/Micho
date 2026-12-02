const { Locale } = require('discord.js')
const {SlashCommandBuilder, EmbedBuilder} = require('discord.js')
const { COLOR } = require('@/config')

module.exports = {
    CMD: new SlashCommandBuilder()
        .setName("choose")
        .setNameLocalizations({
            [Locale.SpanishES]: "elegir"
        })
        .setDescription("Choose a random value")
        .setDescriptionLocalizations({
            [Locale.SpanishES]: 'Elige un valor aleatorio'
        })
        .addSubcommand(subcommand =>
            subcommand.setName("options")
            .setNameLocalizations({
                [Locale.SpanishES]: 'opciones'
            })
                .setDescription(`Choose between the given options`)
                .setDescriptionLocalizations({
                    [Locale.SpanishES]: `Elige entre las opciones dadas`
                })
                .addStringOption(option =>
                option.setName("choices")
                    .setNameLocalizations({
                        [Locale.SpanishES]: "elecciones"
                    })
                    .setDescription("Options to choose separated by comma (,)")
                    .setDescriptionLocalizations({
                        [Locale.SpanishES]: 'Opciones a elegir separados por coma (,)'
                    })
                )
        )
        .addSubcommand(subcommand =>
            subcommand.setName("numbers")
            .setNameLocalizations({
                [Locale.SpanishES]: 'numeros'
            })
                .setDescription("Choose a number between the given range")
                .setDescriptionLocalizations({
                    [Locale.SpanishES]: 'Elige un número entre el rango dado'
                })
                .addIntegerOption(option =>
                    option.setName('maximum')
                    .setNameLocalizations({
                        [Locale.SpanishES]: "maximo"
                    })
                        .setDescription('Maximum number')
                        .setDescriptionLocalizations({
                            [Locale.SpanishES]: 'Número máximo'
                        })
                        .setRequired(true)
                )
                .addIntegerOption(option =>
                    option.setName('minimum')
                    .setNameLocalizations({
                        [Locale.SpanishES]: "minimo"
                    })
                        .setDescription('Minimum number')
                        .setDescriptionLocalizations({
                            [Locale.SpanishES]: 'Número mínimo'
                        })
                )
        ),
    async execute(interaction){

        //constantes
        const SUB = interaction.options.getSubcommand()
        let args, opciones, rIndex

        switch (SUB) {
            case 'options':
                args = interaction.options.getString("choices")
                opciones = args.split(",")
                rIndex = Math.floor(Math.random() * opciones.length)

                await interaction.channel.sendTyping()
                
                return interaction.reply({
                    embeds: [
                        new EmbedBuilder()
                            .setColor(COLOR)
                            .setDescription(`Elegí \`${opciones[rIndex]}\` 🧐`)
                    ]
                })
            case 'numbers':
                let min = interaction.options.getInteger("minimum") || 0 //si no viene el minimo, poner 0
                let max = interaction.options.getInteger("maximum") // valor maximo siempre viene
                rIndex = Math.floor(Math.random() * (max - min + 1)) + min //random entre el rango dado

                await interaction.channel.sendTyping()
                
                return interaction.reply({
                    embeds: [
                        new EmbedBuilder()
                            .setColor(COLOR)
                            .setDescription(`Elegí \`${rIndex}\` 🧐`)
                    ]
                })
        }

    }
} 