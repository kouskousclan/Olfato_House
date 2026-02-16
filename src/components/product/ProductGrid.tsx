import { ReactNode } from "react";

interface ProductGridProps {
    children: ReactNode;
}

export function ProductGrid({ children }: ProductGridProps) {
    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-x-8 gap-y-16 px-4">
            {children}
        </div>
    );
}
