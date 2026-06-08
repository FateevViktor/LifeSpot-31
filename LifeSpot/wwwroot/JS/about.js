const idPictureAbout = "idPictureAbout";
let iArrPicture = 0;
//Создадим двумерный массив
//в массиве 1) src, 2) alt 3) title 4) figcaption
let arrayPicture = [["wwwroot/img/1.jpg", "Фотография Санкт-Петербурга", "Дворцовый мост", "Санкт-Петербург с открытым Дворцовым мостом и Петропавловским собором в белую ночь"],
    ["wwwroot/img/2.jpg", "Фотография Санкт-Петербурга", "Свято-Исидоровская церковь", "Вечерний Санкт-Петербург, на фоне Свято-Исидоровская церковь"],
    ["wwwroot/img/3.jpg", "Фотография Санкт-Петербурга", "Петергоф", "Фонтаны в Петергофе"],
    ["wwwroot/img/4.jpg", "Фотография Санкт-Петербурга", "Дворцовая площадь", "Люди гуляют по Дворцовой площади"]];

/*
* Запишем объект на страницу
*
* */
const writeReview = review => {
    let likeCounter = '';

    // Если публикуется отзыв - добавляем ему кнопку с лайками.
    if (review.hasOwnProperty('rate')) {

        // Генерим идентификатор комментария.
        let commentId = Math.random();
        // Для кнопки лайков добавляем: идентификатор, атрибут onclick для передачи идентификатора в функцию, значок лайка, и само значение счётчика отделяем пробелом
        // Также мы добавили стиль, чтобы кнопка смотрелась лучше и не имела рамок
        likeCounter += '<button id="' + commentId + '" style="border: none" onclick="addLike(this.id)">' + `❤️ ${review.rate}</button>`
    }
    // Запишем результат 
    document.getElementsByClassName('feedback')[0].innerHTML += ' <div class="review-    text">\n' + `<p> <i> <b>${review['author']}</b> ${review['date']}${likeCounter}</i></p>` + `<p>${review['text']}</p>` + '</div>';
}

/*
* Конструктор, через который создаётся комментарий
    *
* */
function Comment() {
    // Запросим имя
    this.author = prompt("Как вас зовут ?")
    if (this.author == null) {
        this.empty = true
        return
    }

    // Запросим текст
    this.text = prompt("Оставьте отзыв")
    if (this.text == null) {
        this.empty = true
        return
    }

    // Сохраним текущее время
    this.date = new Date().toLocaleString()
}

/*
* Оставить комментарий
*
* */
function addComment() {
    let comment = new Comment()

    // проверяем, успешно ли юзер осуществил ввод
    if (comment.empty) {
        return;
    }

    // Запросим, хочет ли пользователь оставить полноценный отзыв или это будет обычный комментарий
    let enableLikes = confirm('Разрешить пользователям оценивать ваш отзыв?')

    if (enableLikes) {
        // Создадим для отзыва новый объект из прототипа - комментария
        let review = Object.create(comment)
        // и добавим ему нужное свойство
        review.rate = 0;

        // Добавляем отзыв с возможностью пользовательских оценок
        writeReview(review)
    } else {
        // Добавим простой комментарий без возможности оценки
        writeReview(comment)
    }
}

/*
* Увеличивает счётчик лайков
*
* */
function addLike(id) {
    // Найдём нужный элемент по id
    let element = document.getElementById(id);

    // Преобразуем текст элемента в массив, разбив его по пробелам (так как счётчик лайков у нас отделен от символа ❤️пробелом)
    let array = element.innerText.split(' ')

    // Вытащим искомое значение счётчика и сразу же преобразуем его в число, так как
    // при сложении любого значения со строкой в JS будет строка, а нам этого не требуется
    let resultNum = parseInt(array[array.length - 1], 10);

    // Увеличим счётчик
    resultNum += 1

    // Сохраним измененное значение обратно в массив
    array[array.length - 1] = `${resultNum}`

    // Обновим текст элемента
    element.innerText = array.join(' ')
}

/*
* Покажем следующую картинку города
*
* */
function addPhotoCities() {
    iArrPicture++;
    if (iArrPicture >= 4) iArrPicture = 0;
    const customDiv = document.querySelector('#idPictureAbout');
    customDiv.setAttribute('src', arrayPicture[iArrPicture][0]); //Меняем src
    customDiv.setAttribute('alt', arrayPicture[iArrPicture][1]); //Меняем alt
    customDiv.setAttribute('title', arrayPicture[iArrPicture][2]); //Меняем title
    const customFigcaption = document.querySelector('#idFigcaptionAbout');
    customFigcaption.innerText = arrayPicture[iArrPicture][3];
}