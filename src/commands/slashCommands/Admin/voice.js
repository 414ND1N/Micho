const { Locale } = require('discord.js')
const {SlashCommandBuilder,PermissionFlagsBits, ChannelType} = require('discord.js')

module.exports = {
    CMD: new SlashCommandBuilder()
        .setName("voice")
        .setNameLocalizations({
            [Locale.SpanishES]: "voz",
            [Locale.SpanishLATAM]: "voz"
        })
        .setDescription('Manage voice in a voice channel.')
        .setDescriptionLocalizations({
            [Locale.SpanishES]: 'Controla la voz en un canal de voz.',
            [Locale.SpanishLATAM]: 'Controla la voz en un canal de voz.'
        })
        // Agregar
        .addSubcommandGroup(group =>
            group.setName("enable")
            .setNameLocalizations({
                [Locale.SpanishES]: "activar",
                [Locale.SpanishLATAM]: "activar"
            })
                .setDescription("Enable voice in a voice channel.")
                .setDescriptionLocalizations({
                    [Locale.SpanishES]: "Activar la voz en un canal de voz.",
                    [Locale.SpanishLATAM]: "Activar la voz en un canal de voz."
                })
            .addSubcommand(subcommand =>
                subcommand.setName("target")
                .setNameLocalizations({
                    [Locale.SpanishES]: "objetivo",
                    [Locale.SpanishLATAM]: "objetivo"
                })
                    .setDescription("Enable voice to a user.")
                    .setDescriptionLocalizations({
                        [Locale.SpanishES]: "Activar voz a un usuario.",
                        [Locale.SpanishLATAM]: "Activar voz a un usuario."
                    })
                    .addUserOption(option =>
                        option.setName("user")
                        .setNameLocalizations({
                            [Locale.SpanishES]: 'usuario',
                            [Locale.SpanishLATAM]: 'usuario'
                        })
                            .setDescription("User to enable voice.")
                            .setDescriptionLocalizations({
                                [Locale.SpanishES]: "Usuario a activar voz.",
                                [Locale.SpanishLATAM]: "Usuario a activar voz."
                            })
                            .setRequired(true)
                    )
            )
            .addSubcommand(subcommand =>
                subcommand.setName("channel")
                .setNameLocalizations({
                    [Locale.SpanishES]: "canal",
                    [Locale.SpanishLATAM]: "canal"
                })
                    .setDescription("Enable voice in a voice channel.")
                    .setDescriptionLocalizations({
                        [Locale.SpanishES]: "Activar la voz en un canal de voz.",
                        [Locale.SpanishLATAM]: "Activar la voz en un canal de voz."
                    })
                    .addChannelOption(option =>
                        option.setName("channel")
                        .setNameLocalizations({
                            [Locale.SpanishES]: "channel",
                            [Locale.SpanishLATAM]: "channel"
                        })
                            .setDescription("Voice channel to enable.")
                            .setDescriptionLocalizations({
                                [Locale.SpanishES]: "Canal de voz a activar.",
                                [Locale.SpanishLATAM]: "Canal de voz a activar."
                            })
                            .setRequired(true)
                            .addChannelTypes(ChannelType.GuildVoice, ChannelType.GuildStageVoice)
                    )
            )
        )
        // Quitar
        .addSubcommandGroup(group =>
            group.setName("disable")
            .setNameLocalizations({
                [Locale.SpanishES]: "desactivar",
                [Locale.SpanishLATAM]: "desactivar"
            })
                .setDescription("Disable voice in a voice channel.")
                .setDescriptionLocalizations({
                    [Locale.SpanishES]: "Desactivar la voz en un canal de voz.",
                    [Locale.SpanishLATAM]: "Desactivar la voz en un canal de voz."
                })
            .addSubcommand(subcommand =>
                subcommand.setName("target")
                .setNameLocalizations({
                    [Locale.SpanishES]: "objetivo",
                    [Locale.SpanishLATAM]: "objetivo"
                })
                    .setDescription("Mute a user.")
                    .setDescriptionLocalizations({
                        [Locale.SpanishES]: "Silenciar a un usuario.",
                        [Locale.SpanishLATAM]: "Silenciar a un usuario."
                    })
                    .addUserOption(option =>
                        option.setName("user")
                        .setNameLocalizations({
                            [Locale.SpanishES]: 'usuario',
                            [Locale.SpanishLATAM]: 'usuario'
                        })
                            .setDescription("User to mute.")
                            .setDescriptionLocalizations({
                                [Locale.SpanishES]: "Usuario a silenciar.",
                                [Locale.SpanishLATAM]: "Usuario a silenciar."
                            })
                            .setRequired(true)
                    )
            )
            .addSubcommand(subcommand =>
                subcommand.setName("channel")
                .setNameLocalizations({
                    [Locale.SpanishES]: "canal",
                    [Locale.SpanishLATAM]: "canal"
                })
                    .setDescription("Mute a voice channel.")
                    .setDescriptionLocalizations({
                        [Locale.SpanishES]: "Silenciar un canal de voz.",
                        [Locale.SpanishLATAM]: "Silenciar un canal de voz."
                    })
                    .addChannelOption(option =>
                        option.setName("channel")
                        .setNameLocalizations({
                            [Locale.SpanishES]: "channel",
                            [Locale.SpanishLATAM]: "channel"
                        })
                            .setDescription("Channel to mute.")
                            .setDescriptionLocalizations({
                                [Locale.SpanishES]: "Canal de voz a silenciar.",
                                [Locale.SpanishLATAM]: "Canal de voz a silenciar."
                            })
                            .setRequired(true)
                            .addChannelTypes(ChannelType.GuildVoice, ChannelType.GuildStageVoice)
                    )
            )
        )
        .setDefaultMemberPermissions(PermissionFlagsBits.Administrator)
    ,
    async execute(interaction){
        
        // Verificar si se debe activar o desactivar la voz
        // 0 = Activar, 1 = Desactivar
        const _voiceState = interaction.options.getSubcommandGroup() === "enable" ? 0 : 1

        switch (interaction.options.getSubcommand()) {
            case "target":
                // Accion
                const USER = interaction.options.getUser('user')
                try {

                    await interaction.guild.members.cache.get(USER.id).voice.setMute(_voiceState).catch(err =>{})
                    // Respuesta
                    if (_voiceState === 0) {
                        return interaction.reply({
                            content: `**Todos los usuarios en el canal \`${_channel.name}\` han sido activados**`,
                            ephemeral: true
                        })
                    }
                    return interaction.reply({
                        content: `**El usuario \`${USER}\` ha sido silenciado**`,
                        ephemeral: true
                    })
                } catch (error) {
                    console.log(error)
                    // Respuesta
                    return interaction.reply({
                        content: `**No se pudo silenciar al usuario \`${USER}\`**`,
                        ephemeral: true
                    })
                }
            case "channel":
                // Obtenemos el canal de voz a mutear
                const _channel = interaction.options.getChannel("channel")

                // Obtenemos los usuarios en el canal de voz
                const _members = _channel.members
                
                // Si no hay usuarios en el canal
                if (_members.size === 0) return interaction.reply({
                    content: `❌ **No hay usuarios en el canal \`${_channel.name}\`**`,
                    ephemeral: true
                })

                // Accion
                try {
                    // Iteramos sobre los usuarios en el canal de voz
                    for (const member of _members) {
                        // Verificar si el usuario es un bot, si es un bot no se desilencia
                        guildMember = member[1]
                        if (!guildMember) continue
                        guildMember.voice.setMute(_voiceState).catch(err =>{})
                    }
                    
                    if (_voiceState === 0) {
                        return interaction.reply({
                            content: `**Todos los usuarios en el canal \`${_channel.name}\` han sido activados**`,
                            ephemeral: true
                        })
                    }

                    // Respuesta
                    return interaction.reply({
                        content: `**Todos losusuarios en el canal \`${_channel.name}\` han sido silenciados**`,
                        ephemeral: true
                    })
                    
                } catch (error) {
                    console.log(error)
                    // Respuesta
                    return interaction.reply({
                        content: `**No se pudo silenciar a los usuarios en el canal \`${_channel.name}\`**`,
                        ephemeral: true
                    })
                }
        }
    }
} 

