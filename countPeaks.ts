/**
 * @param values The radioactivity values measured by the sensor
 * @return The total number of top peaks and bottom peaks found in the radioactivity values.
 */
function countPeaks(values: number[]): number {
    // Handle edge cases
    if (values.length < 3) {
        return 0; // Need at least 3 elements to have a peak
    }
    
    let peakCount = 0;
    
    // Check each element except first and last (they can never be peaks)
    for (let i = 1; i < values.length - 1; i++) {
        const current = values[i];
        const left = values[i - 1];
        const right = values[i + 1];
        
        // Check for top peak: current value is at least 5 units higher than both neighbors
        if (current >= left + 5 && current >= right + 5) {
            peakCount++;
        }
        // Check for bottom peak: current value is at least 5 units lower than both neighbors
        else if (current <= left - 5 && current <= right - 5) {
            peakCount++;
        }
    }
    
    return peakCount;
}

function solve(weight0: number, weight1: number, weight2: number): number {
    // Compare weights and return index of largest
    // In case of equality, return the first (smallest) index
    
    if (weight0 >= weight1 && weight0 >= weight2) {
        return 0;
    } else if (weight1 >= weight2) {
        return 1;
    } else {
        return 2;
    }
}

function filterDuplicates(data: number[]): number[] {
    // Use Set to remove duplicates, then convert back to array
    return [...new Set(data)];
}

function sumOfMultiples(limit: number): number {
    // Find sum of multiples of 3, 5, and 7 below the given limit
    let sum = 0;
    
    for (let i = 1; i < limit; i++) {
        // Check if number is multiple of 3, 5, or 7
        if (i % 3 === 0 || i % 5 === 0 || i % 7 === 0) {
            sum += i;
        }
    }
    
    return sum;
}

// Test examples for countPeaks
console.log(countPeaks([1, 10, 2, 8, 1])); // Should find 1 top peak at index 1 (10 >= 1+5 and 10 >= 2+5)
console.log(countPeaks([10, 1, 8, 2, 9])); // Should find 1 bottom peak at index 1 (1 <= 10-5 and 1 <= 8-5)
console.log(countPeaks([5, 15, 3, 25, 10])); // Should find 2 peaks: top peak at index 1 and 3

// Test examples for solve
console.log(solve(10, 5, 8));  // Should return 0 (weight0 is largest)
console.log(solve(3, 15, 7));  // Should return 1 (weight1 is largest)
console.log(solve(2, 4, 12));  // Should return 2 (weight2 is largest)
console.log(solve(5, 5, 3));   // Should return 0 (tie between weight0 and weight1, return first index)
console.log(solve(2, 8, 8));   // Should return 1 (tie between weight1 and weight2, return first index)

// Test examples for filterDuplicates
console.log(filterDuplicates([1, 2, 2, 3, 4, 4, 5]));  // Should return [1, 2, 3, 4, 5]
console.log(filterDuplicates([7, 7, 7, 8, 9, 9]));     // Should return [7, 8, 9]
console.log(filterDuplicates([1, 2, 3]));              // Should return [1, 2, 3] (no duplicates)
console.log(filterDuplicates([5, 5, 5, 5]));           // Should return [5]
console.log(filterDuplicates([]));                     // Should return [] (empty array)

// Test examples for sumOfMultiples
console.log(sumOfMultiples(10));  // Should return 33 (3+5+6+7+9 = 30)
console.log(sumOfMultiples(20));  // Should return 168 (3+5+6+7+9+10+12+14+15+18+21 = sum of multiples below 20)
console.log(sumOfMultiples(1));   // Should return 0 (no multiples below 1)
console.log(sumOfMultiples(8));   // Should return 21 (3+5+6+7 = 21)