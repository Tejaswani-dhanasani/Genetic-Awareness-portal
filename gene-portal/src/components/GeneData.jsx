
import React, { useEffect, useState } from "react";
import { getGenes } from "../services/geneticApi";

function GeneData() {
    const [genes, setGenes] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        async function fetchGenes() {
            try {
                const response = await getGenes();

                // Handle different API response structures
                const geneRecords = Array.isArray(response)
                    ? response
                    : Array.isArray(response?.data)
                    ? response.data
                    : Array.isArray(response?.genes)
                    ? response.genes
                    : [];

                setGenes(geneRecords);

            } catch (err) {
                setError(err.message || "Unable to load genetic data.");
            } finally {
                setLoading(false);
            }
        }

        fetchGenes();
    }, []);

    if (loading) {
        return <p>Loading genetic data...</p>;
    }

    if (error) {
        return <p style={{ color: "red" }}>{error}</p>;
    }

    return (
        <div style={{ padding: "20px" }}>
            <h2>Gene-Disease Information</h2>

            <p>Total records displayed: {genes.length}</p>

            {genes.length === 0 ? (
                <p>No genetic records found.</p>
            ) : (
                <div style={{ overflowX: "auto" }}>
                    <table>
                        <thead>
                            <tr>
                                {Object.keys(genes[0]).map((key) => (
                                    <th key={key}>{key}</th>
                                ))}
                            </tr>
                        </thead>

                        <tbody>
                            {genes.map((gene, index) => (
                                <tr key={index}>
                                    {Object.values(gene).map((value, i) => (
                                        <td key={i}>
                                            {typeof value === "object" && value !== null
                                                ? JSON.stringify(value)
                                                : String(value ?? "N/A")}
                                        </td>
                                    ))}
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
}

export default GeneData;
