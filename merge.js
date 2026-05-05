function mergeSort(arr) {
    if (arr.length <= 1) return arr
    else {
        const half = Math.floor(arr.length / 2)
        const left = mergeSort(arr.slice(0, half))
        const right = mergeSort(arr.slice(half))

        let pL = 0
        let pR = 0
        let newArr = []
        while (pL < left.length && pR < right.length) {
            if (left[pL] < right[pR]) {
                newArr.push(left[pL])
                pL += 1
            }
            else {
                newArr.push(right[pR])
                pR += 1
            }
        }

        if (pL < left.length) newArr = newArr.concat(left.slice(pL))
        else if (pR < right.length) newArr = newArr.concat(right.slice(pR))
        
        return newArr
    }
}

const inputs = [
    [],
    [5],
    [3, 2, 1, 13, 8, 5, 0, 1],
    [105, 79, 100, 110]
]

for (const inp of inputs) {
    console.log(`mergeSort([${inp}]): `)
    console.log(mergeSort(inp))
    console.log("----------------")
}