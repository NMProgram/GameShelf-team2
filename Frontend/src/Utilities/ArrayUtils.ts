export function range(min: number, max: number) {
    const arr: number[] = []
    for (let i = min; i <= max; i++) {
        arr.push(i)
    }
    return arr;
}