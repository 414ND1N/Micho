const { Locale } = require('discord.js')
const { SlashCommandBuilder, EmbedBuilder } = require('discord.js')
const { COLOR, COLOR_ERROR } = require('@/config')

module.exports = {
    CMD: new SlashCommandBuilder()
        .setName("meme")
        .setNameLocalizations({
            [Locale.SpanishES]: "meme",
            [Locale.SpanishLATAM]: "meme"
        })
        .setDescription("Generate your own meme with templates")
        .setDescriptionLocalizations({
            [Locale.SpanishES]: "Genera tu propio meme con plantillas",
            [Locale.SpanishLATAM]: "Genera tu propio meme con plantillas"
        })
        .addSubcommand(subcommand =>
            subcommand.setName("predefined")
            .setNameLocalizations({
                [Locale.SpanishES]: 'predefinido',
                [Locale.SpanishLATAM]: 'predefinido'
            })
                .setDescription("Create a meme with a template")
                .setDescriptionLocalizations({
                    [Locale.SpanishES]: 'Crea un meme con una plantilla',
                    [Locale.SpanishLATAM]: 'Crea un meme con una plantilla'
                })
                .addStringOption(option =>
                    option.setName("template")
                    .setNameLocalizations({
                        [Locale.SpanishES]: 'plantilla',
                        [Locale.SpanishLATAM]: 'plantilla'
                    })
                        .setDescription("Type of template to use")
                        .setDescriptionLocalizations({
                            [Locale.SpanishES]: 'Tipo de plantilla que se usara',
                            [Locale.SpanishLATAM]: 'Tipo de plantilla que se usara'
                        })
                        .setRequired(true)
                        .addChoices(
                            { name: 'Change My Mind', value: "cmm" },
                            { name: 'It\'s A Trap!', value: "ackbar" },
                            { name: 'Siempre lo fue', value: "astronaut" },
                            { name: 'Buzz Everywhere', value: "buzz" },
                            { name: 'Capitan America Elevador', value: "captain-america" },
                            { name: 'Bugs Bunny Comunista', value: "cbb" },
                            { name: 'Cheems', value: "cheems" },
                            { name: 'Lloranto en el suelo', value: "cryingfloor" },
                            { name: 'Novio distraido', value: "db" }, //3 lines
                            { name: 'Expectativa vs realidad', value: "dbg" }, //2 lines
                            { name: 'Eleccion', value: "ds" }, //3 lines
                            { name: 'Elmo cocaina', value: "elmo" },
                            { name: 'Eligiendo camino', value: "exit" },
                            { name: 'Todo esta bien', value: "fine" },
                            { name: 'Pain Harold', value: "harold" },
                            { name: 'A ustedes les pagan ?', value: "millers" },
                            { name: 'Mini Keanu', value: "mini-keanu" },
                            { name: 'Toma mi dinero', value: "money" },
                            { name: 'Panico - Calma', value: "panik-kalm-panik" },
                            { name: 'Poh fino', value: "pooh" },
                            { name: 'Spiderman apuntando', value: "spiderman" },
                            { name: 'Stonks', value: "stonks" },
                            { name: 'Mujer gritando a gato', value: "woman-cat" },
                            { name: 'Buena idea', value: "rollsafe" }
                        )
                )
                .addStringOption(option =>
                    option.setName("texts")
                    .setNameLocalizations({
                        [Locale.SpanishES]: 'textos',
                        [Locale.SpanishLATAM]: 'textos'
                    })
                        .setDescription('Text to be placed on the meme template separated by semicolon (;)')
                        .setDescriptionLocalizations({
                            [Locale.SpanishES]: 'Texto que se pondra en la plantilla del meme separado por punto y coma (;)',
                            [Locale.SpanishLATAM]: 'Texto que se pondra en la plantilla del meme separado por punto y coma (;)'
                        })
                        .setRequired(true)
                )
        )
        .addSubcommand(subcommand =>
            subcommand.setName("custom")
            .setNameLocalizations({
                [Locale.SpanishES]: 'personalizado',
                [Locale.SpanishLATAM]: 'personalizado'
            })
                .setDescription("Create a meme with your own image")
                .setDescriptionLocalizations({
                    [Locale.SpanishES]: 'Crea un meme con tu propia imagen',
                    [Locale.SpanishLATAM]: 'Crea un meme con tu propia imagen'
                })
                .addStringOption(option =>
                    option.setName('image')
                        .setNameLocalizations({
                            [Locale.SpanishES]: 'imagen',
                            [Locale.SpanishLATAM]: 'imagen'
                        })
                        .setDescription("Image URL to use")
                        .setDescriptionLocalizations({
                            [Locale.SpanishES]: 'URL de la imagen que se usara',
                            [Locale.SpanishLATAM]: 'URL de la imagen que se usara'
                        })
                        .setRequired(true)
                )
                .addStringOption(option =>
                    option.setName("texts")
                    .setNameLocalizations({
                        [Locale.SpanishES]: 'textos',
                        [Locale.SpanishLATAM]: 'textos'
                    })
                        .setDescription('Text to be placed on the meme template separated by semicolon (;)')
                        .setDescriptionLocalizations({
                            [Locale.SpanishES]: 'Texto que se pondra en la plantilla del meme separado por punto y coma (;)',
                            [Locale.SpanishLATAM]: 'Texto que se pondra en la plantilla del meme separado por punto y coma (;)'
                        })
                        .setRequired(true)
                )
        )
    ,

    async execute(interaction) {

        await interaction.deferReply() // Defer para respuestas de más de 3 segundos

        const TEXTO_ENTRADA = interaction.options.getString('texts') //Texto de entrada

        const remplazos = {
            "?": "~q",
            "&": "~a",
            "%": "~p",
            "#": "~h",
            "/": "~s",
            "\\": "~b",
            "<": "~l",
            ">": "~g",
            "\"": "''''",
        }
        
        const textoProcesado = TEXTO_ENTRADA.split(';')
        .map(text => ( //Remplazar caracteres especiales 
            text.replace(/[\?&%#\/\\<>"]/g, match => remplazos[match]).replace(/\s/g, "_") 
        ))
        .join('/')

        const AUTHOR = interaction.member?.nickname?? interaction.user.username // Si no tiene apodo, se usa el nombre de usuario

        switch (interaction.options.getSubcommand()) {
            case 'predefined':

                const ID_PLANTILLA = interaction.options.getString('template')
        
                return interaction.editReply({
                    embeds: [
                        new EmbedBuilder()
                            .setTitle(`\`${AUTHOR}\` envió un meme`)
                            .setColor(COLOR)
                            .setImage(`https://api.memegen.link/images/${ID_PLANTILLA}/${textoProcesado}.png`)
                            .setFooter({text: 'Creado con memegen.link'})
                    ]
                })
            case 'custom':

                const IMG = options.getString('image')

                return interaction.editReply({
                    embeds: [
                        new EmbedBuilder()
                            .setTitle(`\`${AUTHOR}\` envió un meme`)
                            .setColor(COLOR)
                            .setImage(`https://api.memegen.link/images/custom/${textoProcesado}.png?background=${IMG}`)
                            .setFooter({text: 'Creado con memegen.link'})
                    ]
                })
            default:
                return interaction.editReply({
                    embeds: [
                        new EmbedBuilder()
                            .setColor(COLOR_ERROR)
                            .setTitle({text: `Subcomando no encontrado`})
                    ]
                })

        }

    }
}

