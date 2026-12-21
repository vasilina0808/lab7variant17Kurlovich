// ЛР № 6, с. 11-12. Получаем элементы DOM по id и CSS-селектору.
const searchForm = document.getElementById('search-form');
const searchInput = document.getElementById('search-input');
const searchStatus = document.getElementById('search-status');
const stories = document.querySelectorAll('.story');

// ЛР № 6, с. 15. Читаем textContent и управляем свойством hidden.
function searchStories() {
    let query = searchInput.value.trim().toLowerCase();
    let count = 0;

    // querySelectorAll возвращает коллекцию элементов.
    // Перебираем её обычным циклом for.
    for (let i = 0; i < stories.length; i++) {
        let text = stories[i].textContent.toLowerCase();

        // indexOf возвращает -1, если подстрока не найдена.
        if (text.indexOf(query) !== -1) {
            stories[i].hidden = false;
            count++;
        } else {
            stories[i].hidden = true;
        }
    }

    if (query === '') {
        searchStatus.hidden = true;
    } else {
        searchStatus.hidden = false;

        if (count === 0) {
            searchStatus.textContent = 'Ничего не найдено. Попробуйте другое слово.';
        } else {
            searchStatus.textContent = 'Найдено разделов: ' + count;
        }
    }
}

// ЛР № 6, с. 18-19, 23. Отменяем стандартную отправку формы.
function submitSearch(event) {
    event.preventDefault();
    searchStories();
}

searchForm.addEventListener('submit', submitSearch);
searchInput.addEventListener('input', searchStories);

// ЛР № 6, с. 21-22. Делегирование событий:
// один обработчик документа вместо отдельных обработчиков всех ссылок.
function resetSearch(event) {
    let link = event.target.closest('a[href^="#"]');

    if (link !== null) {
        searchInput.value = '';
        searchStories();
    }
}

document.addEventListener('click', resetSearch);
