You get a string s. Find the length of the longest substring that has no repeated characters.

A substring has to be contiguous. For "pwwkew", "wke" is a substring, but "pwke" isn't.

Examples:
"abcabcbb"  →  3   ("abc")
"bbbbb"     →  1   ("b")
"pwwkew"    →  3   ("wke")
""          →  0
"abba"      →  2   ("ab" or "ba")
"dvdf"      →  3   ("vdf")
"tmmzuxt"   →  5   ("mzuxt")

Constraints:
- Write the brute force first, like last time, to get a baseline.
- Then aim for O(n) time. You can use a Set or Map.
