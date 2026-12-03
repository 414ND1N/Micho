const { Locale } = require('discord.js')
const { SlashCommandBuilder, EmbedBuilder, PermissionFlagsBits } = require('discord.js')
const { COLOR, COLOR_ERROR } = require('@/config')
const { PEEPO_OK, PEEPO_SUSPICIOUS, PEEPO_SHOOTING } = require('@/images')
const BULK_DELETE_LIMIT = 100
const MAX_AMOUNT_MS = 14 * 24 * 60 * 60 * 1000 // 14 días en milisegundos

module.exports = {
    cooldown: 15,
    CMD: new SlashCommandBuilder()
        .setName("clear")
        .setNameLocalizations({
            [Locale.SpanishES]: "limpiar",
            [Locale.SpanishLATAM]: "limpiar"
        })
        .setDescription("Deletes the indicated messages from the channel")
        .setDescriptionLocalizations({
            [Locale.SpanishES]: "Elimina los mensajes indicados del canal",
            [Locale.SpanishLATAM]: "Elimina los mensajes indicados del canal"
        })
        .setDefaultMemberPermissions(PermissionFlagsBits.Administrator)
        .addNumberOption(option =>
            option.setName("messages")
            .setNameLocalizations({
                [Locale.SpanishES]: "mensajes",
                [Locale.SpanishLATAM]: "mensajes"
            })
                .setDescription("Number of messages to delete")
                .setDescriptionLocalizations({
                    [Locale.SpanishES]: "Número de mensajes a eliminar",
                    [Locale.SpanishLATAM]: "Número de mensajes a eliminar"
                })
                .setRequired(true)
                .setMinValue(1)
                .setMaxValue(250)
        )
        .addStringOption(option =>
            option.setName("contains")
            .setNameLocalizations({
                [Locale.SpanishES]: "contiene",
                [Locale.SpanishLATAM]: "contiene"
            })
                .setDescription("Text that the messages to delete must contain")
                .setDescriptionLocalizations({
                    [Locale.SpanishES]: "Texto que deben contener los mensajes a eliminar",
                    [Locale.SpanishLATAM]: "Texto que deben contener los mensajes a eliminar"
                })
        )
        .addBooleanOption(option =>
            option.setName("bots")
            .setNameLocalizations({
                [Locale.SpanishES]: "solo-bots",
                [Locale.SpanishLATAM]: "solo-bots"
            })
                .setDescription("Indicates if only bot messages should be deleted")
                .setDescriptionLocalizations({
                    [Locale.SpanishES]: "Indica si solo se deben eliminar los mensajes de los bots",
                    [Locale.SpanishLATAM]: "Indica si solo se deben eliminar los mensajes de los bots"
                })
        )
        .addUserOption(option =>
            option.setName("target")
            .setNameLocalizations({
                [Locale.SpanishES]: "objetivo",
                [Locale.SpanishLATAM]: "objetivo"
            })
                .setDescription("Indicates who you want to delete the messages")
                .setDescriptionLocalizations({
                    [Locale.SpanishES]: "Indica a quien se desea eliminar los mensajes",
                    [Locale.SpanishLATAM]: "Indica a quien se desea eliminar los mensajes"
                })
        ),
    async execute(interaction) {

        let msgNum = interaction.options.getNumber("messages") ?? 10
        const user = interaction.options.getUser("target")
        const contains = interaction.options.getString("contains")?.toLowerCase()
        const botsOnly = interaction.options.getBoolean("bots") ?? false

        let before
        const fetchedMessages = []

        while (msgNum > 0) {
            const limit = Math.min(msgNum, BULK_DELETE_LIMIT)
            const options = { limit }
            if (before) options.before = before

            const batch = await interaction.channel.messages.fetch(options)
            if (batch.size === 0) break

            fetchedMessages.push(...batch.values())
            before = batch.last().id
            msgNum -= batch.size
        }

        if (fetchedMessages.length === 0) {
            return interaction.reply({
                embeds: [
                    new EmbedBuilder()
                        .setColor(Number(COLOR_ERROR))
                        .setDescription("No hay mensajes para eliminar")
                        .setThumbnail(PEEPO_OK)
                ]
            })
        }

        const filteredMessages = fetchedMessages.filter((message) => {
            if (message.pinned) return false
            if (user && message.author.id !== user.id) return false
            if (botsOnly && !message.author.bot) return false
            if (contains && !message.content.toLowerCase().includes(contains)) return false
            if (Date.now() - message.createdTimestamp > MAX_AMOUNT_MS) return false
            return true
        })

        if (filteredMessages.length === 0) {
            return interaction.reply({
                embeds: [
                    new EmbedBuilder()
                        .setColor(Number(COLOR_ERROR))
                        .setDescription("No se encontraron mensajes que coincidan con los criterios de eliminación")
                        .setThumbnail(PEEPO_SUSPICIOUS)
                ]
            })
        }

        let deletedCount = 0

        for (let i = 0; i < filteredMessages.length; i += BULK_DELETE_LIMIT) {

            const chunk = filteredMessages.slice(i, i + BULK_DELETE_LIMIT)
            try {
                const result = await interaction.channel.bulkDelete(chunk, true)
                deletedCount += result.size
            } catch (error) {
            }
        }

        await interaction.reply({
            embeds: [
                new EmbedBuilder()
                    .setTitle('🧹 __Limpieza__ 🧹')
                    .setColor(
                        deletedCount > 0 ? COLOR : COLOR_ERROR
                    )
                    .setDescription(
                        `Se han eliminado \`${deletedCount}\` mensaje${deletedCount !== 1 ? 's' : ''} de ${user ? ('\`' + user.username + '\`') : botsOnly ? 'los bots' : 'los usuarios'}`
                    )
                    .setThumbnail(PEEPO_SHOOTING)
            ]
        })
        setTimeout(() =>{ 
            try {
                interaction.deleteReply()
            } catch (_) {
            }
        }
        , 10000)
    }
}   