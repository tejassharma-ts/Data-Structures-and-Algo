function foo(arr) {
    if (arr.length === 1) {
        return arr[0];
    }

    let curr = arr[0],
        count = 1;

    for (let i = 1; i < arr.length; ++i) {
        // when arr[i] === curr
        if (arr[i] === curr) {
            count++;

            // when arr[i] !== curr
        } else if (count > 0) {
            count--;
        }
        // count is zero
        else {
            count = 1;
            curr = arr[i];
        }
    }

    return curr;
}
