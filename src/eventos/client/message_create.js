const { Events, ChannelType } = require('discord.js')
const { RESPUESTA_DM } = require('@/config')
const handleAIChat = require('@/functions/chat_ai/handle_openai_chat')

const replyWithAI = async (message, aiConfig) => {
    try {
        return await handleAIChat(message, aiConfig)
    } catch (error) {
        console.error('Error al procesar el mensaje con IA:', error.message)
        return message.reply('Lo siento, no puedo responder en este momento')
            .catch(replyError => {
                console.error('No se pudo enviar el mensaje de error de IA:', replyError.message)
            })
    }
}

module.exports = {
    name: Events.MessageCreate,
    async execute(message) {
        if (message.author.bot) return

        const provider = (process.env.AI_PROVIDER || 'openai').trim().toLowerCase()
        const apiKey = process.env.AI_API_KEY
        const behavior = process.env.AI_BOT_BEHAVIOR
        const aiConfig = {
            apiKey,
            behavior,
            provider,
            model: process.env.AI_MODEL,
            ignorePrefix: process.env.AI_IGNORE_PREFIX ?? '!!',
            dailyLimits: {
                dm: process.env.AI_DM_DAILY_LIMIT,
                guild: process.env.AI_CHAT_DAILY_LIMIT
            }
        }
        const aiEnabled = Boolean(apiKey && behavior)

        if (message.channel.type === ChannelType.DM) {
            if (aiEnabled) {
                return replyWithAI(message, aiConfig)
            }

            await message.channel.sendTyping()
            return message.reply(RESPUESTA_DM)
        }

        if (message.inGuild() && aiEnabled) {
            return replyWithAI(message, aiConfig)
        }
    }
}


