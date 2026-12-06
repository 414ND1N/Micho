const Database = require('better-sqlite3')
const path = require('path')

const dbPath = path.resolve(__dirname, '../../data/bot.db')
let db

class DatabaseConnection {
    static initialize() {
        db = new Database(dbPath)
        db.pragma('journal_mode = WAL')
        
        // Crear tablas si no existen
        this.createTables()
        return db
    }

    static createTables() {
        // Tabla Channels
        db.exec(`
            CREATE TABLE IF NOT EXISTS Channels (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                channel_id TEXT,
                guild_id TEXT NOT NULL,
                key TEXT NOT NULL
            )
        `)

        // Tabla Roles
        db.exec(`
            CREATE TABLE IF NOT EXISTS Roles (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                rol_id TEXT NOT NULL,
                guild_id TEXT NOT NULL,
                key TEXT NOT NULL
            )
        `)

        // Contadores diarios de solicitudes de IA, uno por usuario y tipo de chat
        db.exec(`
            CREATE TABLE IF NOT EXISTS AiDailyUsage (
                user_id TEXT NOT NULL,
                scope TEXT NOT NULL CHECK (scope IN ('dm', 'guild')),
                usage_date TEXT NOT NULL,
                request_count INTEGER NOT NULL CHECK (request_count > 0),
                limit_notified INTEGER NOT NULL DEFAULT 0 CHECK (limit_notified IN (0, 1)),
                PRIMARY KEY (user_id, scope)
            )
        `)
    }

    static getDatabase() {
        if (!db) {
            this.initialize()
        }
        return db
    }
}

module.exports = DatabaseConnection
