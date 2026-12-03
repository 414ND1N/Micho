const { Locale } = require('discord.js')
// ?¿  Este comando es solo para emitir eventos como prueba
const { SlashCommandBuilder, PermissionFlagsBits} = require('discord.js')
module.exports = {
    cooldown: 10,
    CMD: new SlashCommandBuilder()
        .setName("event")
        .setNameLocalizations({
            [Locale.SpanishES]: "evento",
            [Locale.SpanishLATAM]: "evento"
        })
        .setDescription('Manage server events.')
        .setDescriptionLocalizations({
            [Locale.SpanishES]: 'Maneja eventos del servidor.',
            [Locale.SpanishLATAM]: 'Maneja eventos del servidor.'
        })
        .setDefaultMemberPermissions(PermissionFlagsBits.Administrator)
        .addSubcommand(subcommand =>
            subcommand.setName("emit")
            .setNameLocalizations({
                [Locale.SpanishES]: "emitir",
                [Locale.SpanishLATAM]: "emitir"
            })
                .setDescription("Emit an event.")
                .setDescriptionLocalizations({
                    [Locale.SpanishES]: "Emite un evento.",
                    [Locale.SpanishLATAM]: "Emite un evento."
                })
                .addStringOption(option =>
                    option
                        .setName("event")
                        .setNameLocalizations({
                            [Locale.SpanishES]: "evento",
                            [Locale.SpanishLATAM]: "evento"
                        })
                        .setDescription("Event name.")
                        .setDescriptionLocalizations({
                            [Locale.SpanishES]: "Nombre del evento.",
                            [Locale.SpanishLATAM]: "Nombre del evento."
                        })
                        .setRequired(true)
                        .addChoices(
                            { name: 'GuildMemberAdd ', value: 'guildMemberAdd' },
                            //{ name: 'GuildMemberUpdate', value: 'guildMemberUpdate' },
                            //{ name: 'GuildStickerCreate', value: 'stickerCreate' },
                            //{ name: 'PresenceUpdate', value: 'presenceUpdate' },
                        )
                )

        )
    ,
    async execute(interaction) {

        const { client, member, options} = interaction
        const EVENT = options.getString("event")

        try {
            switch (EVENT) {
                case 'guildMemberAdd':
                    client.emit('guildMemberAdd', member)
                    break
    
                // case 'guildMemberUpdate':
                //     // oldMember, newMember
                //     client.emit('guildMemberUpdate', member, member)
                //     break
    
                default:
                    // !! No existe el evento
                    return interaction.reply({
                        content: `El evento ${EVENT} no existe.`,
                        ephemeral: true
                    })
            }
    
            return interaction.reply({
                content: `Evento \`${EVENT}\` emitido`,
                ephemeral: true
            })
        } catch (error) {
            console.error(error)
            return interaction.reply({
                content: `Ha ocurrido un error al emitir el evento \`${EVENT}\``,
                ephemeral: true
            })
            
        }
    }
}

