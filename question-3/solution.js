// 0(n^2) solution
if (0)
    function findWarmerDay(days) {
        let output = [],
            currentDay,
            nextWarmerDay = false;

        for (let i = 0; i < days.length; ++i) {
            currentDay = days[i];
            nextWarmerDay = false;
            for (let j = i + 1; j < days.length; ++j) {
                if (days[j] > currentDay) {
                    nextWarmerDay = true;
                    output.push(j - i);
                    break;
                }
            }
            if (!nextWarmerDay) {
                output.push(0);
            }
        }
        return output;
    }

function findWarmerDay(days) {
    let output = new Array(days.length).fill(0);
    let stack = [];

    for (let i = 0; i < days.length; ++i) {
        while (stack.length && days[i] > days[stack[stack.length - 1]]) {
            let savedIndex = stack.pop();
            output[savedIndex] = i - savedIndex;
        }
        stack.push(i);
    }

    return output;
}

const result = findWarmerDay([73, 74, 75, 71, 69, 72, 76, 73]);
console.log(result); // [ 1, 1, 4, 2, 1, 1, 0, 0 ]
