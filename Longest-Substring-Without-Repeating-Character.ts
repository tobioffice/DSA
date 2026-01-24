function lengthOfLongestSubstring(s: string): number {
  let res = 0;
  let l = 0;

  const indexMap = new Map();

  for (let i = 0; i < s.length; i++) {
    const char = s[i];

    if (indexMap.has(char) && indexMap.get(char) >= l) {
      l = indexMap.get(char) + 1;
    }

    indexMap.set(char, i);

    const substrsize = i - l + 1;

    if (substrsize > res) res = substrsize;
  }

  return res;
}
