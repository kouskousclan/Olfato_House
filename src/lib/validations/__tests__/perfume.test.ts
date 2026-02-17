/**
 * Example Unit Tests for Perfume Validation
 * Run with: npm test
 */

import { describe, it, expect } from 'vitest'
import { PerfumeSchema, GenreSchema, StockStatusSchema } from '@/lib/validations/perfume'

describe('Perfume Validation Schema', () => {
    describe('Genre Validation', () => {
        it('should accept valid genres', () => {
            expect(() => GenreSchema.parse('Homme')).not.toThrow()
            expect(() => GenreSchema.parse('Femme')).not.toThrow()
            expect(() => GenreSchema.parse('Mixte')).not.toThrow()
        })

        it('should reject invalid genres', () => {
            expect(() => GenreSchema.parse('Invalid')).toThrow()
            expect(() => GenreSchema.parse('')).toThrow()
        })
    })

    describe('Stock Status Validation', () => {
        it('should accept valid stock statuses', () => {
            expect(() => StockStatusSchema.parse('en_stock')).not.toThrow()
            expect(() => StockStatusSchema.parse('rupture')).not.toThrow()
            expect(() => StockStatusSchema.parse('limite')).not.toThrow()
        })

        it('should reject invalid stock statuses', () => {
            expect(() => StockStatusSchema.parse('available')).toThrow()
        })
    })

    describe('Perfume Schema', () => {
        const validPerfume = {
            sku: 'HOMM001',
            name: 'Oud Royal',
            genre: 'Homme' as const,
            inspiration: 'Oriental woody fragrance',
            price: 299.99,
            stock_status: 'en_stock' as const,
            is_featured: false,
        }

        it('should validate a correct perfume object', () => {
            const result = PerfumeSchema.parse(validPerfume)
            expect(result).toEqual(validPerfume)
        })

        it('should reject perfume with invalid SKU', () => {
            const invalid = { ...validPerfume, sku: 'ab' } // Too short
            expect(() => PerfumeSchema.parse(invalid)).toThrow()
        })

        it('should reject perfume with SKU containing lowercase', () => {
            const invalid = { ...validPerfume, sku: 'homm001' }
            expect(() => PerfumeSchema.parse(invalid)).toThrow()
        })

        it('should reject perfume with negative price', () => {
            const invalid = { ...validPerfume, price: -10 }
            expect(() => PerfumeSchema.parse(invalid)).toThrow()
        })

        it('should reject perfume with price too high', () => {
            const invalid = { ...validPerfume, price: 100000 }
            expect(() => PerfumeSchema.parse(invalid)).toThrow()
        })

        it('should accept perfume with optional fields empty', () => {
            const minimal = {
                ...validPerfume,
                image_url: '',
                description_fr: '',
            }
            expect(() => PerfumeSchema.parse(minimal)).not.toThrow()
        })

        it('should accept perfume with valid image URL', () => {
            const withImage = {
                ...validPerfume,
                image_url: 'https://example.com/image.jpg',
            }
            expect(() => PerfumeSchema.parse(withImage)).not.toThrow()
        })

        it('should reject perfume with invalid image URL', () => {
            const invalid = {
                ...validPerfume,
                image_url: 'not-a-url',
            }
            expect(() => PerfumeSchema.parse(invalid)).toThrow()
        })

        it('should reject perfume with empty name', () => {
            const invalid = { ...validPerfume, name: '' }
            expect(() => PerfumeSchema.parse(invalid)).toThrow()
        })

        it('should reject perfume with empty inspiration', () => {
            const invalid = { ...validPerfume, inspiration: '' }
            expect(() => PerfumeSchema.parse(invalid)).toThrow()
        })
    })
})
