import { Perfume } from '@/data/perfumes'

/**
 * Converts a list of perfumes to a CSV string and triggers a download.
 * Ensures UTF-8 encoding for proper handling of special characters (accents, etc.).
 */
export function exportPerfumesToCSV(perfumes: Perfume[], filename: string = 'inventaire_olfato.csv') {
    if (!perfumes || perfumes.length === 0) {
        alert("Aucune donnée à exporter.");
        return;
    }

    // 1. Define CSV Headers
    const headers = [
        "ID",
        "Nom du Parfum",
        "SKU",
        "Inspiration",
        "Genre",
        "Prix",
        "Description",
        "Image URL"
    ];

    // 2. Convert Data to CSV Rows
    const rows = perfumes.map(p => [
        p.id,
        `"${(p["Nom du Parfum"] || "").replace(/"/g, '""')}"`, // Escape quotes
        p.SKU,
        `"${(p.Inspiration || "").replace(/"/g, '""')}"`,
        p.Genre,
        p.price,
        `"${(p.description_fr || "").replace(/"/g, '""')}"`,
        p.image_url
    ]);

    // 3. Combine Headers and Rows
    const csvContent = [
        headers.join(','),
        ...rows.map(r => r.join(','))
    ].join('\n');

    // 4. Create Blob with UTF-8 BOM for Excel compatibility
    const blob = new Blob(["\uFEFF" + csvContent], { type: 'text/csv;charset=utf-8;' });

    // 5. Trigger Download
    const link = document.createElement("a");
    if (link.download !== undefined) {
        const url = URL.createObjectURL(blob);
        link.setAttribute("href", url);
        link.setAttribute("download", filename);
        link.style.visibility = 'hidden';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    }
}
