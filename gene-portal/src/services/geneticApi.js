
const API_URL = "http://127.0.0.1:5000/api/genetics";

export async function getGenes() {
    const response = await fetch(`${API_URL}/genes`);

    if (!response.ok) {
        throw new Error("Unable to fetch gene data");
    }

    return response.json();
}

export async function getStats() {
    const response = await fetch(`${API_URL}/stats`);

    if (!response.ok) {
        throw new Error("Unable to fetch statistics");
    }

    return response.json();
}
