# MICHO | A simple Discord bot

<div align="center">

<a href="https://www.nodejs.org" target="_blank"><img src="https://img.shields.io/badge/-NODE.JS-6DA55F?style=for-the-badge&logo=nodedotjs&logoColor=white"/></a> <a href="https://discord.js.org/#/" target="_blank"><img src="https://img.shields.io/badge/-DISCORD%20JS-5a69ea?style=for-the-badge&logo=discord&logoColor=white"/></a> 

</div>

<div>
  <img width="200" align="left" src="https://i.imgur.com/fw4Oa3n.jpg"/>
  <h1>MICHO</h1>
  <p>
    💬 Bot de discord compatible con los comandos slash, comandos con localizacion (español e inglés) <b>/</b>
  </p>
  <br>
</div>

> 👤 \*Creado por **`414ND1N`**

> 👤 _Basado [**`handler de Dew`**](https://github.com/dewstouh/handler-v14)_

## Requisitos

- [Node.js](https://nodejs.org/es/) v22.2.0 
- [Ffmpeg](https://ffmpeg.org/download.html) v6.0 ó superior

## Funciones

- Sistema de bienvenida
- Anticrash
- Manejo canal de mensajes
- Mensajes privados a usuarios
- Manejo bot
- Comandos context menu
- Sistema de música

## Ejecutar con Docker

### Docker Compose local

1. Copia `Template .env` a `.env` y completa las credenciales del bot y de las APIs.
2. Coloca el archivo `cookies.txt` en la raíz del proyecto si vas a usar música de YouTube.
3. Construye la imagen local y ejecuta el bot:

```bash
docker compose -f docker-compose.yml -f docker-compose.local.yml up -d --build
```

La base de datos SQLite se conserva en `data/bot.db`. Para consultar los logs:

```bash
docker compose logs -f discordbot
```

Para detenerlo:

```bash
docker compose down
```

## Registros necesarios para comandos con schemas

Realizado con los comandos slash de `<registers | registros>`.  

### Roles

* verify: Rol para asignar a los miembros que se unan al servidor, util para configurar permisos basicos de comandos y canales a este rol.

### Canales

* welcome: Canal de bienvenida para nuevos miembros.
* suggestions: Canal para recibir sugerencias de los miembros.
* player_queue: Canal para mostrar la cola de reproducción de música.