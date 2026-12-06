const { ChannelType } = require('discord.js')
const OpenAI = require('openai')
const Channels = require('@/schemas/channels')
const AIUsage = require('@/schemas/ai_usage')

const PROVIDERS = {
    openai: {
        model: 'gpt-4o-mini'
    },
    deepseek: {
        baseURL: 'https://api.deepseek.com',
        model: 'deepseek-chat'
    }
}

const parseDailyLimit = (value, envName, defaultLimit) => {
    if (value === undefined || value.trim() === '') return defaultLimit

    const limit = Number(value)
    if (!Number.isSafeInteger(limit) || limit < 1) {
        throw new Error(`${envName} debe ser un entero positivo.`)
    }

    return limit
}

module.exports = async (message, {
    apiKey,
    behavior,
    provider = 'openai',
    model,
    ignorePrefix = '!!',
    dailyLimits = {}
}) => {
    if (message.author.bot) return
    if (ignorePrefix && message.content.startsWith(ignorePrefix)) return

    const inGuild = message.inGuild()
    if (inGuild) {
        const channelData = await Channels.findOne({
            guild_id: message.guildId,
            channel_id: message.channel.id,
            key: 'ai_chat'
        })

        if (!channelData) return
    } else if (message.channel.type !== ChannelType.DM) {
        return
    }

    const selectedProvider = PROVIDERS[provider]
    if (!selectedProvider) {
        throw new Error(`Proveedor de IA no soportado: ${provider}`)
    }
    if (!apiKey || !behavior) {
        throw new Error('Falta configurar la API key o el comportamiento del bot.')
    }

    const scope = inGuild ? 'guild' : 'dm'
    const envName = scope === 'dm' ? 'AI_DM_DAILY_LIMIT' : 'AI_CHAT_DAILY_LIMIT'
    const defaultLimit = scope === 'dm' ? 30 : 100
    const limit = parseDailyLimit(dailyLimits[scope], envName, defaultLimit)
    const usage = AIUsage.consumeDailyLimit(message.author.id, scope, limit)

    if (!usage.allowed) {
        if (!usage.shouldNotify) return

        const chatType = scope === 'dm' ? 'por DM' : 'en este canal'
        return message.reply(
            `Alcanzaste el límite diario de ${limit} mensajes de IA ${chatType}. Se restablece a medianoche UTC.`
        )
    }

    const client = new OpenAI({
        apiKey,
        ...(selectedProvider.baseURL ? { baseURL: selectedProvider.baseURL } : {})
    })

    const conversation = [{ role: 'system', content: behavior }]
    const previousMessages = await message.channel.messages.fetch({ limit: 10 })

    for (const previousMessage of [...previousMessages.values()].reverse()) {
        if (!previousMessage.content.trim()) continue
        if (ignorePrefix && previousMessage.content.startsWith(ignorePrefix)) continue

        if (previousMessage.author.id === message.client.user.id) {
            conversation.push({ role: 'assistant', content: previousMessage.content })
        } else if (previousMessage.author.id === message.author.id) {
            conversation.push({ role: 'user', content: previousMessage.content })
        }
    }

    await message.channel.sendTyping()

    let response
    try {
        response = await client.chat.completions.create({
            model: model || selectedProvider.model,
            messages: conversation
        })
    } catch (error) {
        console.error(`Error de ${provider}:`, error.message)
        return message.reply('Lo siento, no puedo responder en este momento')
    }

    const answer = response.choices[0]?.message?.content
    if (!answer) {
        throw new Error(`El proveedor ${provider} devolvió una respuesta vacía.`)
    }

    return message.reply(answer)
}
