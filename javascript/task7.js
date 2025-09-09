"use strict";
if (confirm("Почати тестування?")) {
    /**
     * Генерує масив випадкових чисел у заданому діапазоні.
     * @param elCount - Кількість елементів у рядку.
     * @param min - Мінімальне значення
     * @param max - Максимальне значення
     * @returns Масив випадкових чисел.
     */
    function getRandomRow(elCount, min, max) {
        return Array.from({ length: elCount }, () => Math.floor(Math.random() * (max - min + 1) + min));
    }
    /**
     * Створює двовимірний масив  з випадковими номерами днів тижня.
     * @param rowCount - Кількість рядків.
     * @param colCount - Кількість стовпців у кожному рядку.
     * @param min - Мінімальний номер дня
     * @param max - Максимальний номер дня
     * @returns Матриця з випадковими номерами днів.
     */
    function getRandMatrix(rowCount, colCount, min, max) {
        return Array.from({ length: rowCount }, () => getRandomRow(colCount, min, max));
    }
    const matrix = getRandMatrix(4, 8, 1, 7);
    /**
     * Виводить кожен рядок матриці та кількість неділь
     */
    matrix.forEach((row, rowIndex) => {
        const sundayCount = row.filter((day) => day === 7).length;
        document.write(`Рядок ${rowIndex + 1}: [${row.join(", ")}] — кількість неділь: ${sundayCount}<br>`);
    });
}
