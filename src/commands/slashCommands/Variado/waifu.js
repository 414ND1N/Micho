const { Locale } = require('discord.js')
const {SlashCommandBuilder, EmbedBuilder, ChatInputCommandInteraction} = require('discord.js')
const axios = require('axios')
const { COLOR } = require('@/config')
const { PEEPO_SUSPICIOUS } = require('@/images')

module.exports = {
    CMD: new SlashCommandBuilder()
        .setName("waifu")
        .setNameLocalizations({
            [Locale.SpanishES]: "waifu",
            [Locale.SpanishLATAM]: "waifu"
        })
        .setDescription("Random waifu photo")
        .setDescriptionLocalizations({
            [Locale.SpanishES]: "Imagen aleatoria de una mona china",
            [Locale.SpanishLATAM]: "Imagen aleatoria de una mona china"
        })
        .addSubcommand(subcommand =>
            subcommand.setName('sfw')
                .setNameLocalizations({
                    [Locale.SpanishES]: 'sfw',
                    [Locale.SpanishLATAM]: 'sfw'
                })
                .setDescription("SFW (Safe For Work) image")
                .setDescriptionLocalizations({
                    [Locale.SpanishES]: 'Imagen SFW (Safe For Work)',
                    [Locale.SpanishLATAM]: 'Imagen SFW (Safe For Work)'
                })
                .addStringOption(option =>
                    option.setName("category")
                    .setNameLocalizations({
                        [Locale.SpanishES]: 'categoria',
                        [Locale.SpanishLATAM]: 'categoria'
                    })
                        .setDescription('Image category')
                        .setDescriptionLocalizations({
                            [Locale.SpanishES]: 'Categoría de la imagen',
                            [Locale.SpanishLATAM]: 'Categoría de la imagen'
                        })
                        .addChoices(
                            { name: 'Waifu', value: 'waifu' },
                            { name: 'Gato', value: 'neko' },
                            { name: 'Bully', value: 'bully' },
                            { name: 'Acaricia', value: 'cuddle' },
                            { name: 'Lloro', value: 'cry' },
                            { name: 'Abrazo', value: 'hug' },
                            { name: 'Beso', value: 'kiss' },
                            { name: 'Palmada', value: 'pat' },
                            { name: 'Lamer', value: 'lick' },
                            { name: 'Lanzar', value: 'yeet' },
                            { name: 'Sonrojar', value: 'blush' },
                            { name: 'Sonreir', value: 'smile' },
                            { name: 'Saludar', value: 'wave' },
                            { name: 'Esos cinco', value: 'highfive' },
                            { name: 'Agarrar manos', value: 'handhold' },
                            { name: 'Comiendo', value: 'nom' },
                            { name: 'Morder', value: 'bite' },
                            { name: 'Bofetada', value: 'slap' },
                            { name: 'Guiñar', value: 'wink' },
                            { name: 'Bailar', value: 'dance' },
                            { name: 'Perturbado', value: 'cringe' }
                        )
                    .setRequired(true)
                )
        )
        .addSubcommand(subcommand =>
            subcommand.setName('nsfw')
                .setNameLocalizations({
                    [Locale.SpanishES]: 'nsfw',
                    [Locale.SpanishLATAM]: 'nsfw'
                })
                .setDescription("NSFW (Not Safe For Work) image")
                .setDescriptionLocalizations({
                    [Locale.SpanishES]: 'Imagen NSFW (Not Safe For Work)',
                    [Locale.SpanishLATAM]: 'Imagen NSFW (Not Safe For Work)'
                })
                .addStringOption(option =>
                    option.setName("category")
                    .setNameLocalizations({
                        [Locale.SpanishES]: 'categoria',
                        [Locale.SpanishLATAM]: 'categoria'
                    })
                        .setDescription('Image category')
                        .setDescriptionLocalizations({
                            [Locale.SpanishES]: 'Categoría de la imagen',
                            [Locale.SpanishLATAM]: 'Categoría de la imagen'
                        })
                        .addChoices(
                            { name: 'Waifu', value: 'waifu' },
                            { name: 'Gato', value: 'neko' }
                        )
                    .setRequired(true)
                )
        )
        ,
    /**
    * @param {ChatInputCommandInteraction} interaction
    */
    async execute(interaction){
        
        const sub_command = interaction.options.getSubcommand() // Tipo de la imagen (SFW o NSFW)
        const categoria = interaction.options.getString('category') // Categoría de la imagen

        if(sub_command == "nsfw" && !interaction.channel.nsfw){
            return interaction.reply({ 
                embeds: [
                    new EmbedBuilder()
                        .setTitle(`Comando no disponible 🤐`)
                        .setDescription(`Este comando solo está disponible en canales NSFW`)
                        .setColor(COLOR)
                        .setTimestamp()
                        .setThumbnail(PEEPO_SUSPICIOUS)
                ], 
                ephemeral: true 
            })
        }

        await interaction.deferReply() // Defer para respuestas de más de 3 segundos
        
        const url_api = `https://waifu.pics/api/${sub_command}/${categoria}`
        const response = await axios.get(url_api)
        const img_url = response.data.url

        const AUTHOR = interaction.member?.nickname?? interaction.user.username // Si no tiene apodo, se usa el nombre de usuario
    
        return interaction.editReply({
            embeds: [
                new EmbedBuilder()
                    .setTitle(`${AUTHOR} invocó a una mona china 🐵 🇯🇵 `)
                    .setColor(COLOR)
                    .setImage(img_url)
            ]
        })
    }
}