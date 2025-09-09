"use strict";
if (confirm("Почати тестування?")) {
    /**
     * Генерує масив випадкових цілих чисел у заданому діапазоні.
     * @param elCount Кількість елементів у масиві
     * @param min Мінімальне значення
     * @param max Максимальне значення
     * @returns Масив випадкових чисел
     */
    const generateRandomNumbers = (elCount, min, max) => Array.from({ length: elCount }, () => min + Math.floor(Math.random() * (max - min + 1)));
    const numbers = generateRandomNumbers(30, 1, 50);
    document.write(`Початковий масив: [${numbers.join(", ")}] <br>`);
    /**
     * Сортує масив методом shaker sort (двостороннє бульбашкове сортування).
     * @param arr - Масив чисел, який буде змінено напряму.
     * @returns Кількість обмінів.
     */
    function shakerSort(arr) {
        let leftIndex = 0;
        let rightIndex = arr.length - 1;
        let counter = 0;
        while (leftIndex < rightIndex) {
            let changed = false;
            for (let i = leftIndex + 1; i <= rightIndex; i++) {
                if (arr[i - 1] > arr[i]) {
                    const temp = arr[i - 1];
                    arr[i - 1] = arr[i];
                    arr[i] = temp;
                    changed = true;
                    counter++;
                }
            }
            rightIndex--;
            if (!changed)
                break;
            changed = false;
            for (let i = rightIndex; i > leftIndex; i--) {
                if (arr[i - 1] > arr[i]) {
                    const temp = numbers[i - 1];
                    arr[i - 1] = arr[i];
                    arr[i] = temp;
                    changed = true;
                    counter++;
                }
            }
            leftIndex++;
            if (!changed)
                break;
        }
        return counter;
    }
    const swapCount = shakerSort(numbers);
    document.write(`Відсортований масив: [${numbers.join(", ")}] <br>`);
    document.write(`Кількість обмінів: ${swapCount}`);
}
