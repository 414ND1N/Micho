const {
    SlashCommandBuilder,
    ChatInputCommandInteraction,
    AuditLogEvent,
    Locale,
    PermissionFlagsBits,
    EmbedBuilder
} = require('discord.js')

const { ErrorEmbed } = require('@/utils/predifined_components')
const buttonPagination = require('@/utils/button_pagination')

module.exports = {
    cooldown: 5,
    CMD: new SlashCommandBuilder()
        .setName("audit")
        .setNameLocalizations({
            [Locale.SpanishES]: 'auditoria',
            [Locale.SpanishLATAM]: 'auditoria',
        })
        .setDescription('Shows the last 30 audit log events of the server.')
        .setDescriptionLocalizations({
            [Locale.SpanishES]: 'Muestra los últimos 30 eventos de auditoría del servidor.',
            [Locale.SpanishLATAM]: 'Muestra los últimos 30 eventos de auditoría del servidor.',
        })
        .setDefaultMemberPermissions(PermissionFlagsBits.Administrator)
        .addNumberOption(option =>
            option.setName("limit")
                .setNameLocalizations({
                    [Locale.SpanishES]: "limite",
                    [Locale.SpanishLATAM]: "limite"
                })
                .setDescription("Number of audit log events to show (max 50)")
                .setDescriptionLocalizations({
                    [Locale.SpanishES]: "Número de eventos de registro de auditoría a mostrar (máx. 50)",
                    [Locale.SpanishLATAM]: "Número de eventos de registro de auditoría a mostrar (máx. 50)",
                })
                .setMinValue(1)
                .setMaxValue(30)
        )
        .addStringOption(option =>
            option
                .setName("event")
                .setNameLocalizations({
                    [Locale.SpanishES]: "evento",
                    [Locale.SpanishLATAM]: "evento",
                })
                .setDescription("Event name.")
                .setDescriptionLocalizations({
                    [Locale.SpanishES]: "Nombre del evento.",
                    [Locale.SpanishLATAM]: "Nombre del evento."
                })
                .addChoices(
                    { name: 'Channel Create ', value: '10' },
                    { name: 'Channel Update', value: '11' },
                    { name: 'Invite Create', value: '40' },
                    { name: 'Member Kick', value: '20' },
                    { name: 'Message Delete', value: '72' },
                    { name: 'Sticker Create', value: '90' },
                    { name: 'Member Update', value: '24' },
                    { name: 'Sticker Delete', value: '92' },
                    { name: 'Bot Add', value: '28' },
                    { name: 'Emoji Update', value: '61' },
                    { name: 'Sticker Update', value: '91' },
                )
        )
    ,
    /**
    * @param {ChatInputCommandInteraction} interaction
    */
    async execute(interaction) {
        const { options, guild, client } = interaction

        const limit = options.getNumber("limit") || 10
        const event = options.getString("event") || null

        try {
            await interaction.deferReply({ ephemeral: true })

            const auditLogs = await guild.fetchAuditLogs({ limit, type: event ? parseInt(event) : undefined })

            if (!auditLogs || !auditLogs.entries.size) {
                return interaction.editReply({
                    embeds: [ErrorEmbed(`❌ **No se ha encontrado eventos en auditoría**`)],
                })
            }

            const auditLogEntries = auditLogs.entries.map(entry => {
                const { action, executorId, targetId, createdAt } = entry
                const executor = executorId ? client.users.cache.get(executorId) : null
                const target = targetId ? client.users.cache.get(targetId) : null
                const eventName = AuditLogEvent[action] ?? `Unknown event (${action ?? 'N/A'})`

                return {
                    name: eventName,
                    value: `**Executor:** ${executor?.tag ?? executorId ?? 'N/A'}\n**Target:** ${target?.tag ?? target?.username ?? targetId ?? 'N/A'}\n**Date:** ${createdAt.toLocaleString()}`,
                    inline: false
                }
            })

            const entriesPerPage = 5
            const pages = []
            for (let index = 0; index < auditLogEntries.length; index += entriesPerPage) {
                pages.push(
                    new EmbedBuilder()
                        .setTitle(`Últimos ${limit} eventos de auditoría`)
                        .addFields(...auditLogEntries.slice(index, index + entriesPerPage))
                )
            }

            return await buttonPagination(interaction, pages, 45_000, false)

        } catch (error) {
            console.error(error);
            const errorReply = { content: 'Failed to fetch audit logs.', ephemeral: true }
            return interaction.deferred || interaction.replied
                ? interaction.editReply(errorReply)
                : interaction.reply(errorReply)
        }
    }
}

