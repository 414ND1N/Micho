const { SlashCommandBuilder, EmbedBuilder, Locale } = require('discord.js')
const { ModalBuilder, TextInputBuilder, TextInputStyle, LabelBuilder } = require('discord.js')
const { ErrorEmbed } = require('@/utils/predifined_components')
const axios = require('axios')
const { COLOR, COLOR_ERROR } = require('@/config')
const { PEEPO_DOUBT } = require('@/images')

const getLocalizedValue = (values, languages = ['es', 'en', 'ja']) => {
    if (!values || typeof values !== 'object') return null

    for (const language of languages) {
        if (typeof values[language] === 'string' && values[language].trim()) {
            return values[language]
        }
    }

    return Object.values(values).find(value => typeof value === 'string' && value.trim()) ?? null
}

const truncate = (value, maxLength) => (
    value.length > maxLength ? `${value.slice(0, maxLength - 3)}...` : value
)

module.exports = {
    CMD: new SlashCommandBuilder()
        .setName("anime")
        .setNameLocalizations({
            [Locale.SpanishES]: "anime",
            [Locale.SpanishLATAM]: "anime"
        })
        .setDescription("Obtain information about an anime")
        .setDescriptionLocalizations({
            [Locale.SpanishES]: "Obtén información sobre un anime",
            [Locale.SpanishLATAM]: "Obtén información sobre un anime"
        })
        // Quitar
        .addSubcommandGroup(group =>
            group.setName("manga")
                .setNameLocalizations({
                    [Locale.SpanishES]: "manga",
                    [Locale.SpanishLATAM]: "manga"
                })
                .setDescription("Obtain information about a manga from MangaDex.")
                .setDescriptionLocalizations({
                    [Locale.SpanishES]: "Obtén información sobre un manga desde MangaDex.",
                    [Locale.SpanishLATAM]: "Obtén información sobre un manga desde MangaDex."
                })

                .addSubcommand(subcommand =>
                    subcommand.setName("search")
                        .setNameLocalizations({
                            [Locale.SpanishES]: "buscar",
                            [Locale.SpanishLATAM]: "buscar"
                        })
                        .setDescription("Search for a manga by title.")
                        .setDescriptionLocalizations({
                            [Locale.SpanishES]: "Busca un manga por título.",
                            [Locale.SpanishLATAM]: "Busca un manga por título."
                        })
                )
        ),


    async execute(interaction) {

        switch (interaction.options.getSubcommandGroup()) {
            case "manga":
                switch (interaction.options.getSubcommand()) {
                    case "search":
                        const customModalId = `mangaModal-${interaction.user.id}`

                        const searchInputModal = new ModalBuilder()
                            .setTitle('Manga')
                            .setCustomId(customModalId)

                        searchInputModal.addLabelComponents(
                            new LabelBuilder()
                                .setLabel('Nombre del manga')
                                .setTextInputComponent(
                                    new TextInputBuilder()
                                        .setCustomId('mangaInput')
                                        .setMaxLength(50)
                                        .setMinLength(3)
                                        .setRequired(true)
                                        .setPlaceholder('Ingrese el nombre del manga')
                                        .setStyle(TextInputStyle.Short)
                                        .setValue('Naruto')
                                )
                        )
                        await interaction.showModal(searchInputModal)

                        const filter = modalInteraction => (
                            modalInteraction.customId === customModalId &&
                            modalInteraction.user.id === interaction.user.id
                        )

                        return interaction
                            .awaitModalSubmit({ filter, time: 20_000 })
                            .then(async (modalInteraction) => {
                                const searchTitle = modalInteraction.fields.getTextInputValue('mangaInput')
                                const response = await axios.get('https://api.mangadex.org/manga', {
                                    params: {
                                        title: searchTitle,
                                        limit: 1,
                                        includes: ['cover_art']
                                    }
                                })

                                const manga = response.data.data[0]
                                if (!manga) {
                                    return modalInteraction.reply({
                                        embeds: [
                                            new EmbedBuilder()
                                                .setColor(COLOR_ERROR)
                                                .setDescription(`No se encontró ningún manga con el nombre\n\`${searchTitle}\``)
                                                .setThumbnail(PEEPO_DOUBT)
                                        ]
                                    })
                                }
                                const { id, attributes, relationships = [] } = manga
                                const title = getLocalizedValue(attributes.title) ?? 'Título desconocido'
                                const altTitles = [...new Set(
                                    (attributes.altTitles ?? [])
                                        .map(alternateTitle => getLocalizedValue(alternateTitle))
                                        .filter(alternateTitle => (
                                            alternateTitle &&
                                            alternateTitle.toLocaleLowerCase() !== title.toLocaleLowerCase()
                                        ))
                                )]
                                const alternateTitles = altTitles.length > 0
                                    ? truncate(altTitles.join('\n'), 1024)
                                    : 'No hay títulos alternativos disponibles.'
                                const description = getLocalizedValue(attributes.description)
                                const tags = attributes.tags ?? []
                                const genres = tags
                                    .filter(tag => tag.attributes.group === 'genre')
                                    .map(tag => getLocalizedValue(tag.attributes.name))
                                    .filter(Boolean)
                                const themes = tags
                                    .filter(tag => tag.attributes.group === 'theme')
                                    .map(tag => getLocalizedValue(tag.attributes.name))
                                    .filter(Boolean)
                                const cover = relationships.find(relationship => (
                                    relationship.type === 'cover_art' && relationship.attributes?.fileName
                                ))
                                const statusLabels = {
                                    ongoing: 'En publicación',
                                    completed: 'Finalizado',
                                    hiatus: 'En pausa',
                                    cancelled: 'Cancelado'
                                }
                                const demographicLabels = {
                                    shounen: 'Shounen',
                                    shoujo: 'Shoujo',
                                    seinen: 'Seinen',
                                    josei: 'Josei'
                                }
                                const contentRatingLabels = {
                                    safe: 'Apto para todo público',
                                    suggestive: 'Contenido sugerente',
                                    erotica: 'Erótico',
                                    pornographic: 'Pornográfico'
                                }
                                const lastVolumes = attributes.lastVolume || 'Sin dato'
                                const lastChapter = attributes.lastChapter || 'Sin dato'
                                const embed = new EmbedBuilder()
                                    .setTitle(truncate(`Manga | ${title}`, 256))
                                    .setURL(`https://mangadex.org/title/${id}`)
                                    .setDescription(
                                        description
                                            ? truncate(description, 1000)
                                            : 'No hay sinopsis disponible.'
                                    )
                                    .addFields(
                                        {
                                            name: 'Títulos alternativos',
                                            value: alternateTitles
                                        },
                                        {
                                            name: 'Estado',
                                            value: statusLabels[attributes.status] ?? attributes.status ?? 'Sin dato',
                                            inline: true
                                        },
                                        {
                                            name: 'Año',
                                            value: String(attributes.year ?? 'Sin dato'),
                                            inline: true
                                        },
                                        {
                                            name: 'Demografía',
                                            value: demographicLabels[attributes.publicationDemographic] ??
                                                attributes.publicationDemographic ??
                                                'Sin dato',
                                            inline: true
                                        },
                                        {
                                            name: 'Idioma original',
                                            value: attributes.originalLanguage ?? 'Sin dato',
                                            inline: true
                                        },
                                        {
                                            name: 'Último volumen',
                                            value: lastVolumes,
                                            inline: true
                                        },
                                        {
                                            name: 'Último capítulo',
                                            value: lastChapter,
                                            inline: true
                                        },
                                        {
                                            name: 'Clasificación',
                                            value: contentRatingLabels[attributes.contentRating] ??
                                                attributes.contentRating ??
                                                'Sin dato',
                                            inline: true
                                        },
                                        {
                                            name: 'Géneros',
                                            value: genres.length > 0 ? truncate(genres.join(', '), 1024) : 'Sin datos',
                                            inline: true
                                        },
                                        {
                                            name: 'Temas',
                                            value: themes.length > 0 ? truncate(themes.join(', '), 1024) : 'Sin datos',
                                            inline: true
                                        }
                                    )
                                    .setColor(COLOR)
                                    .setFooter({ text: 'Información proporcionada por MangaDex' })

                                if (cover) {
                                    embed.setThumbnail(
                                        `https://uploads.mangadex.org/covers/${id}/${cover.attributes.fileName}.256.jpg`
                                    )
                                }

                                await modalInteraction.reply({ embeds: [embed] })
                            })
                            .catch(async (error) => {
                                console.error('Error al consultar MangaDex:', error)
                                await interaction.followUp({
                                    embeds: [await ErrorEmbed('No se pudo consultar MangaDex. Inténtalo de nuevo más tarde.')],
                                    ephemeral: true
                                })
                            })
                }
        }

        return interaction.reply({
            embeds: [
                new EmbedBuilder()
                    .setColor(COLOR_ERROR)
                    .setDescription("No se ha implementado la funcionalidad solicitada.")
            ],
            ephemeral: true
        })




    }
}