import { describe, it, expect } from 'vitest'
import { calculateTotal } from './calculateTotal'

describe('calculateTotal', () => {
    it('should return 0 for empty string', () => {
        expect(calculateTotal('')).toBe(0)
    })

    it('should return 0 for whitespace-only string', () => {
        expect(calculateTotal('   ')).toBe(0)
        expect(calculateTotal('\n\n')).toBe(0)
        expect(calculateTotal(', , ,')).toBe(0)
    })

    it('should handle single number', () => {
        expect(calculateTotal('100')).toBe(100)
        expect(calculateTotal('0')).toBe(0)
        expect(calculateTotal('123.45')).toBe(123.45)
    })

    it('should handle comma-separated numbers', () => {
        expect(calculateTotal('100,200,300')).toBe(600)
        expect(calculateTotal('100, 200, 300')).toBe(600)
        expect(calculateTotal('1, 2, 3, 4, 5')).toBe(15)
    })

    it('should handle newline-separated numbers', () => {
        expect(calculateTotal('100\n100\n100')).toBe(300)
        expect(calculateTotal('10\n20\n30')).toBe(60)
        expect(calculateTotal('1\n2\n3\n4\n5')).toBe(15)
    })

    it('should handle mixed comma and newline delimiters', () => {
        expect(calculateTotal('1000, 2000\n2000')).toBe(5000)
        expect(calculateTotal('100\n200,300\n400')).toBe(1000)
        expect(calculateTotal('1,2\n3,4\n5')).toBe(15)
    })

    it('should handle numbers with extra whitespace', () => {
        expect(calculateTotal('  100  ,  200  ,  300  ')).toBe(600)
        expect(calculateTotal('  100  \n  200  \n  300  ')).toBe(600)
        expect(calculateTotal('\n100\n\n200\n\n300\n')).toBe(600)
    })

    it('should handle decimal numbers', () => {
        expect(calculateTotal('10.5, 20.5, 30.5')).toBe(61.5)
        expect(calculateTotal('1.1\n2.2\n3.3')).toBe(6.6)
        expect(calculateTotal('0.1, 0.2, 0.3')).toBeCloseTo(0.6)
    })

    it('should handle negative numbers', () => {
        expect(calculateTotal('-100, 200, -50')).toBe(50)
        expect(calculateTotal('-10\n-20\n30')).toBe(0)
        expect(calculateTotal('-5, -5, 10')).toBe(0)
    })

    it('should ignore invalid numbers and treat them as 0', () => {
        expect(calculateTotal('100, abc, 200')).toBe(300)
        expect(calculateTotal('100\ninvalid\n200')).toBe(300)
        expect(calculateTotal('100, , 200')).toBe(300)
        expect(calculateTotal('abc, def, ghi')).toBe(0)
    })

    it('should handle large numbers', () => {
        expect(calculateTotal('1000000, 2000000, 3000000')).toBe(6000000)
        expect(calculateTotal('999999999\n1')).toBe(1000000000)
    })

    it('should handle zero values', () => {
        expect(calculateTotal('0, 0, 0')).toBe(0)
        expect(calculateTotal('100, 0, 200')).toBe(300)
        expect(calculateTotal('0\n0\n0')).toBe(0)
    })

    it('should handle empty segments', () => {
        expect(calculateTotal(',100,200,')).toBe(300)
        expect(calculateTotal('\n100\n200\n')).toBe(300)
        expect(calculateTotal(',,\n100\n,200,')).toBe(300)
    })

    it('should handle real-world examples from requirements', () => {
        // Example 1: newline-separated
        expect(calculateTotal('100\n100\n100')).toBe(300)

        // Example 2: mixed format
        expect(calculateTotal('1000, 2000\n2000')).toBe(5000)
    })
})

