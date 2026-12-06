const { EmbedBuilder } = require('discord.js')
const { COLOR, COLOR_ERROR } = require('@/config')
const { ErrorEmbed } = require('@/utils/predifined_components')
const { PEEPO_JUMPING } = require('@/images')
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

        queue.tracks.shuffle()

        return interaction.editReply({
            embeds: [
                new EmbedBuilder()
                    .setTitle('Mezclar cola de reproducción')
                    .setThumbnail(PEEPO_JUMPING)
                    .setColor(COLOR)
                    .setDescription(`Se ha mezclado la cola de reproducción correctamente 🎶`)
            ]
            , ephemeral: true
        })

    } catch (error) {
        return interaction.editReply({
            embeds: [ErrorEmbed(`Ocurrió un error al intentar mezclar la música: ${error.message}`)]
            , ephemeral: true
        })
    }
}