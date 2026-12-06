const { EmbedBuilder } = require('discord.js')
const { COLOR, COLOR_ERROR } = require('@/config')
const { ErrorEmbed } = require('@/utils/predifined_components')
const { PEEPO_LEAVING } = require('@/images')
const { useQueue  } = require('discord-player')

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
                        .setDescription(`Tienes que estar en un canal de voz para ejecutar el comando 🤨`)
                ]
                , ephemeral: true
            })
        }

        const queue = useQueue(interaction.guild.id)
        //Verificar mismo canal de voz
        if (queue || queue?.currentTrack) {
            if (clientChannel != voiceChannel.id) {
                return interaction.editReply({
                    embeds: [
                        new EmbedBuilder()
                            .setColor(COLOR_ERROR)
                            .setDescription(`Tienes que estar en el mismo canal de voz que yo para ejecutar el comando 🤨`)
                    ]
                    , ephemeral: true
                })
            }
        }

        //Destruccion y Desconeccion.
        // Si hay una cola, limpiar las canciones
        if (queue.tracks.size) {
            queue.clear()
        }

        // Si hay una canción en reproducción, detenerla
        if (queue.currentTrack) {
            queue.node.stop()
        }
        queue.connection.disconnect()

        return interaction.editReply({
            embeds: [
                new EmbedBuilder()
                    .setTitle('Detener música')
                    .setThumbnail(PEEPO_LEAVING)
                    .setColor(COLOR)
                    .setDescription(`Se detuvo la reproducción de música en el canal ${voiceChannel}`)
            ]
            , ephemeral: true
        })

    } catch (error) {
        return interaction.editReply({
            embeds: [ErrorEmbed(`Ocurrió un error al intentar detener la música: ${error.message}`)]
            , ephemeral: true
        })
    }
}