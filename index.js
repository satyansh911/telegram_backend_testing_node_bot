const {Telegraf} = require('telegraf');
const axios = require('axios');

const bot = new Telegraf(); //insert your token here
let joey = "How you doin'?";
bot.start((ctx)=> ctx.reply("Welcome to Satyansh's Bot!"));
bot.command('joey', (ctx)=>ctx.reply(joey));
bot.command('story', async function(ctx){
    const response = await axios.get('https://raw.githubusercontent.com/satyansh911/Story/refs/heads/master/chapter1.txt');
    console.log(response.data);
    ctx.reply(response.data);
})
bot.on('sticker', (ctx)=>ctx.reply('🍆'));
bot.launch();