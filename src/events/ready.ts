import { Events } from 'discord.js';
import type { Event } from './index.js';

export default {
	name: Events.ClientReady,
	once: true,
	async execute(client) {
		const guilds = await client.guilds.fetch()
		console.log(`Ready! Logged in as ${client.user.tag}`);

		guilds.forEach(guild => console.log(`${guild.name}`))
	},
} satisfies Event<Events.ClientReady>;


