"use strict";
if (confirm("Почати тестування?")) {
    const names = [
        "Anna",
        "Dmytro",
        "Olga",
        "Sofia",
        "Ivan",
        "Kateryna",
        "Oleh",
        "Yulia",
        "Andriy",
        "Maksym",
    ];
    document.write(`масив імен: [${names.join(", ")}] <br>`);
    const insertSortNames = [...names];
    for (let k = 1; k < insertSortNames.length; k++) {
        const key = insertSortNames[k];
        let i = k - 1;
        while (i >= 0 && insertSortNames[i] > key) {
            insertSortNames[i + 1] = insertSortNames[i];
            i--;
        }
        insertSortNames[i + 1] = key;
    }
    document.write(`відсортований масив: [${insertSortNames.join(", ")}] <br>`);
    /**
     * Виконує бінарний пошук по відсортованому масиву імен.
     * @param names Відсортований масив імен
     * @param searchElement Ім’я, яке потрібно знайти
     * @returns Індекс знайденого елемента або -1, якщо не знайдено
     */
    function findIndex_binarySearch(names, searchElement) {
        let start = 0;
        let end = names.length - 1;
        while (start <= end) {
            const middle = Math.floor((start + end) / 2);
            if (names[middle] === searchElement)
                return middle;
            if (names[middle] < searchElement)
                start = middle + 1;
            else
                end = middle - 1;
        }
        return -1;
    }
    const longNames = insertSortNames.filter((name) => name.length === 5);
    if (longNames.length === 0) {
        document.write("Немає жодного імені з довжиною 5 символів.<br>");
    }
    else {
        longNames.forEach((name) => {
            const index = findIndex_binarySearch(insertSortNames, name);
            document.write(`Ім'я: ${name} індекс: ${index} <br>`);
        });
    }
}
