import convertToArrayPayload from './convertToArrayPayload';
import isUndefined from './isUndefined';

function removeAtIndexes<T>(data: T[], indexes: number[]): T[] {
  if (
    indexes.length > 1 &&
    indexes.every((i) => Number.isInteger(i) && i >= 0)
  ) {
    const result: T[] = [];
    let next = 0;
    for (let i = 0; i < data.length; i++) {
      if (indexes[next] === i) {
        next++;
      } else {
        result.push(data[i]);
      }
    }
    return result.some(Boolean) ? result : [];
  }

  let i = 0;
  const temp = [...data];

  for (const index of indexes) {
    temp.splice(index - i, 1);
    i++;
  }

  return temp.some(Boolean) ? temp : [];
}

export default <T>(data: T[], index?: number | number[]): T[] =>
  isUndefined(index)
    ? []
    : removeAtIndexes(
        data,
        [...new Set(convertToArrayPayload(index) as number[])].sort(
          (a, b) => a - b,
        ),
      );
