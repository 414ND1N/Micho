const { Locale } = require('discord.js')
const { SlashCommandBuilder, EmbedBuilder } = require('discord.js')
const buttonPagination = require('@/utils/button_pagination')
const axios = require('axios')
const { COLOR_ERROR } = require('@/config')

module.exports = {
    cooldown: 10,
    CMD: new SlashCommandBuilder()
        .setName("amiibo")
        .setNameLocalizations({
            [Locale.SpanishES]: "amiibo",
            [Locale.SpanishLATAM]: "amiibo"
        })
        .setDescription("Show amiibo information")
        .setDescriptionLocalizations({
            [Locale.SpanishES]: "Mostrar información de amiibos",
            [Locale.SpanishLATAM]: "Mostrar información de amiibos"
        })
        .addStringOption(option =>
            option.setName("character")
            .setNameLocalizations({
                [Locale.SpanishES]: "personaje",
                [Locale.SpanishLATAM]: "personaje"
            })
                .setDescription("Character to search for amiibos 🔍")
                .setDescriptionLocalizations({
                    [Locale.SpanishES]: 'Personaje a buscar amiibos 🔍',
                    [Locale.SpanishLATAM]: 'Personaje a buscar amiibos 🔍'
                })
                .setRequired(true)
        ),
    async execute(interaction) {

        try {
            //Uso de la API amiiboapi.org

            const character = interaction.options.getString("character")
            const url_api = `https://amiiboapi.org/api/amiibo/?character=${encodeURIComponent(character)}`
            let response = null

            //Verificar si existe el amiibo
            try {
                await interaction.channel.sendTyping()
                await interaction.deferReply()
                response = await axios.get(url_api)
            } catch (error) {
                return interaction.editReply({
                    embeds: [
                        new EmbedBuilder()
                            .setColor(COLOR_ERROR)
                            .setDescription(`No se encontró ningún amiibo de \`${character}\``)
                    ],
                    ephemeral: true
                })
            }
            
            const amiibos = response.data.amiibo

            if (amiibos.length === 0) {
                return interaction.reply({
                    embeds: [
                        new EmbedBuilder()
                            .setColor(COLOR_ERROR)
                            .setDescription(`No se encontró ningún amiibo de \`${character}\``)
                    ],
                    ephemeral: true
                })
            }

            //Páginas
            var embeds = []

            amiibos.forEach(async amiibo => {
                //Agregar pagina al array embeds
                embeds.push(
                    new EmbedBuilder()
                        .setTitle(`Amiibo | \`${amiibo.name}\``)
                        .setImage(amiibo.imgwebp)
                        .addFields(
                            { name: `Serie`, value: `\`${amiibo.amiiboSeries}\``, inline: true},
                            { name: `Videojuego`, value: `\`${amiibo.gameSeries}\``, inline: true},
                            { name: `Tipo`, value: `\`${amiibo.type}\``, inline: true },
                            { name: 'EU', value: `\`${amiibo.release.eu??'s/d'}\``, inline: true},
                            { name: 'JP', value: ` \`${amiibo.release.jp??'s/d'}\``, inline: true},
                            { name: 'NA', value: ` \`${amiibo.release.na??'s/d'}\``, inline: true},
                        )
                        .setColor("Random")
                )
            })
            
            
            await buttonPagination(interaction, embeds, 80_000, false)
        } catch (error) {
            console.error(error)
            return interaction.editReply({
                embeds: [
                    new EmbedBuilder()
                        .setColor(COLOR_ERROR)
                        .setDescription(`Ocurrió un error al mostrar la información de amiibos`)
                ]
                , ephemeral: true
            })
        }
    }
}