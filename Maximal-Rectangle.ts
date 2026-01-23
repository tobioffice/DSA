function maxReactangle(histogram: number[]) {
  const rectsize: number[] = [];
  for (let i = 0; i < histogram.length; i++) {
    if (histogram[i] == 0) {
      rectsize.push(0);
      continue;
    }

    let left = i;

    while (left != 0) {
      if (histogram[left - 1]! < histogram[i]!) {
        break;
      }
      --left;
    }

    let right = i;

    while (right != histogram.length - 1) {
      if (histogram[right + 1]! < histogram[i]!) {
        break;
      }
      ++right;
    }

    rectsize.push(histogram[i]! * (i - left + (right - i) + 1));
  }
  return Math.max(...rectsize);
}

let max = 0;

function maximalRectangle(matrix: string[][]): number {
  const histogram: number[] = matrix[0]!.map((x) => 0);

  for (let i = 0; i < matrix.length; i++) {
    if (i === 0) {
      max = 0;
    }
    for (let j in matrix[i]) {
      if (parseInt(matrix[i][j])) {
        ++histogram[j];
      } else {
        histogram[j] = 0;
      }
    }

    const maxrect = maxReactangle(histogram);
    if (max < maxrect) {
      max = maxrect;
    }
  }
  return max;
}
