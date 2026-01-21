const { REST, Routes, SlashCommandBuilder } = require("discord.js")
require("dotenv").config()
const ClientID = process.env.ClientID
const ServerID = process.env.DiscordServerID
const AppToken = process.env.AppToken

const rest = new REST().setToken(AppToken)


const slashRegister = async () => {

    try {
        await rest.put(Routes.applicationGuildCommands(ClientID, ServerID), {
            body: [
                new SlashCommandBuilder()
                .setName("ping")
                .setDescription("Test Command")
                .toJSON()
            ]
        })
    } catch(error) {
        console.log("There was an issue register slash command")
        console.error(error)
    }
}

slashRegister()