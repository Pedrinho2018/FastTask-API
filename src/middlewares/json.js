export async function json(request, response) {
    const Buffer = [];
    for await (const chunk of request) {
        Buffer.push(chunk);
    }
    try {
        request.body = JSON.parse(Buffer.concat(Buffer).toString());
    } catch {
        request.body = null;
    }
    response.setHeader('Content-Type', 'application/json');
}
