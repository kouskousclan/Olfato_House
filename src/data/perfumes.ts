export type Category = "Homme" | "Femme" | "Unisex" | "Oriental";

export interface Perfume {
    id: string;
    sku: string; // Lowercase in DB
    name: string; // "name" column in DB
    Ref_Supp?: string; // Supplier reference
    inspiration: string; // Lowercase in DB
    price: number; // Now added to DB
    genre: Category; // Lowercase in DB
    image_url: string;
    description_fr?: string;
    description_en?: string;
    description_ar?: string;
    stock_status?: 'en_stock' | 'rupture' | 'limite';
    views_count?: number;
    is_featured?: boolean;
    created_at?: string;
    last_updated?: string;

    // Keep these for backward compatibility with old code
    "Nom du Parfum"?: string; // Alias for name
    Inspiration?: string; // Alias for inspiration
    Genre?: Category; // Alias for genre
    SKU?: string; // Alias for sku
    olfactory_profile?: Record<string, number>;
}

export const perfumes: Perfume[] = [];
