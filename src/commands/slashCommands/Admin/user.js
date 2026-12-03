const { Locale } = require('discord.js')
const { ChatInputCommandInteraction,SlashCommandBuilder, EmbedBuilder, PermissionFlagsBits } = require("discord.js");

module.exports = {
    CMD: new SlashCommandBuilder()
        .setName("user")
        .setNameLocalizations({
            [Locale.SpanishES]: "usuario",
            [Locale.SpanishLATAM]: "usuario"
        })
        .setDescription("Manages the information of a user.")
        .setDescriptionLocalizations({
            [Locale.SpanishES]: "Maneja la información de un usuario.",
            [Locale.SpanishLATAM]: "Maneja la información de un usuario."
        })
        .setDefaultMemberPermissions(PermissionFlagsBits.Administrator)
        .addSubcommand((subcommand) =>
            subcommand.setName("info")
            .setNameLocalizations({
                [Locale.SpanishES]: "info",
                [Locale.SpanishLATAM]: "info"
            })
                .setDescription("Shows you the statistics of a user.")
                .setDescriptionLocalizations({
                    [Locale.SpanishES]: "Te muestra las estadísticas de un usuario.",
                    [Locale.SpanishLATAM]: "Te muestra las estadísticas de un usuario."
                })
                .addUserOption((option) =>
                    option.setName("user")
                    .setNameLocalizations({
                        [Locale.SpanishES]: `usuario`,
                        [Locale.SpanishLATAM]: `usuario`
                    })
                        .setDescription(`Choose the user to see their statistics.`)
                        .setDescriptionLocalizations({
                            [Locale.SpanishES]: `Elige al usuario para ver sus estadísticas.`,
                            [Locale.SpanishLATAM]: `Elige al usuario para ver sus estadísticas.`
                        })
                )
        ),
    /**
     *
     * @param {ChatInputCommandInteraction} interaction
     */
    async execute(interaction) {

        //const { client } = interaction
        const user = interaction.options.getUser(`user`) || interaction.user
        const member = interaction.guild.members.cache.get(user.id)

        const embed = new EmbedBuilder()
            .setTitle(`${user.globalName || user.username}`)
            .setColor("Random")
            .setThumbnail(user.displayAvatarURL({ dynamic: true }))
            .setImage(user.bannerURL({ size: 512 }))
            .setTimestamp()
            .setFooter({
                text: `Solicitado por: ${interaction.user.tag}`,
                iconURL:
                    interaction.user.displayAvatarURL({ dynamic: true }) ||
                    "https://cdn.discordapp.com/attachments/1053464482095050803/1053464952607875072/PRywUXcqg0v5DD6s7C3LyQ.png",
            })
            .addFields(
                {
                    name: "\`Información del Usuario\`",
                    value: [
                        `**Usuario**: ${member?.nickname || user?.username}`,
                        `**Nombre**: ${user.globalName}`,
                        `**ID**: (${user.id})`,
                        `**Color**: ${user.hexAccentColor || "Ninguno"}`,
                        `**Boost**: ${member.premiumSince ? `<:boosterdtc:1087580561498980362> Si` : `No`}`,
                        `**Insignia**: ${user.flags.toArray().join(", ") || "Ninguna"}`,
                        `**Bot**: ${user.bot ? `Si` : `No`}`,
                        `**Status**: ${user.presence?.status || "Desconectado"}`,
                    ].join("\n"),
                },
                {
                    name: `\`Roles (${member.roles.cache.size})\``,
                    value: [
                        `\n${member.roles.cache.map((role) => role.toString()).join(", ")}`,
                    ].join("\n"),
                },
                {
                    name: "\`Banner\`",
                    value: user.bannerURL() ? "** **" : "El usuario no tiene banner.",
                },
            );
        await interaction.reply({
            embeds: [embed],
        });
    },
};