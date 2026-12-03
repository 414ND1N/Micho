const { Locale } = require('discord.js')
const { SlashCommandBuilder, EmbedBuilder } = require('discord.js')
const { ActionRowBuilder, ModalBuilder, TextInputBuilder, TextInputStyle } = require('discord.js')
const Channels = require('@/schemas/channels')
const { COLOR } = require('@/config')
const { PEEPO_COUNCIL, PEEPO_OK } = require('@/images')
const { ErrorEmbed } = require('@/utils/predifined_components')

module.exports = {
    CMD: new SlashCommandBuilder()
        .setName("suggest")
        .setNameLocalizations({
            [Locale.SpanishES]: "sugerir",
            [Locale.SpanishLATAM]: "sugerir"
        })
        .setDescription("Give suggestion to vote in the suggestions channel")
        .setDescriptionLocalizations({
            [Locale.SpanishES]: "Dar sugerencia a votación en el canal de sugerencias",
            [Locale.SpanishLATAM]: "Dar sugerencia a votación en el canal de sugerencias"
        })
    ,
    async execute(interaction) {
        const modal = new ModalBuilder()
            .setTitle('Sugerir | Suggest')
            .setCustomId(`suggestModal-${interaction.user.id}`)

        const input = new TextInputBuilder()
            .setCustomId('suggestInput')
            .setLabel('Sugerencia|Suggestion')
            .setMaxLength(200)
            .setMinLength(5)
            .setRequired(true)
            .setStyle(TextInputStyle.Paragraph)

        const firstActionRow = new ActionRowBuilder().addComponents(input)

        modal.addComponents(firstActionRow)
        try {
            await interaction.showModal(modal)
        } catch (error) {
            if (error?.code === 40060) {
                console.warn(
                    `La interacción ${interaction.id} ya fue respondida antes de mostrar el modal de sugerencias.`
                )
                return
            }
            throw error
        }

        let modalInteraction
        try {
            modalInteraction = await interaction.awaitModalSubmit({
                filter: submittedModal => (
                    submittedModal.customId === `suggestModal-${interaction.user.id}` &&
                    submittedModal.user.id === interaction.user.id
                ),
                time: 50_000
            })
        } catch (error) {
            console.error('Error esperando la respuesta del modal de sugerencias:', error)
            await interaction.followUp({
                embeds: [await ErrorEmbed('No se ha recibido respuesta a tiempo')],
                ephemeral: true
            })
            return
        }

        try {
            const channelData = await Channels.findOne({
                guild_id: interaction.guild.id,
                key: 'suggestions'
            })

            if (!channelData) {
                return await modalInteraction.reply({
                    embeds: [await ErrorEmbed('No se ha configurado el canal de sugerencias.')],
                    ephemeral: true
                })
            }

            const channel = await interaction.guild.channels.fetch(channelData.channel_id)
            if (!channel?.isTextBased()) {
                return await modalInteraction.reply({
                    embeds: [await ErrorEmbed('El canal de sugerencias configurado no es válido.')],
                    ephemeral: true
                })
            }

            const suggestion = modalInteraction.fields.getTextInputValue('suggestInput')
            const author = interaction.member?.nickname ?? interaction.user.username
            const message = await channel.send({
                embeds: [
                    new EmbedBuilder()
                        .setTitle(`Sugerencia de ${author}`)
                        .setDescription(suggestion)
                        .setColor(COLOR)
                        .setTimestamp()
                        .setThumbnail(PEEPO_COUNCIL)
                ]
            })

            const reactionResults = await Promise.allSettled([
                message.react('👍'),
                message.react('👎')
            ])
            const reactionsFailed = reactionResults.some(result => result.status === 'rejected')
            if (reactionsFailed) {
                console.error(
                    'No se pudieron agregar todas las reacciones a la sugerencia:',
                    reactionResults
                        .filter(result => result.status === 'rejected')
                        .map(result => result.reason)
                )
            }

            await modalInteraction.reply({
                embeds: [
                    new EmbedBuilder()
                        .setTitle('Sugerencia realizada')
                        .setDescription(
                            `Sugerencia enviada a ${channel}` +
                            (reactionsFailed ? '\nNo se pudieron agregar las reacciones de votación.' : '')
                        )
                        .setColor(COLOR)
                        .setTimestamp()
                        .setThumbnail(PEEPO_OK)
                ],
                ephemeral: true
            })
        } catch (error) {
            console.error('Error al procesar la sugerencia:', error)
            const errorReply = {
                embeds: [await ErrorEmbed('No se pudo procesar la sugerencia.')],
                ephemeral: true
            }

            if (modalInteraction.replied || modalInteraction.deferred) {
                await modalInteraction.followUp(errorReply)
            } else {
                await modalInteraction.reply(errorReply)
            }
        }
    }
} 