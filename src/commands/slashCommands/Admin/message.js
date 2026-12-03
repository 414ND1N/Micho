const { Locale } = require('discord.js')
const { SlashCommandBuilder, PermissionFlagsBits, EmbedBuilder } = require('discord.js')
const { ChatInputCommandInteraction } = require('discord.js');
const { COLOR, BOT_NAME } = require('@/config')

module.exports = {
    CMD: new SlashCommandBuilder()
        .setName("message")
        .setNameLocalizations({
            [Locale.SpanishES]: "mensaje",
            [Locale.SpanishLATAM]: "mensaje"
        })
        .setDescription(`${BOT_NAME} will say the text you tell him`)
        .setDescriptionLocalizations({
            [Locale.SpanishES]: `${BOT_NAME} dirá el texto que le digas`,
            [Locale.SpanishLATAM]: `${BOT_NAME} dirá el texto que le digas`
        })
        .setDefaultMemberPermissions(PermissionFlagsBits.Administrator)
        .addSubcommand(subcommand =>
            subcommand.setName("channel")
            .setNameLocalizations({
                [Locale.SpanishES]: "canal",
                [Locale.SpanishLATAM]: "canal"
            })
            .setDescription("Channel where you want to say")
            .setDescriptionLocalizations({
                [Locale.SpanishES]: 'Canal donde deseas que diga',
                [Locale.SpanishLATAM]: 'Canal donde deseas que diga'
            })
            .addStringOption(option =>
                option.setName("text")
                .setNameLocalizations({
                    [Locale.SpanishES]: "texto",
                    [Locale.SpanishLATAM]: "texto"
                })
                    .setDescription("Text you want to say")
                    .setDescriptionLocalizations({
                        [Locale.SpanishES]: 'Texto que deseas que diga',
                        [Locale.SpanishLATAM]: 'Texto que deseas que diga'
                    })
                    .setRequired(true)
            )
            .addChannelOption(option =>
                option.setName("channel")
                .setNameLocalizations({
                    [Locale.SpanishES]: "canal",
                    [Locale.SpanishLATAM]: "canal"
                })
                    .setDescription("Channel where you want to say")
                    .setDescriptionLocalizations({
                        [Locale.SpanishES]: 'Canal donde deseas que diga',
                        [Locale.SpanishLATAM]: 'Canal donde deseas que diga'
                    })
            )
        )
        .addSubcommand(subcommand =>
            subcommand.setName("direct")
            .setNameLocalizations({
                [Locale.SpanishES]: "directo",
                [Locale.SpanishLATAM]: "directo"
            })
            .setDescription("Direct message to the user")
            .setDescriptionLocalizations({
                [Locale.SpanishES]: 'Mensaje directo al usuario',
                [Locale.SpanishLATAM]: 'Mensaje directo al usuario'
            })
            .addUserOption(option =>
                option.setName("user")
                .setNameLocalizations({
                    [Locale.SpanishES]: "usuario",
                    [Locale.SpanishLATAM]: "usuario"
                })
                    .setDescription("User to whom you want to send the message")
                    .setDescriptionLocalizations({
                        [Locale.SpanishES]: 'Usuario al que deseas enviar el mensaje',
                        [Locale.SpanishLATAM]: 'Usuario al que deseas enviar el mensaje'
                    })
                    .setRequired(true)
            )
            .addStringOption(option =>
                option.setName("text")
                .setNameLocalizations({
                    [Locale.SpanishES]: "texto",
                    [Locale.SpanishLATAM]: "texto"
                })
                    .setDescription("Text you want to say")
                    .setDescriptionLocalizations({
                        [Locale.SpanishES]: 'Texto que deseas que diga',
                        [Locale.SpanishLATAM]: 'Texto que deseas que diga'
                    })
                    .setRequired(true)
            )
        )
        ,
    /**
    * @param {ChatInputCommandInteraction} interaction
    */
    async execute(interaction){

        const text = interaction.options.getString("text")
        switch(interaction.options.getSubcommand()){
            case "channel":
                await interaction.deferReply()

                const channel = interaction.options.getChannel("channel") || interaction.channel

                await channel.sendTyping()
                channel.send(text)

                return await interaction.deleteReply()
            case "direct":

                const user = interaction.options.getUser('user')
                
                if(!user) return interaction.reply("No se encontró destinario, vuelve a intentarlo")

                user.send(text)

                return interaction.reply({
                    embeds: [
                        new EmbedBuilder()
                            .setTitle(`Mensaje directo a ${user.username}`)
                            .setDescription(`Se ha enviado el mensaje:\n> ${text}`)
                            .setThumbnail(user.displayAvatarURL({ dynamic: true }))
                            .setColor(COLOR)
                            .setTimestamp()
                    ],
                    ephemeral: true
                })
            default:
                return interaction.reply("Opción no encontrada")
        }

    }
} 