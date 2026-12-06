const Database = require('@/database/db')

class AIUsage {
    static findAll(scope) {
        if (scope && !['dm', 'guild'].includes(scope)) {
            throw new TypeError('El tipo de chat debe ser dm o guild.')
        }

        const db = Database.getDatabase()
        const query = scope
            ? db.prepare(`
                SELECT user_id, scope, usage_date, request_count, limit_notified
                FROM AiDailyUsage
                WHERE scope = ?
                ORDER BY usage_date DESC, user_id
            `)
            : db.prepare(`
                SELECT user_id, scope, usage_date, request_count, limit_notified
                FROM AiDailyUsage
                ORDER BY usage_date DESC, scope, user_id
            `)

        return scope ? query.all(scope) : query.all()
    }

    static setDailyUsage(userId, scope, requestCount) {
        if (!/^\d{17,20}$/.test(userId) || !['dm', 'guild'].includes(scope)) {
            throw new TypeError('Se requiere un ID de Discord válido y un tipo de chat válido.')
        }
        if (!Number.isSafeInteger(requestCount) || requestCount < 0 || requestCount > 2147483647) {
            throw new TypeError('El contador debe ser un entero entre 0 y 2147483647.')
        }

        const db = Database.getDatabase()
        if (requestCount === 0) {
            const result = db.prepare(`
                DELETE FROM AiDailyUsage
                WHERE user_id = ? AND scope = ?
            `).run(userId, scope)

            return { updated: result.changes > 0, reset: true }
        }

        const usageDate = new Date().toISOString().slice(0, 10)
        const result = db.prepare(`
            UPDATE AiDailyUsage
            SET usage_date = ?, request_count = ?, limit_notified = 0
            WHERE user_id = ? AND scope = ?
        `).run(usageDate, requestCount, userId, scope)

        return { updated: result.changes > 0, reset: false }
    }

    static consumeDailyLimit(userId, scope, limit) {
        if (!userId || !['dm', 'guild'].includes(scope)) {
            throw new TypeError('Se requiere un usuario y un tipo de chat válido.')
        }
        if (!Number.isSafeInteger(limit) || limit < 1) {
            throw new TypeError('El límite diario de IA debe ser un entero positivo.')
        }

        const db = Database.getDatabase()
        const usageDate = new Date().toISOString().slice(0, 10)

        const reserveRequest = db.prepare(`
            INSERT INTO AiDailyUsage (user_id, scope, usage_date, request_count, limit_notified)
            VALUES (?, ?, ?, 1, 0)
            ON CONFLICT (user_id, scope) DO UPDATE SET
                usage_date = excluded.usage_date,
                request_count = CASE
                    WHEN AiDailyUsage.usage_date = excluded.usage_date
                    THEN AiDailyUsage.request_count + 1
                    ELSE 1
                END,
                limit_notified = CASE
                    WHEN AiDailyUsage.usage_date = excluded.usage_date
                    THEN AiDailyUsage.limit_notified
                    ELSE 0
                END
            WHERE AiDailyUsage.usage_date <> excluded.usage_date
                OR AiDailyUsage.request_count < ?
            RETURNING request_count
        `)

        const notifyLimit = db.prepare(`
            UPDATE AiDailyUsage
            SET limit_notified = 1
            WHERE user_id = ?
                AND scope = ?
                AND usage_date = ?
                AND request_count >= ?
                AND limit_notified = 0
            RETURNING limit_notified
        `)

        return db.transaction(() => {
            const reservation = reserveRequest.get(userId, scope, usageDate, limit)
            if (reservation) {
                return {
                    allowed: true,
                    used: reservation.request_count,
                    shouldNotify: false
                }
            }

            return {
                allowed: false,
                used: limit,
                shouldNotify: Boolean(notifyLimit.get(userId, scope, usageDate, limit))
            }
        })()
    }
}

module.exports = AIUsage
