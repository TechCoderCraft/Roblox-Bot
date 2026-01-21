const { Client,Events, GatewayIntentBits } = require('discord.js');
const config = require("../../configure.json").config
require("dotenv").config()
// Create a new client
const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.MessageContent
    ]
});

client.on(Events.InteractionCreate, async (interaction) => {
    if(interaction.isCommand() && interaction.commandName === "ping")
    
        await interaction.reply({content: "The bot is online", ephemeral: true})

        sendAnnouncement();
})


// When the bot is ready
client.once(Events.ClientReady, () => {
    console.log(`Logged in as ${client.user.tag}`);
    require("../utils/deploySlashCommand")
    updateMemeberCount()
});


const Roblox = require("noblox.js")

setInterval(async() => {
   updateMemeberCount()

}, 20000); 


async function updateMemeberCount() {
    
    const channelID = config.GroupMemberCount.ChannelID
    const channelName = config.GroupMemberCount.ChannelName
    const Enabled = config.GroupMemberCount.Enabled
    await Roblox.setCookie(process.env.RobloxCookie)
    
    if(Enabled === false) return

    const Community = await Roblox.getGroup(process.env.GroupID)
    const memberCount = Community.memberCount
    const channel = await client.channels.fetch(channelID).catch(err => {null})

    if(channel) {
        await channel.setName(`${channelName}: ${memberCount}`)
    }
    
}



async function updateGroupFundCount() {
       const channelID = config.GroupFundsCount.ChannelID
    const channelName = config.GroupFundsCount.ChannelName
    const Enabled = config.GroupFundsCount.Enabled
    await Roblox.setCookie(process.env.RobloxCookie)

    const funds = await Roblox.getGroupFunds(process.env.GroupID)
   
      if(Enabled === false) return

   
    const channel = await client.channels.fetch(channelID).catch(err => {null})

    if(channel) {
        await channel.setName(`${channelName}: ${funds}`)
    }
}



setInterval(() => {
    updateGroupFundCount()
}, 20000);


client.login(process.env.AppToken)




