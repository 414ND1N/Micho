const { IDLE_TIMEOUT_MS, MAX_QUEUE_SIZE, DEFAULT_VOLUME, MAX_TRACK_DURATION } = require('@/config')
const { convertDurationToSeconds } = require('@/utils/music_utils')
const { EmbedBuilder } = require('discord.js')
const { COLOR } = require('@/config')
const { ErrorEmbed } = require('@/utils/predifined_components')
const { PEEPO_SURPRISE } = require('@/images')
const { useQueue } = require('discord-player')

module.exports = async (interaction, player, voiceChannel, textChannel, song, silent = false) => {

    const queue = useQueue(interaction.guild.id)

    if (queue && queue.isPlaying()) {
        let interaccionuser = interaction.member.voice.channel.id;
        let interaccionclient = interaction.guild.members.me.voice.channel.id;
        if (interaccionclient != interaccionuser) {
            return interaction.editReply({
                embeds: [ErrorEmbed('Tienes que estar en el mismo canal de voz para ejecutar el comando')],
                ephemeral: true
            })
        }
    }

    const botVoiceChannel = interaction.guild.members.me.voice.channel;
    if (botVoiceChannel && botVoiceChannel.id !== voiceChannel.id) {
        if (!queue || !queue.isPlaying() || queue.tracks.size === 0) {
            await interaction.guild.members.me.voice.disconnect()
            await player.voiceUtils.join(voiceChannel)
        } else {
            return interaction.editReply({
                embeds: [ErrorEmbed('Tienes que estar en el mismo canal de voz para ejecutar el comando')],
            })
        }
    }

    let research
    try {
        research = await player.search(song, {
            requestedBy: interaction.member
        })

        if (!research.hasTracks()) {
            return interaction.editReply({
                embeds: [ErrorEmbed('No he podido encontrar resultados')],
            })
        }
    } catch (e) {
        return interaction.followUp(`Something went wrong: ${e}`);
    }

    if (research && research.tracks) {
        // Filter out tracks that exceed the duration limit
        const filteredTracks = research.tracks.filter(track => {
            const durationInSeconds = convertDurationToSeconds(track.duration)
            return durationInSeconds <= MAX_TRACK_DURATION
        })

        if (filteredTracks.length === 0 && research.tracks.length > 0) {
            return interaction.editReply({
                embeds: [ErrorEmbed(`No se pueden agregar canciones a la cola.`)],
            });
        }
        research.tracks = filteredTracks
    }

    if (research?.tracks?.length + (queue?.size ?? 0) > parseInt(MAX_QUEUE_SIZE)) {
        return interaction.editReply({
            embeds: [ErrorEmbed(`No se pueden agregar más canciones a la cola. El límite máximo es de ${MAX_QUEUE_SIZE} canciones.`)],
        });
    }

    await player.play(interaction.member.voice.channel.id, research, {
        nodeOptions: {
            metadata: { channel: textChannel, silent: silent },
            volume: DEFAULT_VOLUME * 100,
            maxSize: parseInt(MAX_QUEUE_SIZE),
            bufferingTimeout: 3000,
            leaveOnStop: false,
            leaveOnStopCooldown: 60 * 1000, // 60 segundos
            leaveOnEnd: false,
            leaveOnEmpty: false,
            leaveOnEmptyCooldown: IDLE_TIMEOUT_MS,
            disableVolume: false, // Permitir el control de volumen
            smoothVolume: true // Habilitar el control de volumen suave
        },

    })

    if (research.playlist && filteredTracks.length > 0) {
        if (silent) {
            return interaction.editReply({
                embeds: [
                    new EmbedBuilder()
                        .setTitle('Reproducción música')
                        .setThumbnail(PEEPO_SURPRISE)
                        .setColor(COLOR)
                        .setDescription(`Reproduciendo \`${research.playlist.title}\` con ${filteredTracks.length} canciones`)
                    ]
                    , ephemeral: true
                })
            } else {
                return interaction.editReply({
                    embeds: [
                        new EmbedBuilder()
                        .setTitle('Reproducción música')
                        .setThumbnail(PEEPO_SURPRISE)
                        .setColor(COLOR)
                        .setDescription(`Reproduciendo \`${research.playlist.title}\` con ${filteredTracks.length} canciones, mira el estado en ${textChannel}`)
                ]
                , ephemeral: true
            })
        }
    }

}