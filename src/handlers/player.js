const { Player, useMainPlayer } = require('discord-player');
const { DefaultExtractors } = require('@discord-player/extractor');
const { EmbedBuilder } = require('discord.js')
// const { SoundcloudExtractor } = require("discord-player-soundcloud")
const { YouTubeDlpExtractor } = require("discord-player-youtubedlp")
const { DeezerExtractor } = require("discord-player-deezer")
const { PEEPO_LEAVING, PEEPO_SIT } = require('@/images')
const { COLOR } = require('@/config')
const Channels = require('@/schemas/channels')

module.exports = async (client, _) => {

    client.player = new Player(
        client
    )
    const player = useMainPlayer();

    async function setupExtractors() {
        await player.extractors.register(YouTubeDlpExtractor, {
            agent: {
                cookiesFile: process.env.YOUTUBE_COOKIES_FILE,
            }
        })
        await player.extractors.loadMulti(DefaultExtractors)
        await player.extractors.register(DeezerExtractor, {
            decryptionKey: process.env.DEEZER_DECRYPTION_KEY,
            arl: process.env.DEEZER_ARL
        })
    }

    setupExtractors().catch(err => console.error("Error cargando extractores:", err));

    //eventos
    client.player.events.on("playerStart", async (queue, track) => {
        if (queue.metadata?.silent) return

        try {
            const embed = new EmbedBuilder()
                .setColor('Random')
                .setTitle('Reproducción 🔈 🎶')
                .setDescription(`Reproduciendo \`${track.title}\` - \`(${track.duration})\``)
                .setThumbnail(track.thumbnail)
                .setTimestamp()

            const queueDataChannel = await Channels.findOne({
                guild_id: queue.guild.id,
                key: 'player_queue'
            })

            if (queueDataChannel){
                const channel = await queue.guild.channels.fetch(queueDataChannel.channel_id)
                if (channel?.isTextBased()) {
                    return channel.send({ embeds: [embed] })
                }
            }

            // No hay canal de cola configurado, enviar al canal de texto utilizado para el comando
            const metadataChannel = queue.metadata?.channel ?? queue.metadata
            if (metadataChannel?.isTextBased()) {
                return metadataChannel.send({ embeds: [embed] })
            }

            throw new Error('No hay un canal de texto disponible para enviar el mensaje de reproducción')
        } catch (error) {
            console.error(`Error al enviar el mensaje de reproducción: ${error}`);
        }
    })

    client.player.events.on("disconnect", async (queue) => {
        try {
            const embed = new EmbedBuilder()
                .setTitle('Finalización música')
                .setColor(COLOR)
                .addFields({ name: `Saliendo del canal de voz ...`, value: `Hasta la próxima 😊` })
                .setThumbnail(PEEPO_LEAVING)

            queue.metadata.channel.send({ embeds: [embed] })
        } catch (error) {
            console.error(`Error al enviar mensaje de desconexión: ${error}`);
        }
    });

    client.player.events.on("finish", async (queue) => {
        try {
            const embed = new EmbedBuilder()
                .setTitle('Lista completada')
                .setColor(COLOR)
                .setDescription('Agrega más música para\nseguir reproduciendo')
                .setThumbnail(PEEPO_SIT)
            queue.metadata.channel.send({ embeds: [embed] })
        } catch (error) {
            console.error(`Error al enviar mensaje de lista completada: ${error}`);
        }
    });

    client.player.events.on("empty", (queue) => {
        try {
            const embed = new EmbedBuilder()
                .setTitle('Canal de voz vacio')
                .setColor(COLOR)
                .addFields({ name: `Canal de voz vacio`, value: `procedo a salirme lentamente ...` })
                .setThumbnail(PEEPO_LEAVING)

            queue.metadata.channel.send({ embeds: [embed] })
        } catch (error) {
            console.error(`Error al enviar mensaje de canal vacío: ${error}`);
        }
    });

    client.player.events.on("addList", (queue, track) => {
        try {
            const embed = new EmbedBuilder()
                .setColor('Random')
                .setTitle('Lista de reproducción añadida 🎶')
                .addFields(
                    { name: `Titulo:`, value: `${track.title}`, inline: true },
                    { name: `Artista:`, value: `${track.author}`, inline: true },
                    { name: `Duración:`, value: `${track.duration}`, inline: true }
                )
                .setThumbnail(track.thumbnail)

            queue.metadata.channel.send({ embeds: [embed] })
        } catch (error) {
            console.error(`Error al enviar mensaje de lista añadida: ${error}`);
        }
    });

    client.player.events.on('playerError', (queue, error) => {
        console.error(`[Player Error] Error encontrado en la reproduccion : ${error.message}`);
    });

    client.player.events.on('error', (queue, error) => {
        console.error(`[Player Error] Error encontrado: ${error.message}`);
    });

    // client.player.events.on('debug', (queue, message) => {
    //     console.error(`[Player Debug]: ${message}`)
    // });

    console.log(`🎵 Módulo de música cargado`.red)
}