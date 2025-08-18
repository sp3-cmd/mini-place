// sseHub.ts
type Client = {
  id: number;
  controller: ReadableStreamDefaultController;
};

let clients: Client[] = [];
let nextId = 1;

export function addClient(controller: ReadableStreamDefaultController) {
  const client: Client = { id: nextId++, controller };
  clients.push(client);
  return client.id;
}

export function removeClient(id: number) {
  clients = clients.filter(c => c.id !== id);
}

export function broadcastNewMessage(data: any) {
  const payload = `data: ${JSON.stringify(data)}\n\n`;
  const encoder = new TextEncoder();
  const encoded = encoder.encode(payload);

  clients.forEach(client => client.controller.enqueue(encoded));
}
