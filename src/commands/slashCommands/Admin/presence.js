const { Locale } = require('discord.js')
const {SlashCommandBuilder, EmbedBuilder, PermissionFlagsBits, ActivityType} = require('discord.js')
const { COLOR, BOT_NAME } = require('@/config')
const { PEEPO_LEAVING } = require('@/images')

module.exports = {
    CMD: new SlashCommandBuilder()
        .setName("presence")
        .setNameLocalizations({
            [Locale.SpanishES]: "presencia",
            [Locale.SpanishLATAM]: "presencia"
        })
        .setDescription(`Update ${BOT_NAME}'s presence`)
        .setDescriptionLocalizations({
            [Locale.SpanishES]: `Actualizar la presencia de ${BOT_NAME}`,
            [Locale.SpanishLATAM]: `Actualizar la presencia de ${BOT_NAME}`
        })
        .setDefaultMemberPermissions(PermissionFlagsBits.Administrator)
        .addSubcommand(subcommand => 
            subcommand.setName("activity")
            .setNameLocalizations({
                [Locale.SpanishES]: 'actividad',
                [Locale.SpanishLATAM]: 'actividad'
            })
                .setDescription(`Update ${BOT_NAME}'s activity`)
                .setDescriptionLocalizations({
                    [Locale.SpanishES]: `Actualiza la actividad de ${BOT_NAME}`,
                    [Locale.SpanishLATAM]: `Actualiza la actividad de ${BOT_NAME}`
                })
                .addStringOption(option =>
                    option.setName("type")
                    .setNameLocalizations({
                        [Locale.SpanishES]: 'tipo',
                        [Locale.SpanishLATAM]: 'tipo'
                    })
                        .setDescription('Type of activity to update')
                        .setDescriptionLocalizations({
                            [Locale.SpanishES]: 'Tipo de actividad al cual actualizar',
                            [Locale.SpanishLATAM]: 'Tipo de actividad al cual actualizar'
                        })
                        .setRequired(true)
                        .addChoices(
                            {name: 'Playing', value: 'Playing'},
                            {name: 'Streaming', value: 'Streaming'},
                            {name: 'Listening', value: 'Listening'},
                            {name: 'Watching', value: 'Watching'},
                            {name: 'Competing', value: 'Competing'}
                        )
                )
                .addStringOption(option =>
                    option.setName("activity")
                    .setNameLocalizations({
                        [Locale.SpanishES]: 'actividad',
                        [Locale.SpanishLATAM]: 'actividad'
                    })
                        .setDescription('Set the current activity')
                        .setDescriptionLocalizations({
                            [Locale.SpanishES]: 'Setear la actividad actual',
                            [Locale.SpanishLATAM]: 'Setear la actividad actual'
                        })
                        .setRequired(true)    
                )
        )
        .addSubcommand(subcommand => 
            subcommand.setName("status")
            .setNameLocalizations({
                [Locale.SpanishES]: 'estado',
                [Locale.SpanishLATAM]: 'estado'
            })
                .setDescription(`Update ${BOT_NAME}'s status`)
                .setDescriptionLocalizations({
                    [Locale.SpanishES]: `Actualiza el estado de ${BOT_NAME}`,
                    [Locale.SpanishLATAM]: `Actualiza el estado de ${BOT_NAME}`
                })
                .addStringOption(option =>
                    option.setName("type")
                    .setNameLocalizations({
                        [Locale.SpanishES]: 'tipo',
                        [Locale.SpanishLATAM]: 'tipo'
                    })
                        .setDescription('Type of status to update')
                        .setDescriptionLocalizations({
                            [Locale.SpanishES]: 'Tipo de estado al cual actualizar',
                            [Locale.SpanishLATAM]: 'Tipo de estado al cual actualizar'
                        })
                        .setRequired(true)
                        .addChoices(
                            {name: 'Online', value: 'online'},
                            {name: 'Idle', value: 'idle'},
                            {name: 'Do not disturb', value: 'dnd'},
                            {name: 'Invisible', value: 'invisible'}
                        )
                )
        ),
    
    async execute(interaction){
        
        const { client } = interaction
        const sub = interaction.options.getSubcommand()
        const tipo = interaction.options.getString('type')
        const actividad = interaction.options.getString('activity')

        switch (sub){
            case 'activity':
                switch(tipo){
                    case 'Playing':
                        client.user.setActivity(actividad, {type: ActivityType.Playing})
                        break
                    case 'Streaming':
                        client.user.setActivity(actividad, {type: ActivityType.Streaming})
                        break
                    case 'Listening':
                        client.user.setActivity(actividad, {type: ActivityType.Listening})
                        break
                    case 'Competing':
                        client.user.setActivity(actividad, {type: ActivityType.Competing})
                        break     
                    default:
                        client.user.setActivity(actividad, {type: ActivityType.Watching})
                        break
                }
                break
            case 'status':
                client.user.setPresence({status: tipo})
                break
        }

        const texto_estado = actividad? `${tipo} ${actividad}`: tipo

        return interaction.reply({
            embeds: [
                new EmbedBuilder()
                    .setTitle(`Cambio de presencia de ${BOT_NAME}`)
                    .setColor(COLOR)
                    .setDescription(`Se cambió ${sub} a \`${texto_estado}\`.`)
                    .setThumbnail(PEEPO_LEAVING)
            ],
            ephemeral: true
        })
    }
}  