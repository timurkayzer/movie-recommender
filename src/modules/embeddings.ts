export function dotProduct(a: number[], b: number[]) {
    // @ts-ignore
    return a.map((value, index) => value * b[index]).reduce((a, b) => a + b, 0);
}
