
const { ActionRowBuilder, ButtonBuilder, ButtonStyle } = require('discord.js');

module.exports = {
    name: 'ticketpanel',
    description: 'Create ticket panel',
    async execute(message) {

        const row = new ActionRowBuilder()
            .addComponents(
                new ButtonBuilder()
                .setCustomId('create_ticket')
                .setLabel('Open Ticket')
                .setStyle(ButtonStyle.Primary)
            );

        await message.channel.send({
            content: 'Press the button to open a support ticket',
            components: [row]
        });

    }
}
