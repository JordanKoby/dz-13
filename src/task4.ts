if (confirm("Почати тестування?")) {
  const arr: number[] = [3, 5, 1, 4, 2];
  document.write(`початковий масив: [${arr.join(", ")}]<br>`);
  /**
   * Виконує сортування масиву методом бульбашки з фіксацією кожного кроку.
   *
   * Алгоритм проходить масив зліва направо, порівнюючи сусідні елементи
   * і міняючи їх місцями, якщо вони не у правильному порядку.
   *
   * @param arr Масив чисел, який потрібно відсортувати.
   * @returns Масив кроків сортування — кожен елемент є копією масиву після обміну.
   */
  function bubbleSortSteps(arr: number[]): number[][] {
    const arrBubbles: number[] = [...arr];
    let change: boolean;
    let endIndex: number = arrBubbles.length;
    const bubblesMethod: number[][] = [];
    do {
      change = false;
      for (let i: number = 1; i < endIndex; i++) {
        if (arrBubbles[i - 1] > arrBubbles[i]) {
          const tmp: number = arrBubbles[i - 1];
          arrBubbles[i - 1] = arrBubbles[i];
          arrBubbles[i] = tmp;
          change = true;
          bubblesMethod.push([...arrBubbles]);
        }
      }
      endIndex--;
    } while (change);
    return bubblesMethod;
  }
  const bubbleSteps = bubbleSortSteps(arr);
  bubbleSteps.forEach((step) => document.write(`[${step.join(", ")}]<br>`));
  document.write("<hr>");
  /**
   * Виконує сортування масиву методом коктейльного шейкера з фіксацією кожного кроку.
   *
   * Алгоритм проходить масив у двох напрямках: спочатку зліва направо, потім справа наліво,
   * поступово звужуючи межі сортування. Це дозволяє швидше розміщувати як мінімальні, так і максимальні значення.
   *
   * @param arr Масив чисел, який потрібно відсортувати.
   * @returns Масив кроків сортування — кожен елемент є копією масиву після обміну.
   */
  function cocktailSortSteps(arr: number[]): number[][] {
    const arrCocktails: number[] = [...arr];
    let leftIndex: number = 0;
    let rightIndex: number = arrCocktails.length - 1;
    const cocktailsMethod: number[][] = [];
    while (leftIndex < rightIndex) {
      let changed: boolean = false;
      for (let i: number = leftIndex + 1; i <= rightIndex; i++) {
        if (arrCocktails[i - 1] > arrCocktails[i]) {
          const temp: number = arrCocktails[i - 1];
          arrCocktails[i - 1] = arrCocktails[i];
          arrCocktails[i] = temp;
          changed = true;
          cocktailsMethod.push([...arrCocktails]);
        }
      }
      rightIndex--;
      if (changed === false) break;
      changed = false;
      for (let i: number = rightIndex; i > leftIndex; i--) {
        if (arrCocktails[i - 1] > arrCocktails[i]) {
          const temp: number = arrCocktails[i - 1];
          arrCocktails[i - 1] = arrCocktails[i];
          arrCocktails[i] = temp;
          changed = true;
          cocktailsMethod.push([...arrCocktails]);
        }
      }
      leftIndex++;
      if (changed === false) break;
    }
    return cocktailsMethod;
  }
  const cocktailSteps = cocktailSortSteps(arr);
  cocktailSteps.forEach((step) => document.write(`[${step.join(", ")}]<br>`));
  document.write("<hr>");
  /**
   * Виконує сортування масиву методом вставки з фіксацією кожного кроку.
   *
   * Алгоритм проходить масив зліва направо, на кожному кроці вставляючи поточний елемент
   * у відповідне місце серед уже відсортованих елементів.
   *
   * @param arr Масив чисел, який потрібно відсортувати.
   * @returns Масив кроків сортування — кожен елемент є копією масиву після зміни.
   */
  function insertionSortSteps(arr: number[]): number[][] {
    const arrInsertions: number[] = [...arr];
    const insertionsMethod: number[][] = [];
    for (let k: number = 1; k < arrInsertions.length; k++) {
      const key: number = arrInsertions[k];
      let i: number = k - 1;
      while (i >= 0 && arrInsertions[i] > key) {
        arrInsertions[i + 1] = arrInsertions[i];
        i--;
        insertionsMethod.push([...arrInsertions]);
      }
      arrInsertions[i + 1] = key;
      insertionsMethod.push([...arrInsertions]);
    }
    return insertionsMethod;
  }
  const insertionSteps = insertionSortSteps(arr);
  insertionSteps.forEach((step) => document.write(`[${step.join(", ")}]<br>`));
}
