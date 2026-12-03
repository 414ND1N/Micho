const { Locale } = require('discord.js')
const { SlashCommandBuilder, EmbedBuilder } = require('discord.js')
const { COLOR_ERROR } = require('@/config')
const { useMainPlayer, useQueue } = require('discord-player')
const Channels = require('@/schemas/channels')

const playFunction = require('@/functions/music/play')
const stopFunction = require('@/functions/music/stop')
const clearFunction = require('@/functions/music/clear')
const controlFunction = require('@/functions/music/control')
const queueFunction = require('@/functions/music/queue')
const volumeFunction = require('@/functions/music/volume')
const quickPlayFunction = require('@/functions/music/quickplay')
const loopFunction = require('@/functions/music/loop')

module.exports = {
    cooldown: 5,
    CMD: new SlashCommandBuilder()
        .setName("music")
        .setNameLocalizations({
            [Locale.SpanishES]: "musica",
            [Locale.SpanishLATAM]: "musica"
        })
        .setDescription("Music playback control")
        .setDescriptionLocalizations({
            [Locale.SpanishES]: "Control de la reproducción de música",
            [Locale.SpanishLATAM]: "Control de la reproducción de música"
        })
        .addSubcommand(subcommand =>
            subcommand.setName('play')
            .setNameLocalizations({
                [Locale.SpanishES]: 'reproducir',
                [Locale.SpanishLATAM]: 'reproducir'
            })
                .setDescription('Play a song')
                .setDescriptionLocalizations({
                    [Locale.SpanishES]: 'Reproduce una canción',
                    [Locale.SpanishLATAM]: 'Reproduce una canción'
                })
                .addStringOption(option =>
                    option.setName('query')
                    .setNameLocalizations({
                        [Locale.SpanishES]: 'consulta',
                        [Locale.SpanishLATAM]: 'consulta'
                    })
                        .setDescription('Song to play (url or name)')
                        .setDescriptionLocalizations({
                            [Locale.SpanishES]: 'Canción a reproducir (url o nombre)',
                            [Locale.SpanishLATAM]: 'Canción a reproducir (url o nombre)'
                        })
                        .setRequired(true)
                )
                // .addStringOption(option =>
                //     option.setName('source')
                //         .setNameLocalizations({
                //             [Locale.SpanishES]: 'origen',
                //             [Locale.SpanishLATAM]: 'origen'
                //         })
                //         .setDescription('Song source')
                //         .setDescriptionLocalizations({
                //             [Locale.SpanishES]: 'Origen de la canción',
                //             [Locale.SpanishLATAM]: 'Origen de la canción'
                //         })
                //         .addChoices(
                //             { name: 'Deezer', value: 'deezer' },
                //             { name: 'SoundCloud', value: 'soundcloud' },
                //             { name: 'YouTube', value: 'youtube' }
                //         )
                // )
        )
        .addSubcommand(subcommand =>
            subcommand.setName('quicksearch')
            .setNameLocalizations({
                [Locale.SpanishES]: 'busquedarapida',
                [Locale.SpanishLATAM]: 'busquedarapida'
            })
                .setDescription('Play a song quickly')
                .setDescriptionLocalizations({
                    [Locale.SpanishES]: 'Reproduce una canción de manera rápida',
                    [Locale.SpanishLATAM]: 'Reproduce una canción de manera rápida'
                })
                .addStringOption(option =>
                    option.setName('query')
                    .setNameLocalizations({
                        [Locale.SpanishES]: 'consulta',
                        [Locale.SpanishLATAM]: 'consulta'
                    })
                        .setDescription('Song to play (url or name)')
                        .setDescriptionLocalizations({
                            [Locale.SpanishES]: 'Canción a reproducir (url o nombre)',
                            [Locale.SpanishLATAM]: 'Canción a reproducir (url o nombre)'
                        })
                        .setRequired(true)
                )
        )
        .addSubcommand(subcommand =>
            subcommand.setName('stop')
            .setNameLocalizations({
                [Locale.SpanishES]: 'detener',
                [Locale.SpanishLATAM]: 'detener'
            })
                .setDescription('Stop music playback')
                .setDescriptionLocalizations({
                    [Locale.SpanishES]: 'Detiene la reproducción de la música',
                    [Locale.SpanishLATAM]: 'Detiene la reproducción de la música'
                })
        )
        .addSubcommand(subcommand =>
            subcommand.setName('queue')
            .setNameLocalizations({
                [Locale.SpanishES]: 'cola',
                [Locale.SpanishLATAM]: 'cola'
            })
                .setDescription('List the music that is in the playback queue')
                .setDescriptionLocalizations({
                    [Locale.SpanishES]: 'Lista la música que está en la cola de reproducción',
                    [Locale.SpanishLATAM]: 'Lista la música que está en la cola de reproducción'
                })
        )
        .addSubcommand(subcommand =>
            subcommand.setName('volume')
            .setNameLocalizations({
                [Locale.SpanishES]: 'volumen',
                [Locale.SpanishLATAM]: 'volumen'
            })
                .setDescription('Volume for music playback')
                .setDescriptionLocalizations({
                    [Locale.SpanishES]: 'Volumen para la música en reproducción',
                    [Locale.SpanishLATAM]: 'Volumen para la música en reproducción'
                })
                .addNumberOption(option =>
                    option.setName('percentage')
                        .setNameLocalizations({
                            [Locale.SpanishES]: 'porcentaje',
                            [Locale.SpanishLATAM]: 'porcentaje'
                        })
                        .setDescription('Percentage for music playback')
                        .setDescriptionLocalizations({
                            [Locale.SpanishES]: 'Porcentaje para la música en reproducción',
                            [Locale.SpanishLATAM]: 'Porcentaje para la música en reproducción'
                        })
                        .setRequired(true)
                        .setMinValue(0)
                        .setMaxValue(100)
                )
        )
        .addSubcommand(subcommand =>
            subcommand.setName('control')
            .setNameLocalizations({
                [Locale.SpanishES]: 'controlar',
                [Locale.SpanishLATAM]: 'controlar'
            })
                .setDescription('Control the music playing')
                .setDescriptionLocalizations({
                    [Locale.SpanishES]: 'Controlar la música en reproducción',
                    [Locale.SpanishLATAM]: 'Controlar la música en reproducción'
                })
        )
        .addSubcommand(subcommand =>
            subcommand.setName('clear')
            .setNameLocalizations({
                [Locale.SpanishES]: 'limpiar',
                [Locale.SpanishLATAM]: 'limpiar'
            })
                .setDescription('Clear the playback queue')
                .setDescriptionLocalizations({
                    [Locale.SpanishES]: 'Limpia la cola de reproducción',
                    [Locale.SpanishLATAM]: 'Limpia la cola de reproducción'
                })
        )
        .addSubcommand(subcommand =>
            subcommand.setName('loop')
            .setNameLocalizations({
                [Locale.SpanishES]: 'bucle',
                [Locale.SpanishLATAM]: 'bucle'
            })
                .setDescription('Control the loop of the music playing')
                .setDescriptionLocalizations({
                    [Locale.SpanishES]: 'Controla el bucle de la música en reproducción',
                    [Locale.SpanishLATAM]: 'Controla el bucle de la música en reproducción'
                })
                .addStringOption(option =>
                    option.setName('type')
                    .setNameLocalizations({
                        [Locale.SpanishES]: 'tipo',
                        [Locale.SpanishLATAM]: 'tipo'
                    })
                        .setDescription('Type of loop to set')
                        .setDescriptionLocalizations({
                            [Locale.SpanishES]: 'Tipo de bucle a establecer',
                            [Locale.SpanishLATAM]: 'Tipo de bucle a establecer'
                        })
                        .addChoices(
                            { name: 'Canción', value: 'song' },
                            { name: 'Cola', value: 'queue' },
                            { name: 'Desactivar', value: 'off' },
                            { name: 'Automático', value: 'autoplay' }
                        )
                )
        )
    ,
    /**
    * @param {ChatInputCommandInteraction} interaction
    */
    async execute(interaction) {
        //constantes
        const player = useMainPlayer()
        const subcommand = interaction.options.getSubcommand()
        const userVoiceChannel = interaction.member.voice?.channel ?? null //Canal de voz
        const queue = useQueue(interaction.guildId)

        // Buscar el rol en la bd con el guildID y el nombre
        const channelSearch = await Channels.findOne({ guild_id: interaction.guild.id, key: "music_queue" })
        let channel = interaction.channel
        if (channelSearch) {
            channel = await interaction.guild.channels.cache.find(channel => channel.id === channelSearch.channel_id)
            await channel.fetch()
        }

        //Comprobaciones previas y que no sea un comando que no lo necesite
        if (!userVoiceChannel) {
            return interaction.reply({
                embeds: [
                    new EmbedBuilder()
                        .setColor(COLOR_ERROR)
                        .setDescription(`Tienes que estar en un canal de voz para ejecutar el comando 🤨`)
                ],
                ephemeral: true
            })
        }

        await interaction.deferReply({ ephemeral: true })

        try {
            switch (subcommand) {
                case 'play': //Subcommand
                    const songPlay = interaction.options.getString('query')
                    playFunction(interaction, player, queue, userVoiceChannel, channel, songPlay, 'auto')
                    break
                case 'quicksearch': //Subcommand
                    const songQuickplay = interaction.options.getString('query')
                    quickPlayFunction(interaction, player, queue, userVoiceChannel, channel, songQuickplay)
                    break
                case 'stop': //Subcommand
                    stopFunction(interaction, queue, userVoiceChannel)
                    break
                case 'control': //Subcommand
                    controlFunction(interaction, queue, userVoiceChannel)
                    break
                case 'queue': //Subcommand
                    queueFunction(interaction, userVoiceChannel)
                    break
                case 'volume': //Subcommand
                    const desiredVolume = interaction.options.getNumber('percentage') ?? 50
                    volumeFunction(interaction, queue, userVoiceChannel, desiredVolume)
                    break
                case 'clear': //Subcommand
                    clearFunction(interaction, queue, userVoiceChannel)
                    break
                case 'loop': //Subcommand
                    const loopType = interaction.options.getString('type') ?? 'song'
                    loopFunction(interaction, queue, userVoiceChannel, loopType)
                    break
                default:
                    interaction.editReply({
                        embeds: [
                            new EmbedBuilder()
                                .setColor(COLOR_ERROR)
                                .setDescription(`Comando no reconocido 🤨`)
                        ],
                        ephemeral: true
                    })
            }
        } catch (error) {
            console.log(`Error al ejecutar el subcomando de música: ${error}`)
            return interaction.editReply({
                embeds: [
                    new EmbedBuilder()
                        .setColor(COLOR_ERROR)
                        .setDescription(`❌ Error al reproducir: ${error.message || 'Error desconocido'}`)
                ]
                , ephemeral: true
            })
        }
    }
}  