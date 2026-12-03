const { Locale } = require('discord.js')
const { SlashCommandBuilder, ChatInputCommandInteraction, PermissionFlagsBits, EmbedBuilder } = require('discord.js')
const Channels = require('@/schemas/channels')
const Roles = require('@/schemas/roles')
const { ErrorEmbed } = require('@/utils/predifined_components')
const { COLOR } = require('@/config')

module.exports = {
    cooldown: 5,
    CMD: new SlashCommandBuilder()
        .setName("registers")
        .setNameLocalizations({
            [Locale.SpanishES]: "registros",
            [Locale.SpanishLATAM]: "registros"
        })
        .setDefaultMemberPermissions(PermissionFlagsBits.Administrator)
        .setDescription('Manage channel and role records in the database.')
        .setDescriptionLocalizations({
            [Locale.SpanishES]: 'Gestiona registros de canales y roles en la base de datos.',
            [Locale.SpanishLATAM]: 'Gestiona registros de canales y roles en la base de datos.'
        })
        // Subcomandos para CANALES
        .addSubcommand(subcommand =>
            subcommand
                .setName('add_channel')
                .setNameLocalizations({
                    [Locale.SpanishES]: 'agregar_canal',
                    [Locale.SpanishLATAM]: 'agregar_canal'
                })
                .setDescription('Add a channel record to the database.')
                .setDescriptionLocalizations({
                    [Locale.SpanishES]: 'Agrega un registro de canal a la base de datos.',
                    [Locale.SpanishLATAM]: 'Agrega un registro de canal a la base de datos.'
                })
                .addChannelOption(option =>
                    option
                        .setName('channel')
                        .setNameLocalizations({
                            [Locale.SpanishES]: 'canal',
                            [Locale.SpanishLATAM]: 'canal'
                        })
                        .setDescription('Channel to register in database.')
                        .setDescriptionLocalizations({
                            [Locale.SpanishES]: 'Canal que se registrara en base de datos.',
                            [Locale.SpanishLATAM]: 'Canal que se registrara en base de datos.'
                        })
                        .setRequired(true)
                )
                .addStringOption(option =>
                    option
                        .setName('key')
                        .setNameLocalizations({
                            [Locale.SpanishES]: 'llave',
                            [Locale.SpanishLATAM]: 'llave'
                        })
                        .setDescription('Key to identify the channel in the database.')
                        .setDescriptionLocalizations({
                            [Locale.SpanishES]: 'Llave para identificar el canal en la base de datos.',
                            [Locale.SpanishLATAM]: 'Llave para identificar el canal en la base de datos.'
                        })
                        .setRequired(true)
                )
        )
        .addSubcommand(subcommand =>
            subcommand
                .setName('update_channel')
                .setNameLocalizations({
                    [Locale.SpanishES]: 'actualizar_channel',
                    [Locale.SpanishLATAM]: 'actualizar_channel'
                })
                .setDescription('Update the key of a registered channel.')
                .setDescriptionLocalizations({
                    [Locale.SpanishES]: 'Actualiza la llave de un canal registrado.',
                    [Locale.SpanishLATAM]: 'Actualiza la llave de un canal registrado.'
                })
                .addChannelOption(option =>
                    option
                        .setName('channel')
                        .setNameLocalizations({
                            [Locale.SpanishES]: 'canal',
                            [Locale.SpanishLATAM]: 'canal'
                        })
                        .setDescription('Channel to update.')
                        .setDescriptionLocalizations({
                            [Locale.SpanishES]: 'Canal a actualizar.',
                            [Locale.SpanishLATAM]: 'Canal a actualizar.'
                        })
                        .setRequired(true)
                )
                .addStringOption(option =>
                    option
                        .setName('new_key')
                        .setNameLocalizations({
                            [Locale.SpanishES]: 'nueva_llave',
                            [Locale.SpanishLATAM]: 'nueva_llave'
                        })
                        .setDescription('New key for the channel.')
                        .setDescriptionLocalizations({
                            [Locale.SpanishES]: 'Nueva llave para el canal.',
                            [Locale.SpanishLATAM]: 'Nueva llave para el canal.'
                        })
                        .setRequired(true)
                )
        )
        .addSubcommand(subcommand =>
            subcommand
                .setName('list_channels')
                .setNameLocalizations({
                    [Locale.SpanishES]: 'listar_canales',
                    [Locale.SpanishLATAM]: 'listar_canales'
                })
                .setDescription('Show all registered channels of the server.')
                .setDescriptionLocalizations({
                    [Locale.SpanishES]: 'Muestra todos los canales registrados del servidor.',
                    [Locale.SpanishLATAM]: 'Muestra todos los canales registrados del servidor.'
                })
        )
        .addSubcommand(subcommand =>
            subcommand
                .setName('delete_channel')
                .setNameLocalizations({
                    [Locale.SpanishES]: 'eliminar_canal',
                    [Locale.SpanishLATAM]: 'eliminar_canal'
                })
                .setDescription('Delete a channel record from the database.')
                .setDescriptionLocalizations({
                    [Locale.SpanishES]: 'Elimina el registro de un canal de la base de datos.',
                    [Locale.SpanishLATAM]: 'Elimina el registro de un canal de la base de datos.'
                })
                .addChannelOption(option =>
                    option
                        .setName('channel')
                        .setNameLocalizations({
                            [Locale.SpanishES]: 'canal',
                            [Locale.SpanishLATAM]: 'canal'
                        })
                        .setDescription('Channel to delete.')
                        .setDescriptionLocalizations({
                            [Locale.SpanishES]: 'Canal a eliminar.',
                            [Locale.SpanishLATAM]: 'Canal a eliminar.'
                        })
                        .setRequired(true)
                )
                .addStringOption(option =>
                    option
                        .setName('key')
                        .setNameLocalizations({
                            [Locale.SpanishES]: 'llave',
                            [Locale.SpanishLATAM]: 'llave'
                        })
                        .setDescription('Key of the record to delete.')
                        .setDescriptionLocalizations({
                            [Locale.SpanishES]: 'Llave del registro a eliminar.',
                            [Locale.SpanishLATAM]: 'Llave del registro a eliminar.'
                        })
                        .setRequired(true)
                )
        )
        // Subcomandos para ROLES
        .addSubcommand(subcommand =>
            subcommand
                .setName('add_role')
                .setNameLocalizations({
                    [Locale.SpanishES]: 'agregar_rol',
                    [Locale.SpanishLATAM]: 'agregar_rol'
                })
                .setDescription('Add a role record to the database.')
                .setDescriptionLocalizations({
                    [Locale.SpanishES]: 'Agrega un registro de rol a la base de datos.',
                    [Locale.SpanishLATAM]: 'Agrega un registro de rol a la base de datos.'
                })
                .addRoleOption(option =>
                    option
                        .setName('role')
                        .setNameLocalizations({
                            [Locale.SpanishES]: 'rol',
                            [Locale.SpanishLATAM]: 'rol'
                        })
                        .setDescription('Role to register in database.')
                        .setDescriptionLocalizations({
                            [Locale.SpanishES]: 'Rol que se registrara en base de datos.',
                            [Locale.SpanishLATAM]: 'Rol que se registrara en base de datos.'
                        })
                        .setRequired(true)
                )
                .addStringOption(option =>
                    option
                        .setName('key')
                        .setNameLocalizations({
                            [Locale.SpanishES]: 'llave',
                            [Locale.SpanishLATAM]: 'llave'
                        })
                        .setDescription('Key to identify the role in the database.')
                        .setDescriptionLocalizations({
                            [Locale.SpanishES]: 'Llave para identificar el rol en la base de datos.',
                            [Locale.SpanishLATAM]: 'Llave para identificar el rol en la base de datos.'
                        })
                        .setRequired(true)
                )
        )
        .addSubcommand(subcommand =>
            subcommand
                .setName('update_role')
                .setNameLocalizations({
                    [Locale.SpanishES]: 'actualizar_rol',
                    [Locale.SpanishLATAM]: 'actualizar_rol'
                })
                .setDescription('Update the key of a registered role.')
                .setDescriptionLocalizations({
                    [Locale.SpanishES]: 'Actualiza la llave de un rol registrado.',
                    [Locale.SpanishLATAM]: 'Actualiza la llave de un rol registrado.'
                })
                .addRoleOption(option =>
                    option
                        .setName('role')
                        .setNameLocalizations({
                            [Locale.SpanishES]: 'rol',
                            [Locale.SpanishLATAM]: 'rol'
                        })
                        .setDescription('Role to update.')
                        .setDescriptionLocalizations({
                            [Locale.SpanishES]: 'Rol a actualizar.',
                            [Locale.SpanishLATAM]: 'Rol a actualizar.'
                        })
                        .setRequired(true)
                )
                .addStringOption(option =>
                    option
                        .setName('new_key')
                        .setNameLocalizations({
                            [Locale.SpanishES]: 'nueva_llave',
                            [Locale.SpanishLATAM]: 'nueva_llave'
                        })
                        .setDescription('New key for the role.')
                        .setDescriptionLocalizations({
                            [Locale.SpanishES]: 'Nueva llave para el rol.',
                            [Locale.SpanishLATAM]: 'Nueva llave para el rol.'
                        })
                        .setRequired(true)
                )
        )
        .addSubcommand(subcommand =>
            subcommand
                .setName('list_roles')
                .setNameLocalizations({
                    [Locale.SpanishES]: 'listar_roles',
                    [Locale.SpanishLATAM]: 'listar_roles'
                })
                .setDescription('Show all registered roles of the server.')
                .setDescriptionLocalizations({
                    [Locale.SpanishES]: 'Muestra todos los roles registrados del servidor.',
                    [Locale.SpanishLATAM]: 'Muestra todos los roles registrados del servidor.'
                })
        )
        .addSubcommand(subcommand =>
            subcommand
                .setName('delete_role')
                .setNameLocalizations({
                    [Locale.SpanishES]: 'eliminar_rol',
                    [Locale.SpanishLATAM]: 'eliminar_rol'
                })
                .setDescription('Delete a role record from the database.')
                .setDescriptionLocalizations({
                    [Locale.SpanishES]: 'Elimina el registro de un rol de la base de datos.',
                    [Locale.SpanishLATAM]: 'Elimina el registro de un rol de la base de datos.'
                })
                .addRoleOption(option =>
                    option
                        .setName('role')
                        .setNameLocalizations({
                            [Locale.SpanishES]: 'rol',
                            [Locale.SpanishLATAM]: 'rol'
                        })
                        .setDescription('Role to delete.')
                        .setDescriptionLocalizations({
                            [Locale.SpanishES]: 'Rol a eliminar.',
                            [Locale.SpanishLATAM]: 'Rol a eliminar.'
                        })
                        .setRequired(true)
                )
                .addStringOption(option =>
                    option
                        .setName('key')
                        .setNameLocalizations({
                            [Locale.SpanishES]: 'llave',
                            [Locale.SpanishLATAM]: 'llave'
                        })
                        .setDescription('Key of the record to delete.')
                        .setDescriptionLocalizations({
                            [Locale.SpanishES]: 'Llave del registro a eliminar.',
                            [Locale.SpanishLATAM]: 'Llave del registro a eliminar.'
                        })
                        .setRequired(true)
                )
        )
    ,
    /**
    * @param {ChatInputCommandInteraction} interaction
    */
    async execute(interaction) {
        if (!interaction.guild) {
            return interaction.reply({
                content: '❌ Este comando solo se puede usar dentro de un servidor.',
                ephemeral: true
            })
        }

        const guildID = interaction.guild.id
        const subcommand = interaction.options.getSubcommand()

        try {
            switch (subcommand) {
                // AGREGAR CANAL
                case 'add_channel': {
                    const channel = interaction.options.getChannel('channel')
                    const key = interaction.options.getString('key')

                    const channelExists = await Channels.findOne({
                        guild_id: guildID,
                        key: key
                    })

                    if (channelExists) {
                        return interaction.reply({
                            content: `❌ El canal con llave \`${key}\` ya está registrado en la base de datos.`,
                            ephemeral: true
                        })
                    }

                    await Channels.create({
                        channel_id: channel.id,
                        guild_id: guildID,
                        key: key
                    })

                    return interaction.reply({
                        content: `✅ Canal \`${channel.name}\` registrado en base de datos con llave \`${key}\`.`,
                        ephemeral: true
                    })
                }

                // ACTUALIZAR CANAL
                case 'update_channel': {
                    const channel = interaction.options.getChannel('channel')
                    const newKey = interaction.options.getString('new_key')

                    const channelExists = await Channels.findOne({
                        guild_id: guildID,
                        channel_id: channel.id
                    })

                    if (!channelExists) {
                        return interaction.reply({
                            content: `❌ El canal \`${channel.name}\` no está registrado en la base de datos.`,
                            ephemeral: true
                        })
                    }

                    const newKeyExists = await Channels.findOne({
                        guild_id: guildID,
                        key: newKey
                    })

                    if (newKeyExists && newKeyExists.channel_id !== channel.id) {
                        return interaction.reply({
                            content: `❌ La llave \`${newKey}\` ya está en uso por otro canal.`,
                            ephemeral: true
                        })
                    }

                    await Channels.findOneAndUpdate(
                        { guild_id: guildID, channel_id: channel.id },
                        { key: newKey }
                    )

                    return interaction.reply({
                        content: `✅ Canal \`${channel.name}\` actualizado con nueva llave \`${newKey}\`.`,
                        ephemeral: true
                    })
                }

                // LISTAR CANALES
                case 'list_channels': {
                    const allChannels = await Channels.findAll()
                    const guildChannels = allChannels.filter(ch => ch.guild_id === guildID)

                    if (guildChannels.length === 0) {
                        return interaction.reply({
                            content: '❌ No hay canales registrados en este servidor.',
                            ephemeral: true
                        })
                    }

                    const fields = guildChannels.map((ch, index) => {
                        const channelObj = interaction.guild.channels.cache.get(ch.channel_id)
                        const channelName = channelObj ? channelObj.name : 'Canal eliminado'
                        return {
                            name: `${index + 1}. Llave: \`${ch.key}\``,
                            value: `Canal: #${channelName} (\`${ch.channel_id}\`)`
                        }
                    })

                    const listEmbed = new EmbedBuilder()
                        .setColor(COLOR)
                        .setTitle('📋 Canales Registrados del Servidor')
                        .setDescription('Lista de canales registrados en la base de datos del servidor.')
                        .setTimestamp()
                        .addFields(fields)

                    return interaction.reply({
                        embeds: [listEmbed],
                        ephemeral: true
                    })
                }

                // ELIMINAR CANAL
                case 'delete_channel': {
                    const channel = interaction.options.getChannel('channel')
                    const key = interaction.options.getString('key')

                    const channelExists = await Channels.findOne({
                        guild_id: guildID,
                        channel_id: channel.id,
                        key: key
                    })

                    if (!channelExists) {
                        return interaction.reply({
                            content: `❌ El canal \`${channel.name}\` con llave \`${key}\` no está registrado en la base de datos.`,
                            ephemeral: true
                        })
                    }

                    await Channels.delete({
                        guild_id: guildID,
                        channel_id: channel.id,
                        key: key
                    })

                    return interaction.reply({
                        content: `✅ Canal \`${channel.name}\` con llave \`${key}\` eliminado de la base de datos.`,
                        ephemeral: true
                    })
                }

                // AGREGAR ROL
                case 'add_role': {
                    const role = interaction.options.getRole('role')
                    const key = interaction.options.getString('key')

                    const roleExists = await Roles.findOne({
                        guild_id: guildID,
                        key: key
                    })

                    if (roleExists) {
                        return interaction.reply({
                            content: `❌ El rol con llave \`${key}\` ya está registrado en la base de datos.`,
                            ephemeral: true
                        })
                    }

                    await Roles.create({
                        guild_id: guildID,
                        rol_id: role.id,
                        key: key
                    })

                    return interaction.reply({
                        content: `✅ Rol \`${role.name}\` registrado en base de datos con llave \`${key}\`.`,
                        ephemeral: true
                    })
                }

                // ACTUALIZAR ROL
                case 'update_role': {
                    const role = interaction.options.getRole('role')
                    const newKey = interaction.options.getString('new_key')

                    const roleExists = await Roles.findOne({
                        guild_id: guildID,
                        rol_id: role.id
                    })

                    if (!roleExists) {
                        return interaction.reply({
                            content: `❌ El rol \`${role.name}\` no está registrado en la base de datos.`,
                            ephemeral: true
                        })
                    }

                    const newKeyExists = await Roles.findOne({
                        guild_id: guildID,
                        key: newKey
                    })

                    if (newKeyExists && newKeyExists.rol_id !== role.id) {
                        return interaction.reply({
                            content: `❌ La llave \`${newKey}\` ya está en uso por otro rol.`,
                            ephemeral: true
                        })
                    }

                    await Roles.findOneAndUpdate(
                        { guild_id: guildID, rol_id: role.id },
                        { key: newKey }
                    )

                    return interaction.reply({
                        content: `✅ Rol \`${role.name}\` actualizado con nueva llave \`${newKey}\`.`,
                        ephemeral: true
                    })
                }

                // LISTAR ROLES
                case 'list_roles': {
                    const allRoles = await Roles.findAll()
                    const guildRoles = allRoles.filter(r => r.guild_id === guildID)

                    if (guildRoles.length === 0) {
                        return interaction.reply({
                            content: '❌ No hay roles registrados en este servidor.',
                            ephemeral: true
                        })
                    }

                    const fields = guildRoles.map((rl, index) => {
                        const roleObj = interaction.guild.roles.cache.get(rl.rol_id)
                        const roleName = roleObj ? roleObj.name : 'Rol eliminado'
                        return {
                            name: `${index + 1}. Llave: \`${rl.key}\``,
                            value: `Rol: @${roleName} (\`${rl.rol_id}\`)`
                        }
                    })

                    const listEmbed = new EmbedBuilder()
                        .setColor(COLOR)
                        .setTitle('📋 Roles Registrados del Servidor')
                        .setDescription('Lista de roles registrados en la base de datos del servidor.')
                        .setTimestamp()
                        .addFields(fields)

                    return interaction.reply({
                        embeds: [listEmbed],
                        ephemeral: true
                    })
                }

                // ELIMINAR ROL
                case 'delete_role': {
                    const role = interaction.options.getRole('role')
                    const key = interaction.options.getString('key')

                    const roleExists = await Roles.findOne({
                        guild_id: guildID,
                        rol_id: role.id,
                        key: key
                    })

                    if (!roleExists) {
                        return interaction.reply({
                            content: `❌ El rol \`${role.name}\` con llave \`${key}\` no está registrado en la base de datos.`,
                            ephemeral: true
                        })
                    }

                    await Roles.delete({
                        guild_id: guildID,
                        rol_id: role.id,
                        key: key
                    })

                    return interaction.reply({
                        content: `✅ Rol \`${role.name}\` con llave \`${key}\` eliminado de la base de datos.`,
                        ephemeral: true
                    })
                }

                default:
                    return interaction.reply({
                        embeds: [ErrorEmbed('Subcomando no reconocido. Por favor, verifica la sintaxis del comando.')],
                    })
            }
        } catch (error) {
            console.error(error)
            return interaction.reply({
                embeds: [ErrorEmbed('Ocurrió un error al procesar el comando. Por favor, inténtalo de nuevo más tarde.')],
            })
        }
    }
}

