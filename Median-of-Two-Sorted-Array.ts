function merge(a: number[], b: number[]) {
  const mergedarray = [];
  let ai = 0;
  let bi = 0;
  while (ai < a.length && bi < b.length) {
    if (a[ai] < b[bi]) {
      mergedarray.push(a[ai]);
      ai++;
    } else {
      mergedarray.push(b[bi]);
      bi++;
    }
  }

  if (ai < a.length) {
    while (ai < a.length) {
      mergedarray.push(a[ai]);
      ai++;
    }
  }

  if (bi < b.length) {
    while (bi < b.length) {
      mergedarray.push(b[bi]);
      bi++;
    }
  }

  return mergedarray;
}

function findMedianSortedArrays(nums1: number[], nums2: number[]): number {
  const mergedarr = merge(nums1, nums2);

  let median: number;

  if (mergedarr.length % 2 === 0) {
    median =
      (mergedarr[mergedarr.length / 2 - 1] + mergedarr[mergedarr.length / 2]) /
      2;
  } else {
    median = mergedarr[Math.floor(mergedarr.length / 2)];
  }

  return median;
}
