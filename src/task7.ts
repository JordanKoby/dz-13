if (confirm("Почати тестування?")) {
  type WeekDay = 1 | 2 | 3 | 4 | 5 | 6 | 7;
  /**
   * Генерує масив випадкових чисел у заданому діапазоні.
   * @param elCount - Кількість елементів у рядку.
   * @param min - Мінімальне значення 
   * @param max - Максимальне значення 
   * @returns Масив випадкових чисел.
   */
  function getRandomRow(elCount: number, min: WeekDay, max: WeekDay): WeekDay[] {
    return Array.from({ length: elCount }, () =>
      Math.floor(Math.random() * (max - min + 1) + min) as WeekDay
    );
  }

  /**
   * Створює двовимірний масив  з випадковими номерами днів тижня.
   * @param rowCount - Кількість рядків.
   * @param colCount - Кількість стовпців у кожному рядку.
   * @param min - Мінімальний номер дня 
   * @param max - Максимальний номер дня 
   * @returns Матриця з випадковими номерами днів.
   */
  function getRandMatrix(
    rowCount: number,
    colCount: number,
    min: WeekDay,
    max: WeekDay
  ): WeekDay[][] {
    return Array.from({ length: rowCount }, () =>
      getRandomRow(colCount, min, max)
    );
  }
  const matrix: WeekDay[][] = getRandMatrix(4, 8, 1, 7);
 
  /**
   * Виводить кожен рядок матриці та кількість неділь 
   */
  matrix.forEach((row: WeekDay[], rowIndex: number) => {
    const sundayCount: number = row.filter((day) => day === 7).length;
    document.write(
      `Рядок ${rowIndex + 1}: [${row.join(
        ", "
      )}] — кількість неділь: ${sundayCount}<br>`
    );
  });
}
