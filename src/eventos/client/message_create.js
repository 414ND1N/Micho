const { Events } = require('discord.js')
const { RESPUESTA_DM } = require('@/config')
const api_key = process.env.OPENAI_API_KEY
const behavior = process.env.OPENAI_BOT_BEHAVIOR

module.exports = {
    name: Events.MessageCreate,
    async execute(message) {

        if (message.author.bot) return //Si el es bot no hacer nada

        if (message.channel.type == 1){ // DM Channel
            // Mensaje enviado por un usuario al bot por DM
            console.log(`DM: ${message.content}`.yellow)
    
            // Responder al mensaje
            await message.channel.sendTyping()
            return message.reply(RESPUESTA_DM)
        }

        if (api_key && behavior && message.channel.type == 0) { // Si hay api_key y behavior y el mensaje es en un canal de texto
            const handleOpenaiChat = require('@/functions/chat_ai/handle_openai_chat')
            return handleOpenaiChat(message, api_key, behavior)
        }


    }
}


