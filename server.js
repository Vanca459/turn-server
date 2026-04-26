const turn = require('turn');

const server = turn.createServer({
    port: 3478,
    realm: 'gibi.turn.com',
    auth: true,
    users: {
        'gibi': 'gibi2024'   // логин:пароль для подключения
    },
    debug: true
});

server.start();

console.log('TURN сервер запущен на порту 3478');
console.log('Аутентификация: логин "gibi", пароль "gibi2024"');
