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
    document.write(`Початковий масив: [${randomArray.join(", ")}] <br>`);
    /**
     * Сортує масив методом бульбашки та повертає кількість обмінів.
     * @param arr - Масив чисел, який буде змінено напряму.
     * @returns Кількість обмінів.
     */
    function bubbleSort(arr) {
        let change;
        let endIndex = arr.length;
        let counter = 0;
        do {
            change = false;
            for (let i = 1; i < endIndex; i++) {
                if (arr[i - 1] > arr[i]) {
                    const tmp = arr[i - 1];
                    arr[i - 1] = arr[i];
                    arr[i] = tmp;
                    change = true;
                    counter++;
                }
            }
            endIndex--;
        } while (change);
        return counter;
    }
    const swapCount = bubbleSort(randomArray);
    document.write(`Відсортований масив: [${randomArray.join(", ")}] <br>`);
    document.write(`Кількість обмінів: ${swapCount}`);
}
