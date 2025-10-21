class ArrayUtil {
    removeAll<T>(array: Array<T>, removeCallbackFn: (element: T) => boolean) {
        for (let i = array.length - 1; i >= 0; i--) {
            if (removeCallbackFn(array[i])) {
                array.splice(i, 1);
            }
        }
    }

    removeAllForElements<T>(array: Array<T>, elementToRemove: Array<T>) {
        this.removeAll(array, (element) => elementToRemove.includes(element));
    }
}

export const arrayUtil = new ArrayUtil();
