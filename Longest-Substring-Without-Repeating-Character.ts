function lengthOfLongestSubstring(s: string): number {
  let res = 0;
  let l = 0;

  const indexmaparray = new Int32Array(128).fill(-1);

  for (let i = 0; i < s.length; i++) {
    const code = s.charCodeAt(i);

    if (indexmaparray[code] >= l) {
      l = indexmaparray[code] + 1;
    }

    indexmaparray[code] = i;

    const substrsize = i - l + 1;

    if (substrsize > res) res = substrsize;
  }

  return res;
}

const s = "ynyo";

console.log(lengthOfLongestSubstring(s));
