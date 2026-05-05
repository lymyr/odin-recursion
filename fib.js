import readline from 'node:readline';

function fibs(n) {
    if (n == 1) return [0]
    else if (n == 2) return [0, 1]
    else {
        const fibArr = [0, 1]
        for (let i = 2; i < n; i++) {
            fibArr[i] = fibArr[i-1] + fibArr[i-2]
        }
        return fibArr
    }
}

function fibsRec(n) {
    if (n == 1) return [0]
    else if (n == 2) return [0, 1]
    else {
        const prevFib = fibsRec(n-1)
        const newVal = prevFib[prevFib.length-1] + prevFib[prevFib.length-2]
        prevFib.push(newVal)
        return prevFib
    }
}

for (const n of [2, 4, 8]) {
    console.log(`fibs(${n}):\n`, fibs(n));
    console.log(`fibsRec(${n}):\n`, fibsRec(n))
    console.log("------------------")
}
