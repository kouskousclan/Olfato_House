export type Category = "Homme" | "Femme" | "Unisex" | "Oriental";

export interface Perfume {
    id: string;
    "Nom du Parfum": string;
    Inspiration: string;
    price: number;
    Genre: Category;
    image_url: string;
    SKU: string;
}

export const perfumes: Perfume[] = [];
