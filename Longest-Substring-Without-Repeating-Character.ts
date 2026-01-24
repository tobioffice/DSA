function lengthOfLongestSubstring(s: string): number {
  let res = 0;
  let l = 0;

  const charSet = new Set();

  for (let i = 0; i < s.length; i++) {
    while (charSet.has(s[i])) {
      charSet.delete(s[l]);
      l++;
    }
    charSet.add(s[i]);
    res = Math.max(res, i - l + 1);
  }

  return res;
}
