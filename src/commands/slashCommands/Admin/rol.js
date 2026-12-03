const { SlashCommandBuilder, PermissionFlagsBits , ChannelType, Locale } = require('discord.js')

module.exports = {
    cooldown: 5,
    CMD: new SlashCommandBuilder()
        .setName("role")
        .setNameLocalizations({
            [Locale.SpanishES]: "rol",
            [Locale.SpanishLATAM]: "rol"
        })
        .setDescription('Manage a role.')
        .setDescriptionLocalizations({
            [Locale.SpanishES]: 'Administra un rol.',
            [Locale.SpanishLATAM]: 'Administra un rol.'
        })
        // Agregar
        .addSubcommandGroup(group =>
            group.setName("give")
                .setNameLocalizations({
                    [Locale.SpanishES]: "agregar",
                    [Locale.SpanishLATAM]: "agregar"
                })
                .setDescription("Give a role to a user.")
                .setDescriptionLocalizations({
                    [Locale.SpanishES]: "Agrega un rol a un usuario.",
                    [Locale.SpanishLATAM]: "Agrega un rol a un usuario."
                })
                .addSubcommand(subcommand =>
                    subcommand.setName("target")
                        .setNameLocalizations({
                            [Locale.SpanishES]: "objetivo",
                            [Locale.SpanishLATAM]: "objetivo"
                        })
                        .setDescription("Target user to give the role.")
                        .setDescriptionLocalizations({
                            [Locale.SpanishES]: "Usuario objetivo al que se le dará el rol.",
                            [Locale.SpanishLATAM]: "Usuario objetivo al que se le dará el rol."
                        })
                        .addUserOption(option =>
                            option.setName('user')
                                .setNameLocalizations({
                                    [Locale.SpanishES]: 'usuario',
                                    [Locale.SpanishLATAM]: 'usuario'
                                })
                                .setDescription("User to add role.")
                                .setDescriptionLocalizations({
                                    [Locale.SpanishES]: 'Usuario a agregar rol.',
                                    [Locale.SpanishLATAM]: 'Usuario a agregar rol.'
                                })
                                .setRequired(true)
                        )
                        .addRoleOption(option =>
                            option.setName('role')
                                .setNameLocalizations({
                                    [Locale.SpanishES]: 'rol',
                                    [Locale.SpanishLATAM]: 'rol'
                                })
                                .setDescription('Role to give to the user.')
                                .setDescriptionLocalizations({
                                    [Locale.SpanishES]: 'Rol a agregar al usuario.',
                                    [Locale.SpanishLATAM]: 'Rol a agregar al usuario.'
                                })
                                .setRequired(true)
                        )
                )
                .addSubcommand(subcommand =>
                    subcommand.setName("voicechannel")
                        .setNameLocalizations({
                            [Locale.SpanishES]: "canalvoz",
                            [Locale.SpanishLATAM]: "canalvoz"
                        })
                        .setDescription("Give a role to the users in the voice channel.")
                        .setDescriptionLocalizations({
                            [Locale.SpanishES]: "Dar un rol a los usuarios en el canal de voz.",
                            [Locale.SpanishLATAM]: "Dar un rol a los usuarios en el canal de voz."
                        })
                        .addChannelOption(option =>
                            option.setName("channel")
                                .setNameLocalizations({
                                    [Locale.SpanishES]: "canal",
                                    [Locale.SpanishLATAM]: "canal"
                                })
                                .setDescription("Channel where the users to whom the role will be given are located.")
                                .setDescriptionLocalizations({
                                    [Locale.SpanishES]: "Canal donde se encuentran los usuarios a los que se les dará el rol.",
                                    [Locale.SpanishLATAM]: "Canal donde se encuentran los usuarios a los que se les dará el rol."
                                })
                                .setRequired(true)
                                .addChannelTypes(ChannelType.GuildVoice)
                        )
                        .addRoleOption(option =>
                            option.setName('role')
                                .setNameLocalizations({
                                    [Locale.SpanishES]: "rol",
                                    [Locale.SpanishLATAM]: "rol"
                                })
                                .setDescription("Role to give to the users.")
                                .setDescriptionLocalizations({
                                    [Locale.SpanishES]: "Rol a dar a los usuarios.",
                                    [Locale.SpanishLATAM]: "Rol a dar a los usuarios."
                                })
                                .setRequired(true)
                        )
                )
        )
        // Quitar
        .addSubcommandGroup(group =>
            group.setName("remove")
                .setNameLocalizations({
                    [Locale.SpanishES]: "quitar",
                    [Locale.SpanishLATAM]: "quitar"
                })
                .setDescription("Remove a role to a user.")
                .setDescriptionLocalizations({
                    [Locale.SpanishES]: "Quitar un rol a un usuario.",
                    [Locale.SpanishLATAM]: "Quitar un rol a un usuario."
                })

                .addSubcommand(subcommand =>
                    subcommand.setName("target")
                        .setNameLocalizations({
                            [Locale.SpanishES]: "objetivo",
                            [Locale.SpanishLATAM]: "objetivo"
                        })
                        .setDescription("Remove a role to a user.")
                        .setDescriptionLocalizations({
                            [Locale.SpanishES]: "Quitar un rol a un usuario.",
                            [Locale.SpanishLATAM]: "Quitar un rol a un usuario."
                        })
                        .addUserOption(option =>
                            option.setName('user')
                                .setNameLocalizations({
                                    [Locale.SpanishES]: "usuario",
                                    [Locale.SpanishLATAM]: "usuario"
                                })
                                .setDescription("User to remove role.")
                                .setDescriptionLocalizations({
                                    [Locale.SpanishES]: "Usuario a quitar rol.",
                                    [Locale.SpanishLATAM]: "Usuario a quitar rol."
                                })
                                .setRequired(true)
                        )
                        .addRoleOption(option =>
                            option.setName('role')
                                .setNameLocalizations({
                                    [Locale.SpanishES]: "rol",
                                    [Locale.SpanishLATAM]: "rol"
                                })
                                .setDescription("Role to remove to the user.")
                                .setDescriptionLocalizations({
                                    [Locale.SpanishES]: "Rol a quitar al usuario.",
                                    [Locale.SpanishLATAM]: "Rol a quitar al usuario."
                                })
                                .setRequired(true)
                        )
                )
                .addSubcommand(subcommand =>
                    subcommand.setName("voicechannel")
                        .setNameLocalizations({
                            [Locale.SpanishES]: "canalvoz",
                            [Locale.SpanishLATAM]: "canalvoz"
                        })
                        .setDescription("Remove a role to the users in the voice channel.")
                        .setDescriptionLocalizations({
                            [Locale.SpanishES]: "Quitar un rol a los usuarios en el canal de voz.",
                            [Locale.SpanishLATAM]: "Quitar un rol a los usuarios en el canal de voz."
                        })
                        .addChannelOption(option =>
                            option.setName("channel")
                                .setNameLocalizations({
                                    [Locale.SpanishES]: "canal",
                                    [Locale.SpanishLATAM]: "canal"
                                })
                                .setDescription("Channel where the users to whom the role will be removed are located.")
                                .setDescriptionLocalizations({
                                    [Locale.SpanishES]: "Canal donde se encuentran los usuarios a los que se les quitará el rol.",
                                    [Locale.SpanishLATAM]: "Canal donde se encuentran los usuarios a los que se les quitará el rol."
                                })
                                .setRequired(true)
                                .addChannelTypes(ChannelType.GuildVoice, ChannelType.GuildText)
                        )
                        .addRoleOption(option =>
                            option.setName('role')
                                .setNameLocalizations({
                                    [Locale.SpanishES]: "rol",
                                    [Locale.SpanishLATAM]: "rol"
                                })
                                .setDescription("Role to remove to the users.")
                                .setDescriptionLocalizations({
                                    [Locale.SpanishES]: "Rol a quitar a los usuarios.",
                                    [Locale.SpanishLATAM]: "Rol a quitar a los usuarios."
                                })
                                .setRequired(true)
                        )
                )
        )
        .setDefaultMemberPermissions(PermissionFlagsBits.Administrator)
    ,
    async execute(interaction) {
        // constantes
        const ROLE  = interaction.options.getRole('role')
        if (!ROLE) return interaction.reply({
            content: `❌ **No se ha encontrado el rol**`,
            ephemeral: true
        })

        switch (interaction.options.getSubcommandGroup()) { // Grupo de subcomandos
            case "give":
                switch (interaction.options.getSubcommand()) { // Subcomandos
                    case "voicechannel":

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
                        // Iteramos sobre los usuarios en el canal de voz
                        for (const member of _members) {
                            // Verificar si el usuario es un bot, si es un bot no se desilencia
                            guildMember = member[1]
                            if (!guildMember) continue
                            guildMember.roles.add(ROLE)
                        }

                        // Respuesta
                        return interaction.reply({
                            content: `**Se ha agregado el rol \`${ROLE.name}\` a los usuarios en el canal \`${_channel.name}\`**`,
                            ephemeral: true
                        })

                    case "target":
                        // Accion
                        const USER = interaction.options.getUser('user')
                        try {
                            await interaction.guild.members.cache.get(USER.id).roles.add(ROLE)
                            // Respuesta
                            return interaction.reply({
                                content: `**Se ha agregado el rol \`${ROLE.name}\` al usuario \`${USER.username}\`**`,
                                ephemeral: true
                            })
                        } catch (error) {
                            console.log(error)
                            return interaction.reply({
                                content: `❌ **No se ha podido agregar el rol \`${ROLE.name}\` al usuario \`${USER.username}\`**`,
                                ephemeral: true
                            })
                        }
                }

                // Error
                return interaction.reply({
                    content: `❌ **No se ha encontrado la subcomando**`,
                    ephemeral: true
                })
            case "remove":
                switch (interaction.options.getSubcommand()) { // Subcomandos
                    case "voicechannel":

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
                        for (const member of _members) {
                            guildMember = member[1]
                            if (!guildMember) continue  
                            guildMember.roles.remove(ROLE)
                        }

                        // Respuesta
                        return interaction.reply({
                            content: `**Se ha quitado el rol \`${ROLE.name}\` a los usuarios en el canal \`${_channel.name}\`**`,
                            ephemeral: true
                        })

                    case "target":
                        // Accion
                        const USER = interaction.options.getUser('user')
                        try {
                            await interaction.guild.members.cache.get(USER.id).roles.remove(ROLE)
                            // Respuesta
                            return interaction.reply({
                                content: `**Se ha quitado el rol \`${ROLE.name}\` al usuario \`${USER.username}\`**`,
                                ephemeral: true
                            })
                        } catch (error) {
                            console.log(error)
                            return interaction.reply({
                                content: `❌ **No se ha podido quitar el rol \`${ROLE.name}\` al usuario \`${USER.username}\`**`,
                                ephemeral: true
                            })
                        }
                }
                // Error
                return interaction.reply({
                    content: `❌ **No se ha encontrado la subcomando**`,
                    ephemeral: true
                })
        }
    }
}
