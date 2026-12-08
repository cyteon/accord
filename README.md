# Accord

A discord clone currently featuring a friend list and dms (no servers yet).
The gateway is a bun webserver, recievining events form the backend over redis and sending it to the client via websockets.

## Features

- Friends
- DMs (realtime)

## Hosting yourself

1. Clone repo

```bash
$ git clone https://github.com/cyteon/accord
```

2. Move `gateway/.env.example` to `gateway/.env` and `site/.env.example` to `site/.env`

3. Run the gateway with `bun .` and the site with `bun dev` in the respective folders
