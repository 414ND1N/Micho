const { Locale } = require('discord.js')
const {SlashCommandBuilder, EmbedBuilder, PermissionFlagsBits} = require('discord.js')
const { COLOR } = require('@/config')

module.exports = {
    CMD: new SlashCommandBuilder()
        .setName("reload")
        .setNameLocalizations({
            [Locale.SpanishES]: "recargar",
            [Locale.SpanishLATAM]: "recargar"
        })
        .setDescription("Reload bot files")
        .setDescriptionLocalizations({
            [Locale.SpanishES]: "Recarga los archivos del bot",
            [Locale.SpanishLATAM]: "Recarga los archivos del bot"
        })
        .addStringOption(option =>
            option.setName("module")
            .setNameLocalizations({
                [Locale.SpanishES]: "modulo",
                [Locale.SpanishLATAM]: "modulo"
            })
                .setDescription("Module to reload")
                .setDescriptionLocalizations({
                    [Locale.SpanishES]: "Módulo a recargar",
                    [Locale.SpanishLATAM]: "Módulo a recargar"
                })
                .addChoices(
                    {name: "Comandos", value:"commands"},
                    {name: "Eventos", value:"events"},
                    {name: "Handlers", value:"handlers"},
                )
        )
        .setDefaultMemberPermissions(PermissionFlagsBits.Administrator),

    async execute(interaction){
        
        const { client } = interaction
        let args = interaction.options.getString("module")
        let opcion = "Comandos, Eventos y Handlers"

        await interaction.deferReply() // Defer para respuestas de más de 3 segundos

        try{
            switch(args?.toLowerCase()){
                case "commands":{
                    opcion = "Comandos"
                    await client.loadCommands()
                }
                    break
                case "events":{
                    opcion = "Eventos"
                    await client.loadEvents()
                }
                    break
                case "handlers":{
                    opcion = "Handlers"
                    await client.loadHandlers()
                }
                    break
                default:{
                    await client.loadHandlers()
                    await client.loadEvents()
                    await client.loadCommands()
                }   
                    break
            }
            interaction.editReply({
                embeds: [
                    new EmbedBuilder()
                    .addFields({name: `✅ ${opcion} recargados`, value:`> *Okay!*`})
                    .setColor(COLOR)
                ],
                ephemeral: true
            })
            console.log(`✅ ${opcion} recargados\n`.yellow)
        }catch(e){
            interaction.editReply({
                content: `**Ha ocurrido un error al recargar el bot**\nMira la consola para mas detalle :P`,
                ephemeral: true
            })
            console.log(e)
        }
    }
} 