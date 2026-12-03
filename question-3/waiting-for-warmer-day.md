You get an array temps of daily temperatures. For each day, return how many
days you have to wait until a warmer day. If no warmer day comes after it,
return 0 for that day.

Examples: temps  = [73, 74, 75, 71, 69, 72, 76, 73] 
          output = [ 1,  1,  4,  2, 1,  1,  0,  0]

- Day 0 (73): the next day, 74, is warmer → 1
- Day 2 (75): 71, 69, and 72 are colder; 76 is 4 days later → 4
- Day 6 (76): no warmer day comes after it → 0

[30, 40, 50, 60]  →  [1, 1, 1, 0] [60, 50, 40, 30]  →  [0, 0, 0, 0] [50, 50, 50]      →  [0, 0, 0]    (equal is not warmer)
Constraints:
- O(n) time. The O(n²) version with two nested loops is easy; you can write it
first as a baseline.
- O(n) extra space is allowed.

