if (confirm("Почати тестування?")) {
  /**
   * Генерує масив випадкових цілих чисел у заданому діапазоні.
   * @param elCount Кількість елементів у масиві
   * @param min Мінімальне значення
   * @param max Максимальне значення
   * @returns Масив випадкових чисел
   */
  const generateRandomNumbers = (
    elCount: number,
    min: number,
    max: number
  ): number[] =>
    Array.from(
      { length: elCount },
      () => min + Math.floor(Math.random() * (max - min + 1))
    );
  const numbers: number[] = generateRandomNumbers(30, 1, 50);
  document.write(`Початковий масив: [${numbers.join(", ")}] <br>`);
  /**
   * Сортує масив методом shaker sort (двостороннє бульбашкове сортування).
   * @param arr - Масив чисел, який буде змінено напряму.
   * @returns Кількість обмінів.
   */
  function shakerSort(arr: number[]): number {
    let leftIndex: number = 0;
    let rightIndex: number = arr.length - 1;
    let counter: number = 0;
    while (leftIndex < rightIndex) {
      let changed: boolean = false;
      for (let i = leftIndex + 1; i <= rightIndex; i++) {
        if (arr[i - 1] > arr[i]) {
          const temp: number = arr[i - 1];
          arr[i - 1] = arr[i];
          arr[i] = temp;
          changed = true;
          counter++;
        }
      }
      rightIndex--;
      if (!changed) break;
      changed = false;
      for (let i = rightIndex; i > leftIndex; i--) {
        if (arr[i - 1] > arr[i]) {
          const temp: number = numbers[i - 1];
          arr[i - 1] = arr[i];
          arr[i] = temp;
          changed = true;
          counter++;
        }
      }
      leftIndex++;
      if (!changed) break;
    }
    return counter;
  }
  const swapCount = shakerSort(numbers);
  document.write(`Відсортований масив: [${numbers.join(", ")}] <br>`);
  document.write(`Кількість обмінів: ${swapCount}`);
}
