function longestPalindrome(s: string): string {
  const n = s.length;
  const lookup: (boolean | null)[][] = new Array(n)
    .fill(null)
    .map(() => new Array(n).fill(null));

  function solve(l: number, r: number): boolean {
    if (l >= r) {
      return true;
    }

    if (lookup[l][r] !== null) {
      return lookup[l][r] as boolean;
    }

    if (s[l] === s[r]) {
      lookup[l][r] = solve(l + 1, r - 1);
    } else {
      lookup[l][r] = false;
    }

    return lookup[l][r] as boolean;
  }

  if (s.length <= 1) return s;

  let longest_substring_len = 1;
  let start_index = 0;

  for (let i = 0; i < n; i++) {
    for (let j = i + longest_substring_len; j < n; j++) {
      const currentLen = j - i + 1;
      if (solve(i, j)) {
        longest_substring_len = currentLen;
        start_index = i;
      }
    }
  }

  return s.substring(start_index, start_index + longest_substring_len);
}

const str = "abbcccba";

console.log(longestPalindrome(str));
