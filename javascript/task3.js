"use strict";
if (confirm("Почати тестування?")) {
    /**
     * Генерує масив випадкових цілих чисел у заданому діапазоні.
     * @param elCount Кількість елементів у масиві
     * @param min Мінімальне значення
     * @param max Максимальне значення
     * @returns Масив випадкових чисел
     */
    const getRandomArray = (elCount, min, max) => Array.from({ length: elCount }, () => min + Math.floor(Math.random() * (max - min + 1)));
    const randomArray = getRandomArray(30, 1, 50);
    document.write(`Початковий масив: ${randomArray} <br>`);
    /**
     * Сортує масив методом вставки та повертає кількість обмінів.
     * @param arr Масив чисел, який буде змінено напряму
     * @returns Кількість обмінів
     */
    function insertionSort(arr) {
        let counter = 0;
        for (let k = 1; k < arr.length; k++) {
            let key, i;
            key = arr[k];
            i = k - 1;
            while (i >= 0 && arr[i] > key) {
                arr[i + 1] = arr[i];
                i--;
                counter++;
            }
            arr[i + 1] = key;
        }
        return counter;
    }
    const swapCount = insertionSort(randomArray);
    document.write(`Відсортований масив: ${randomArray} <br>`);
    document.write(`Кількість обмінів: ${swapCount}`);
}
