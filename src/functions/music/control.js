const { EmbedBuilder, ActionRowBuilder, ButtonBuilder, ButtonStyle, ComponentType } = require('discord.js')
const { COLOR, COLOR_ERROR } = require('@/config')
const { useQueue, useHistory } = require('discord-player')
const { ErrorEmbed } = require('@/utils/predifined_components')
const { PEEPO_JUMPING } = require('@/images')

module.exports = async (interaction, voiceChannel) => {
    try {

        //Canal de Voz Cliente
        const clientChannel = interaction.guild.members.me.voice.channel.id

        //Verificar si existe un canal de voz
        if (!voiceChannel) {
            return interaction.editReply({
                embeds: [
                    new EmbedBuilder()
                        .setColor(COLOR_ERROR)
                        .setDescription(`Tienes que estar en un canal de voz para ejecutar el comando`)
                ]
                , ephemeral: true
            })
        }

        //Verificar mismo canal de voz
        if (clientChannel != voiceChannel.id) {
            return interaction.editReply({
                embeds: [
                    new EmbedBuilder()
                        .setColor(COLOR_ERROR)
                        .setDescription(`Tienes que estar en el mismo canal de voz que yo para ejecutar el comando`)
                ]
                , ephemeral: true
            })
        }

        const queue = useQueue(interaction.guild.id)
        const buildControlEmbed = () => {
            const currentTrack = queue.currentTrack

            return new EmbedBuilder()
                .setTitle('Control de reproducción')
                .setColor(COLOR)
                .setDescription(
                    `Canción actual **[${currentTrack.cleanTitle}](${currentTrack.url})**`
                )
                .setThumbnail(currentTrack?.thumbnail ?? PEEPO_JUMPING)
                .addFields(
                    { name: `⏮ Anterior canción`, value: `Reanuda la reproducción de la música actual` },
                    { name: `⏯ Resumir - Pausar reproducción`, value: `Reanuda la reproducción de la música actual` },
                    { name: `🔀 Mezclar cola música`, value: `Mezcla la cola de reproducción` },
                    { name: `⏭ Siguiente canción`, value: `Reanuda la reproducción de la música actual` },
                )
        }

        // Creacion de filtro
        const actionRows = new ActionRowBuilder()
            .addComponents(
                new ButtonBuilder()
                    .setEmoji('🔀')
                    .setCustomId('shuffle')
                    .setStyle(ButtonStyle.Primary)
                ,
                new ButtonBuilder()
                    .setEmoji('⏮')
                    .setCustomId('back')
                    .setStyle(ButtonStyle.Success)
                ,
                new ButtonBuilder()
                    .setEmoji('⏯')
                    .setCustomId('playpause')
                    .setStyle(ButtonStyle.Success)
            )

        if (queue.tracks.size > 1) {
            actionRows.addComponents(
                new ButtonBuilder()
                    .setEmoji('⏭')
                    .setCustomId('next')
                    .setStyle(ButtonStyle.Success)
            )
        }

        actionRows.addComponents(
            new ButtonBuilder()
                .setEmoji('❌')
                .setCustomId('exit')
                .setStyle(ButtonStyle.Primary)
        )

        const menuEmbed = await interaction.editReply({
            embeds: [buildControlEmbed()],
            components: [actionRows],
            ephemeral: true,
            fetchReply: true
        })
        const filter = await menuEmbed.createMessageComponentCollector({
            ComponentType: ComponentType.Button,
            time: 20_000
        })

        filter.on("collect", async (i) => {

            if (i?.user.id != interaction.user.id) {
                return i?.reply({
                    content: `❌ Solo quien uso el comando puede navegar entre categorías.`,
                    ephemeral: true
                })
            }

            await i.deferUpdate()

            switch (i.customId) {
                case 'back':
                    filter.resetTimer()
                    const history = useHistory(interaction.guild.id)

                    if (!history || !history.queue.tracks.size) {
                        return interaction.editReply({
                            embeds: [
                                new EmbedBuilder()
                                    .setColor(COLOR_ERROR)
                                    .setDescription(`No hay canciones anteriores en la cola de reproducción`)
                            ]
                            , ephemeral: true
                        })
                    }

                    await history.previous()
                    await i.editReply({ embeds: [buildControlEmbed()] })
                    break

                case 'shuffle':
                    filter.resetTimer()
                    // Cancion en cola
                    if (!queue || !queue.currentTrack) {
                        return interaction.editReply({
                            embeds: [
                                new EmbedBuilder()
                                    .setColor(COLOR_ERROR)
                                    .setDescription(`No hay ninguna canción en reproducción para mezclar la cola`)
                            ]
                            , ephemeral: true
                        })
                    }

                    queue.tracks.shuffle()
                    break

                case 'playpause':
                    filter.resetTimer()
                    // Cancion en cola
                    if (!queue || !queue.currentTrack) {
                        return interaction.editReply({
                            embeds: [
                                new EmbedBuilder()
                                    .setColor(COLOR_ERROR)
                                    .setDescription(`No hay ninguna canción en reproducción para mezclar la cola`)
                            ]
                            , ephemeral: true
                        })
                    }

                    if (queue.node.isPaused()) {
                        queue.node.setPaused(false)
                    } else {
                        queue.node.setPaused(true)
                    }
                    
                    break
                case 'next':

                    filter.resetTimer()
                    // Cancion en cola
                    if (queue.tracks.size < 1) {
                        return interaction.editReply({
                            embeds: [
                                new EmbedBuilder()
                                    .setColor(COLOR_ERROR)
                                    .setDescription('No hay canciones en la cola de reproducción')
                            ], ephemeral: true
                        })
                    }

                    queue.node.skip()
                    // Esperar un momento para que la canción cambie antes de actualizar el embed
                    await new Promise(resolve => setTimeout(resolve, 1_000))
                    await i.editReply({ embeds: [buildControlEmbed()] })
                    break

                case 'exit':
                    filter.stop()
                    break
            }
        })

        filter.on("end", async () => {
            // Borrar mensajes
            interaction.deleteReply()
        })

    } catch (error) {
        console.log(`Error al mostrar el menú de control: ${error}`)
        return interaction.editReply({
            embeds: [ErrorEmbed('Ocurrió un error al mostrar el menú de control de la música')],
            components: [],
            ephemeral: true
        })
    }
}