const EleventyFetch = require("@11ty/eleventy-fetch");
module.exports = async function() {
    const API_URL = "http://localhost:3000/api/patients";
    try {
        console.log(`[11ty] Obteniendo datos de: Pacientes`);
        let response = await EleventyFetch(API_URL, { duration: "1d", type: "json" });
        return response.data || response;
    } catch (error) {
        console.error("[11ty] Error al obtener Pacientes:", error.message);
        return [];
    }
};