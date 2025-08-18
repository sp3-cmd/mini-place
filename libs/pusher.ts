import Pusher from "pusher-js";

export const pusherClient = new Pusher(process.env.PUSHER_API_KEY, {cluster: 'sa1'});
