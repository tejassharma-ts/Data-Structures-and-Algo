function foo(str) {
    let map = new Map();
    let prev = 0;
    let current = 0;
    let result = "";

    while (current < str.length) {
        if (map.has(str[current])) {
            prev = Math.max(prev, map.get(str[current]) + 1);
        }

        map.set(str[current], current);

        let currentResult = str.slice(prev, current + 1);

        if (currentResult.length > result.length) {
            result = currentResult;
        }

        current++;
    }

    return result;
}
