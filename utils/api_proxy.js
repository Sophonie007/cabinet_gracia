export async function callApiProxy(targetUrl, options = {}) {
    const proxyUrl = "https://dev-edge.flowith.net/api-proxy/" + encodeURIComponent(targetUrl);

    try {
        const response = await fetch(proxyUrl, {
            method: options.method || "GET",
            headers: options.headers || { "Content-Type": "application/json" },
            body: options.body ? JSON.stringify(options.body) : undefined,
        });

        if (!response.ok) {
            const errorText = await response.text();
            throw new Error(`API proxy error: ${response.status} ${response.statusText} - ${errorText}`);
        }

        return await response.json();
    } catch (error) {
        console.error("Error calling API proxy:", error);
        throw error;
    }
}
