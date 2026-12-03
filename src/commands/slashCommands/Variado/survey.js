const { Locale } = require('discord.js')
const {SlashCommandBuilder, PermissionFlagsBits, PollLayoutType} = require('discord.js')

module.exports = {
    cooldown: 5,
    CMD: new SlashCommandBuilder()
        .setName("poll")
        .setNameLocalizations({
            [Locale.SpanishES]: "encuesta",
            [Locale.SpanishLATAM]: "encuesta"
        })
        .setDescription('Manage a poll.')
        .setDescriptionLocalizations({
            [Locale.SpanishES]: 'Controla una encuesta.',
            [Locale.SpanishLATAM]: 'Controla una encuesta.'
        })
        .setDefaultMemberPermissions(PermissionFlagsBits.SendPolls)
        .addSubcommand(subcommand =>
            subcommand.setName("create")
            .setNameLocalizations({
                [Locale.SpanishES]: "crear",
                [Locale.SpanishLATAM]: "crear"
            })
                .setDescription("Create a poll.")
                .setDescriptionLocalizations({
                    [Locale.SpanishES]: "Crea una encuesta.",
                    [Locale.SpanishLATAM]: "Crea una encuesta."
                })
                .addStringOption(option =>
                    option.setName('question')
                    .setNameLocalizations({
                        [Locale.SpanishES]: 'pregunta',
                        [Locale.SpanishLATAM]: 'pregunta'
                    })
                        .setDescription('Poll question.')
                        .setDescriptionLocalizations({
                            [Locale.SpanishES]: 'Pregunta de la encuesta.',
                            [Locale.SpanishLATAM]: 'Pregunta de la encuesta.'
                        })
                        .setRequired(true)
                )
                .addStringOption(option =>
                    option.setName('options')
                    .setNameLocalizations({
                        [Locale.SpanishES]: 'opciones',
                        [Locale.SpanishLATAM]: 'opciones'
                    })
                        .setDescription('Poll options separated by comma.')
                        .setDescriptionLocalizations({
                            [Locale.SpanishES]: 'Opciones de la encuesta separadas por coma.',
                            [Locale.SpanishLATAM]: 'Opciones de la encuesta separadas por coma.'
                        })
                        .setRequired(true)
                )
                .addBooleanOption(option =>
                    option.setName('multiple')
                    .setNameLocalizations({
                        [Locale.SpanishES]: 'multiple',
                        [Locale.SpanishLATAM]: 'multiple'
                    })
                        .setDescription('Allows selecting multiple options.')
                        .setDescriptionLocalizations({
                            [Locale.SpanishES]: 'Permite seleccionar multiples opciones.',
                            [Locale.SpanishLATAM]: 'Permite seleccionar multiples opciones.'
                        })
                )
        )
        .addSubcommand(subcommand =>
            subcommand.setName("finish")
            .setNameLocalizations({
                [Locale.SpanishES]: "finalizar",
                [Locale.SpanishLATAM]: "finalizar"
            })
                .setDescription("Finish a poll.")
                .setDescriptionLocalizations({
                    [Locale.SpanishES]: "Finaliza una encuesta.",
                    [Locale.SpanishLATAM]: "Finaliza una encuesta."
                })
                .addStringOption(option =>
                    option.setName('id')
                    .setNameLocalizations({
                        [Locale.SpanishES]: 'id',
                        [Locale.SpanishLATAM]: 'id'
                    })
                        .setDescription('Poll ID to finish.')
                        .setDescriptionLocalizations({
                            [Locale.SpanishES]: 'ID de la encuesta a finalizar.',
                            [Locale.SpanishLATAM]: 'ID de la encuesta a finalizar.'
                        })
                        .setRequired(true)
                )
        )
        ,
    async execute(interaction){
        try {
            switch (interaction.options.getSubcommand()) {
                case 'create':
                    // Constantes
                    const PREGUNTA = interaction.options.getString('question')
                    const OPCIONES = interaction.options.getString('options').split(',')
                    const MULTIPLE = interaction.options.getBoolean('multiple') ?? false
            
                    // Validaciones
                    if (OPCIONES.length < 2) {
                        return interaction.reply({
                            content: 'Debes ingresar al menos 2 opciones.', 
                            ephemeral: true 
                        })
                    }
            
                    interaction.channel.send({
                        poll: {
                            question: {text: PREGUNTA},
                            answers: OPCIONES.map(opcion => ({ text: opcion })),
                            allowMultiselect: MULTIPLE,
                            layoutType: PollLayoutType.Default
                        }
                    })
            
                    // Mensaje de confirmación
                    return interaction.reply({
                        content: `Encuesta creada 📊.`,
                        ephemeral: true
                    })
                case 'finish':
                    // Constantes
                    const ID = interaction.options.getString('id')
                    const MESSAGE = await interaction.channel.messages.fetch(ID)
            
                    // Validaciones
                    if (!MESSAGE) {
                        return interaction.reply({
                            content: 'No se encontró la encuesta.', 
                            ephemeral: true 
                        })
                    }
            
                    if (!MESSAGE.poll) {
                        return interaction.reply({
                            content: 'El mensaje no es una encuesta.', 
                            ephemeral: true 
                        })
                    }
            
                    // Finalizar encuesta
                    MESSAGE.poll.end()
            
                    // Mensaje de confirmación
                    return interaction.reply({
                        content: `Encuesta finalizada.`,
                        ephemeral: true
                    })
                default:
                    return interaction.reply({
                        content: 'Debes seleccionar una opción válida.', 
                        ephemeral: true 
                    })
            }
            
        } catch (error) {
            console.log(error)
            return interaction.reply({
                content: 'Ocurrió un error al crear la encuesta.',
                ephemeral: true
            })
        }
    }
} 

