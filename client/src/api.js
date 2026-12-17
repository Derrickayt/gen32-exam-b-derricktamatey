// Talks to the back end. baseUrl is the address of the server.
export function createApi(baseUrl) {
    async function request(path, options) {
        const response = await fetch(baseUrl + path, options);

        if (!response.ok) {
            // The server sends { error: "message" }, but a crash page may not be JSON
            const problem = await response.json().catch(() => ({}));
            throw new Error(problem.error || "Something went wrong");
        }

        // 204 means "done, nothing to send back"
        if (response.status === 204) return null;

        return response.json();
    }

    return {
        getFabric: () => request("/api/fabrics"),
        addFabric: (data) =>
            request("/api/fabrics", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(data),
            }),
        removeFabric: (id) => request("/api/fabrics/" + id, { method: "DELETE" }),
    };
}
