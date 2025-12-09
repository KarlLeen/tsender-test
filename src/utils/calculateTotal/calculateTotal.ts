/**
 * Calculates the total sum of numbers from a string.
 * Supports comma-separated, newline-separated, or mixed format.
 * 
 * @param input - String containing numbers separated by commas, newlines, or both
 * @returns Total sum of all numbers, or 0 if input is empty or invalid
 * 
 * @example
 * calculateTotal("100\n100\n100") // returns 300
 * calculateTotal("1000, 2000\n2000") // returns 5000
 * calculateTotal("100,200,300") // returns 600
 */
export function calculateTotal(input: string): number {
    if (!input || input.trim() === "") {
        return 0
    }

    // Split by both commas and newlines, then filter out empty strings
    const numbers = input
        .split(/[,\n]/)
        .map(item => item.trim())
        .filter(item => item !== "")
        .map(item => {
            const num = parseFloat(item)
            return isNaN(num) ? 0 : num
        })

    return numbers.reduce((sum, num) => sum + num, 0)
}

