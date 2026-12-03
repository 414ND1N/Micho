const { Locale } = require('discord.js')
const { SlashCommandBuilder, EmbedBuilder, PermissionFlagsBits } = require('discord.js')
const { COLOR, COLOR_ERROR, BOT_NAME } = require('@/config')

module.exports = {
    cooldown: 20,
    CMD: new SlashCommandBuilder()
        .setName("avatar")
        .setNameLocalizations({
            [Locale.SpanishES]: "avatar",
            [Locale.SpanishLATAM]: "avatar"
        })
        .setDescription(`Update ${BOT_NAME}'s avatar`)
        .setDescriptionLocalizations({
            [Locale.SpanishES]: `Actualizar el avatar de ${BOT_NAME}`,
            [Locale.SpanishLATAM]: `Actualizar el avatar de ${BOT_NAME}`
        })
        .setDefaultMemberPermissions(PermissionFlagsBits.Administrator)
        .addSubcommandGroup(subcommandGroup =>
            subcommandGroup
                .setName("profile")
                .setNameLocalizations({
                    [Locale.SpanishES]: 'perfil',
                    [Locale.SpanishLATAM]: 'perfil',
                })
                .setDescription("Set the bot profile image")
                .setDescriptionLocalizations({
                    [Locale.SpanishES]: 'Establece la imagen de perfil del bot',
                    [Locale.SpanishLATAM]: 'Establece la imagen de perfil del bot'
                })
                .addSubcommand(subcommand =>
                    subcommand.setName("link")
                        .setNameLocalizations({
                            [Locale.SpanishES]: "enlace",
                            [Locale.SpanishLATAM]: "enlace"
                        })
                        .setDescription("Set a static avatar from an url")
                        .setDescriptionLocalizations({
                            [Locale.SpanishLATAM]: 'Establece un avatar estático desde un enlace',
                            [Locale.SpanishES]: 'Establece un avatar estático desde un enlace'
                        })
                        .addStringOption(option =>
                            option.setName('url')
                                .setNameLocalizations({
                                    [Locale.SpanishLATAM]: 'url',
                                    [Locale.SpanishES]: 'url',
                                })
                                .setDescription("Image link to set as avatar")
                                .setDescriptionLocalizations({
                                    [Locale.SpanishLATAM]: 'Enlace de la imagen a setear como avatar',
                                    [Locale.SpanishES]: 'Enlace de la imagen a setear como avatar'
                                })
                                .setRequired(true)
                        )
                )
                .addSubcommand(subcommand =>
                    subcommand.setName("dynamic")
                        .setNameLocalizations({
                            [Locale.SpanishLATAM]: "archivo",
                            [Locale.SpanishES]: "archivo",
                        })
                        .setDescription("Set a dinamic avatar from an image file")
                        .setDescriptionLocalizations({
                            [Locale.SpanishES]: 'Establece un avatar dinámico desde un archivo',
                            [Locale.SpanishLATAM]: 'Establece un avatar dinámico desde un archivo',
                        })
                        .addAttachmentOption(option =>
                            option.setName('file')
                                .setNameLocalizations({
                                    [Locale.SpanishES]: 'archivo',
                                    [Locale.SpanishLATAM]: 'archivo',
                                })
                                .setDescription("File to set as avatar")
                                .setDescriptionLocalizations({
                                    [Locale.SpanishES]: 'Archivo a setear como avatar',
                                    [Locale.SpanishLATAM]: 'Archivo a setear como avatar',
                                })
                                .setRequired(true)
                        )
                )
        )
        .addSubcommandGroup(subcommandGroup =>
            subcommandGroup
                .setName("banner")
                .setNameLocalizations({
                    [Locale.SpanishES]: 'fondo',
                    [Locale.SpanishLATAM]: 'fondo',
                })
                .setDescription("Set the bot banner")
                .setDescriptionLocalizations({
                    [Locale.SpanishES]: 'Establece la imagen de fondo del bot',
                    [Locale.SpanishLATAM]: 'Establece la imagen de fondo del bot'
                })
                .addSubcommand(subcommand =>
                    subcommand.setName("link")
                        .setNameLocalizations({
                            [Locale.SpanishES]: "enlace",
                            [Locale.SpanishLATAM]: "enlace",
                        })
                        .setDescription("Set a static avatar from an url")
                        .setDescriptionLocalizations({
                            [Locale.SpanishES]: 'Establece un avatar estático desde un enlace',
                            [Locale.SpanishLATAM]: 'Establece un avatar estático desde un enlace',
                        })
                        .addStringOption(option =>
                            option.setName('url')
                                .setNameLocalizations({
                                    [Locale.SpanishES]: 'url',
                                    [Locale.SpanishLATAM]: 'url',
                                })
                                .setDescription("Image link to set as avatar")
                                .setDescriptionLocalizations({
                                    [Locale.SpanishES]: 'Enlace de la imagen a setear como avatar',
                                    [Locale.SpanishLATAM]: 'Enlace de la imagen a setear como avatar',
                                })
                                .setRequired(true)
                        )
                )
                .addSubcommand(subcommand =>
                    subcommand.setName("dynamic")
                        .setNameLocalizations({
                            [Locale.SpanishES]: "archivo",
                            [Locale.SpanishLATAM]: "archivo",
                        })
                        .setDescription("Set a dinamic avatar from an image file")
                        .setDescriptionLocalizations({
                            [Locale.SpanishES]: 'Establece un avatar dinámico desde un archivo',
                            [Locale.SpanishLATAM]: 'Establece un avatar dinámico desde un archivo',
                        })
                        .addAttachmentOption(option =>
                            option.setName('file')
                                .setNameLocalizations({
                                    [Locale.SpanishES]: 'archivo',
                                    [Locale.SpanishLATAM]: 'archivo',
                                })
                                .setDescription("File to set as avatar")
                                .setDescriptionLocalizations({
                                    [Locale.SpanishES]: 'Archivo a setear como avatar',
                                    [Locale.SpanishLATAM]: 'Archivo a setear como avatar',
                                })
                                .setRequired(true)
                        )
                )
        ),
    /**
    * @param {ChatInputCommandInteraction} interaction
    */
    async execute(interaction) {

        try {
            const { client } = interaction

            interaction.deferReply({ ephemeral: true })

            const VALID_FORMATS = ['image/jpeg', 'image/png', 'image/webp', 'image/gif']
            let URL = ''

            switch (interaction.options.getSubcommand()) {
                case 'link':
                    URL = interaction.options.getString('url')
                    break
                case 'dynamic':
                    const { options } = interaction
                    const file = options.getAttachment("file")

                    if (!VALID_FORMATS.includes(file.contentType)) {
                        await interaction.editReply({
                            embeds: [
                                new EmbedBuilder()
                                    .setTitle(`Error al intentar cambiar el avatar`)
                                    .setColor(Number(COLOR_ERROR))
                                    .setDescription('El archivo debe ser una imagen')
                            ],
                            ephemeral: true
                        })
                        return
                    }
                    URL = file.url
                    break
            }

            switch (interaction.options.getSubcommandGroup()) {
                case 'profile':
                    await client.user.setAvatar(URL).catch(async err => {
                        console.error(err)
                        return await interaction.editReply({
                            embeds: [
                                new EmbedBuilder()
                                    .setTitle(`Error al intentar cambiar el avatar`)
                                    .setColor(Number(COLOR_ERROR))
                            ],
                            ephemeral: true
                        })
                    })

                    return await interaction.editReply({
                        embeds: [
                            new EmbedBuilder()
                                .setTitle(`Cambio de avatar de \`${BOT_NAME}\``)
                                .setColor(Number(COLOR))
                                .setImage(URL)
                        ],
                        ephemeral: true
                    })
                case 'banner':

                    await client.rest.patch("/users/@me", {
                        body: {
                            banner: "data:image/gif;base64," + Buffer.from(
                                await (await fetch(URL)).arrayBuffer()).toString('base64')
                        }
                    }).catch(async err => {
                        console.error(err)
                        await interaction.editReply({
                            embeds: [
                                new EmbedBuilder()
                                    .setTitle(`Error al intentar cambiar el banner`)
                                    .setColor(Number(COLOR_ERROR))
                            ],
                            ephemeral: true
                        })
                        return
                    })

                    // await client.rest.patch(Routes.user(), {
                    //     body: { banner: await DataResolver.resolveImage(URL) }
                    // }).catch(async err => {
                    //     console.error(err)
                    //     await interaction.editReply({
                    //         embeds: [
                    //             new EmbedBuilder()
                    //                 .setTitle(`Error al intentar cambiar el banner`)
                    //                 .setColor(COLOR_ERROR)
                    //         ],
                    //         ephemeral: true
                    //     })
                    //     return
                    // })

                    return interaction.editReply({
                        embeds: [
                            new EmbedBuilder()
                                .setTitle(`Cambio de banner de \`${BOT_NAME}\``)
                                .setColor(Number(COLOR))
                                .setImage(URL)
                        ],
                        ephemeral: true
                    })
            }

        } catch (error) {
            console.error(error)
            return interaction.reply({
                content: `Ocurrió un error al intentar cambiar el avatar de ${BOT_NAME}`,
                ephemeral: true
            })
        }

    }
}  