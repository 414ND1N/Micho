const { EmbedBuilder } = require('discord.js')
const { COLOR, COLOR_ERROR } = require('@/config')
const { useQueue } = require('discord-player')
const buttonPagination = require('@/utils/button_pagination')
const { ErrorEmbed } = require('@/utils/predifined_components')

module.exports = async (interaction, voiceChannel) => {
    try {
        //Canal de Voz Cliente
        const clientChannel = interaction.guild.members.me.voice.channel?.id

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
        const queue = useQueue(interaction.guild.id)
        if (!queue) {
            return interaction.editReply({
                embeds: [
                    new EmbedBuilder()
                        .setColor(COLOR_ERROR)
                        .setDescription(`No hay música en la cola`)
                ]
                , ephemeral: true
            })
        }

        if (clientChannel != voiceChannel?.id) {
            return interaction.editReply({
                embeds: [
                    new EmbedBuilder()
                        .setColor(COLOR_ERROR)
                        .setDescription(`Tienes que estar en el mismo canal de voz que yo para ejecutar el comando`)
                ]
                , ephemeral: true
            })

        }

        const songsData = [...queue.tracks.toArray()]

        const itemsPerPage = 10
        const maxPage = Math.max(1, Math.ceil(songsData.length / itemsPerPage))

        const embeds = []
        for (let page = 0; page < maxPage; page++) {
            const start = page * itemsPerPage
            const end = Math.min(start + itemsPerPage, songsData.length)
            const tracks = songsData.slice(start, end)

            const embed = new EmbedBuilder()
                .setTitle(`🎶  Cola de reproducción - \`[${queue.tracks.size + 1} ${queue.tracks.size > 0 ? "canciones" : "canción"}]\``)
                .setColor(COLOR)
                .addFields({
                    name: 'Canción actual:',
                    value: `**[${queue.currentTrack.title}](${queue.currentTrack.url})**`
                })

            if (tracks.length) {
                embed.addFields(
                    tracks.map((track, index) => ({
                        name: `${start + index + 1} ( ${track.requestedBy.displayName} ) :`,
                        value: `**[${track.title}](${track.url})** | \`${track.duration}\``
                    }))
                )
            }

            embeds.push(embed)
        }

        await buttonPagination(interaction, embeds, 30_000)
    } catch (error) {
        console.log(`Error al mostrar la cola de reproducción: ${error}`)
        return interaction.editReply({
            embeds: [ErrorEmbed('Ocurrió un error al mostrar la cola de reproducción')]
            , ephemeral: true
        })
    }
}