
import { Client, Events, TextChannel } from 'discord.js';
import type { Event } from './index.js';

const mapCache: {map: Map<string,string> | null } = { map: null }
export default {
	name: Events.MessageCreate,
	async execute(message) {

		if(message.author.bot) return 

		if(mapCache.map == null) {
			mapCache.map = await getNameToIdMap(message.client)
		}
		const map = mapCache.map


		pingParticipants(
			message.client,
			"Grupo 3 acuda a recepcion",
			[
				map.get("gamu_was_taken"),
				map.get("Hack Buddy"),
				map.get("pepe"),
				map.get("luis"),
			].filter(e => e != undefined)
		)

		console.log(`The userid asked is: ${map.get(message.content)}`)

	},
} satisfies Event<Events.MessageCreate>;

async function getNameToIdMap(client: Client) {
	const guild = await client.guilds.fetch(process.env.DISCORD_GUILD_ID!)
	const members = await guild.members.fetch()

	const map = new Map<string, string>(
		members?.map(member => [member.user.username, member.user.id])
	)

	return map
}

async function pingParticipants(client: Client, message: string, participantIds: string[]) {

	const channel = await client.channels.fetch(process.env.DISCORD_CHANNEL_ID!) as TextChannel

	channel.send(`${message}\n${participantIds.map(p => `- <@${p}>`).join("\n")}`)
	
}
