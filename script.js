// console.log(window.locationbar); //проверка наличия адресной строки
// console.log(window.innerWidth); //внутренняя ширина окна браузера
// console.log(window.innerHeight); // внутренняя высота окна браузера
// console.log(screen.width); //  ширина экрана 
// console.log(screen.height); // высота экрана
// console.log(screen.availWidth); //возвращает ширину экрана пользователя без доп панелей
// console.log(screen.availHeight); //высота экрана пользователя без доп панелей
// console.log(screen.colorDepth); //глубина цвета

// навигатор не надежный и устаревший
// console.log(navigator.language); //язык браузера
// console.log(navigator.appName); // название браузера
// console.log(navigator.appCodeName); //кодовое название браузера
// console.log(navigator.onLine); //подключен ли браузер к интернету
// console.log(navigator.platform); // операционная система
// console.log(navigator.userAgent); // общая инфа о клиенте 
// location.href = 'https://newlxp.ru/dashboard'; //перенпровление пользователя

// alert('Сообщение')//окно с предупреждением
// confirm('Есть ли вам 18 лет?');//окно с подтверждением
// prompt('Введите свое имя');//окно с предложением ввода

// find('ipsum');//находит и выделяет фрагмент текста

// print();//открывает печать
// window.open('','_blank','width=200,height=200')//открывает окно вспл.

// let newWindow=window.open('','_blank','width=200,height=200');
// newWindow.moweTo(200,100);

// window.document.write('<h1>Заголовок</h1>');
// setTimeout(()=>{
//     alert('Прошло 3 секунды');
// },3000);

// let count = 0;
// let timerID = setInterval(() => {
//     if (count <=10) {
//     document.write(count)
//     count++;
//     }else{
//         clearInterval(timerID);
//     }
// }, 1000); //идет как таймер и каждую секунду добовляет по 1 цифре от 1 до 10

// практическая 1
// let newWindow = window.open('', '_blank', 'width=300,height=200');
// setTimeout(() => {
//     newWindow.document.write('<p>шаг 1</p>');
// }, 2000);
// setTimeout(() => {
//     newWindow.document.write('<p>шаг 2</p>');
// }, 5000);
// setTimeout(() => {
//     newWindow.document.write('<p>шаг 3</p>');
// }, 8000);
// setTimeout(() => {
//     window.location.href ='https://newlxp.ru/dashboard';
// }, 3000);

// let color= prompt('какой цвет фона вы хотите')
// document.body.style.backgroundColor=color;

// let color = prompt('какую тему ты хочешь:светлая/темная');
// if (color === 'темная') {
//   document.body.style.backgroundColor = 'darkblue';
//   document.body.style.color = 'white';
// } else if (color === 'светлая') {
//   document.body.style.backgroundColor = 'lightblue';
// }


// console.log(document.body.childNodes);//возвращает все дочерние узлы
// let div = document.body.childNodes[1];
// console.log(div.childNodes); // все дочерние узлы
// console.log(div.nodeType); // тип узла
// console.log(div.nodeName); // название узла
// console.log(div.parentNode); // родительский узел


// Пара 3 поиск элементов 
// document.body.childNodes[1];
// document.getElementById('block'); // поиск по id
// console.log(document.getElementById('block'))
// document.getElementsByTagName('li') // поиск элементов по тегу
// console.log(document.getElementsByTagName('li'))
// document.getElementsByTagName('li')[0].style.color='red'
// let li=document.getElementsByTagName('li')
// for (let i= 0; i < li.length; i++ ) {
//     li[i].style.color = 'red';
// }
//     document.getElementsByClassName('text')// поиск по классу
//     let texts= document.getElementsByClassName('text')
//     texts[0].style.color ='green'

// document.querySelector('button'); // находит первый элемент по селектору 
// document.querySelector('button').style.backgroundColor = 'red';
// let buttons= document.querySelectorAll('button') // находим все элементы по селектору 
// for (let button  of buttons) {
//     button.style.backgroundColor = 'blue';
// }

// let cards = document.querySelectorAll('.card');
// for (let i = 0; i < cards.length; i++){
//   cards[i].style.backgroundColor='lightgreen';
//   cards[i].style.border = '1px solid green';
// }

// let active = document.querySelector('.card.active')
// active.style.backgroundColor = 'pink';
// active.style.border = '2px solid red';

// let activimg = active.querySelector('img');
// activimg.style.width = '250px'

// Пара 4 Изменение и добавлениме содержимого сайта 
// let div = document.querySelector('div')
// console.log(div.innerHTML); //внутренее содержимое 
// div.innerHTML += '<p> Абзац</p>'; //Добавить или заменить строку (если написать += веведет и заголовок и абзац, а есл и без + то будет просто абзац)
// let userInputn = confirm('Вы хотите увидеть картинку с котом?');
// if (userInputn) {
//     div.innerHTML= 
//     '<img src= "https://i.pinimg.com/236x/36/ec/32/36ec325671b3e4b81c0afa958a0641e4.jpg">'
// }


// let div = document.querySelector('div')
// console.log(div.innerHTML); //внутренее содержимое 
// console.log(div.outerHTML); //внутреннее содержимое + сам эдемент 

// let h1 = document.querySelector('h1');
// console.log(h1.textContent); //текстовый контент элемента
// h1.textContent = 'Новый заголовок';

// let h1 = document.querySelector('h1');
// let username = prompt('Введите свое имя:')
// h1.textContent = (Привет, ${username})


// let h1 = document.querySelector('h1');
// h1.hidden =false;

// let h1 = document.querySelector('h1');
// setInterval(() => {
//     h1.hidden =!h1.hidden
// }, 1000);


// let img = document.querySelector('img');
// setInterval(() => {
//     img.hidden =!img.hidden
// }, 100);

// задание 
// let products = prompt('сколько товаров?');
// let cards = document.getElementById('cards');

// for (let i = 1; i <= products; i++){
//   let name = prompt(введите название товара ${i});
//   let price = prompt(введите цену товара ${i});
//   cards.innerHTML += <div>название: ${name}<br>цена: ${price}</div>;
// }

// 14.02
// let div =document.createElement('h1');//создание элемента
// div.textContent='Заголовок';
// //методы  вставки
// document.body.append(div);
// let li=document.createElement('li');
// li.textContent='hello';
// let ul = document.queryselector('ul');
// //ul. append(li); // добавление элемента в конец списка 
// //ul.prepend(11); // добавление элемента в начало списка 
// //ul.before(11); // добавление элемента перед списком 11 
// // ul.after(1i); // добавление элемента после списка
// //ul.replacewith(11); // элемент заменяет список
// u1. insertadjacentHTML ('beforebegin', '<11>3</11›'); // добавление элемента перед списком
// ul.insertAdjacentHTML(' afterbegin','<1i>4</11>');// добавление элемента в начало списка
// ul.insertAdjacentHTML('beforeend','<1i>5</l1›');// добавление элемента в конец списка
// ul. insertAdjacentHTML ('afterend', ' <11>6</l1›'); // добавление элемента после списка
// доп задание
// const products = [
//     { title: "Яблоко", price: 500 },
//     { title: "Груша", price: 1200 },
//     { title: "Слива", price: 300 }
// ];
// let box = document.getElementById('block');
// if (!box) {
//     console.error('элемент с id "продукт" не найден');
// } else {
//     for (let product of products) {
//         let productCard = document.createElement('div');
//         productCard.innerHTML = `<h3>${product.title}</h3><p>${product.price} рублей</p>`;
//         box.append(productCard);
//     }
// }
// кт1
// const numbers=[];
// let index=0
// for (let i=0;i<30;i++){
//     numbers.push(Math.floor(Math.random()*100));
// };
// let table=document.createElement('table')
// for (let row = 0; row < 5; row++) {
//             const tr = document.createElement('tr');

//    for (let col = 0; col < 6; col++) {
//                 const td = document.createElement('td');
//                 const value = numbers[index++];
//                 td.textContent = value;
//                 if (value >= 50) {
//                     td.classList.add('pink');
//                 }
//                  tr.append(td);
//    }

// table.append(tr);
//             }
//         document.body.append(table);

// 21.01
// let h1=document.createElement('h1');
// h1.textContent='Hello';
// document.body.append(h1);
// h1.className='title';
// // <h1 class='title>'Hello'</h1>
// console.log(h1.className);
// // Методы объекта classList
// console.log(h1.classList) //список классов элемента в виде строки
// h1.classList.add('red');//добавление нового класса
// h1.classList.remove('title');//удаление класса
// h1.classList.contains('red'); //проверка наличия класса
// console.log(h1.classList.contains('red'));//проверка наличия класса
// h1.classList.toggle('green')//добавляет класс,если его нет,иначе удаляет

// тема светлая и темная
// setTimeout(()=>{
// let userInput = confirm('Включить темную тему?')
// if (userInput){
//     document.body.classList.remove('light');
//     document.body.classList.add('dark');
// }
// },200);

//  доп задание:
//  let movies = document.querySelectorAll('.movie');
//     for (let i = 0; i < movies.length; i++) {
//         let stars = movies[i].textContent.split(' ')[0].length;
//         if (stars === 5) {
//             movies[i].classList.add('top');
//         } else if (stars >= 3) {
//             movies[i].classList.add('good');
//         } else {
//             movies[i].classList.add('bad');
//         }
//     }

// кт2
// const cats = [
//     {
//         "name": "Лара",
//         "img_link": "https://www.friendforpet.ru/api/sites/default/files/2021-09/167200DD-A44F-4845-8D4D-ACCFC180165A.jpeg",
//         "age": 8,
//         "rate": 7,
//         "favourite": false,
//         "description": "Лара – шотландская вислоухая, у нее остеохондродисплазия. Лара спокойная, очень ласковая и контактная. Болезнь не лечится и специального ухода не нужно.",
//         "id": 1
//     },
//     {
//         "name": "Базиль",
//         "img_link": "https://www.friendforpet.ru/api/sites/default/files/2022-01/064AEBCB-45EC-4CE7-AB13-C65F10F00B7B.jpeg",
//         "age": 2,
//         "rate": 10,
//         "favourite": false,
//         "description": "Внимательный, активный и ласковый. Любит играть, катать мяч, и мурчать на пледе рядом с людьми! Прилично воспитан, приучен к лотку. Вакцинирован, имеет ветеринарный паспорт.",
//         "id": 2
//     },
//     {
//         "name": "Риш",
//         "img_link": "https://www.friendforpet.ru/api/sites/default/files/2022-01/_DM34706.JPG",
//         "age": 1,
//         "rate": 10,
//         "favourite": true,
//         "description": "Риш любит лесенки, канаты. Очень активный и дружелюбный кот. Риш полностью здоров, привит, кастрирован. Использует лоточек и очень аккуратен.",
//         "id": 3
//     },
//     {
//         "name": "Элли",
//         "img_link": "https://www.friendforpet.ru/api/sites/default/files/2022-01/1_25.jpg",
//         "age": 4,
//         "rate": 8,
//         "favourite": false,
//         "description": "Элли обладает мягким и добрым характером. Очень любит всевозможные лакомства и вкусно покушать. Не доверяет людям, потребуется время, чтобы стать ей другом. Приучена к лотку и когтеточке",
//         "id": 4
//     },
//     {
//         "name": "Чарли",
//         "img_link": "https://www.friendforpet.ru/api/sites/default/files/2022-01/%D0%BB%D0%B5%D0%B2%D0%B83_%D0%B0%D0%BB%D0%B5%D0%BA%D1%81.jpg",
//         "age": 1,
//         "rate": 8,
//         "favourite": false,
//         "description": "Чёрно-белый юный котофилософ очень любит размышлять и быть наедине. Пока что не доверяет людям, не агрессивный. Ладит с другими животными, приучен к лотку и когтеточке",
//         "id": 5
//     },
//     {
//         "name": "Стефани",
//         "img_link": "https://www.friendforpet.ru/api/sites/default/files/2022-01/4_30.jpg",
//         "age": 6,
//         "rate": 9,
//         "favourite": false,
//         "description": "Прелестная Стефани – трогательная, добродушная и очень-очень общительная девочка как никто другой нуждается в заботе и любви. Приучена к лотку и когтеточке",
//         "id": 6
//     },
//     {
//         "name": "Дуся",
//         "img_link": "https://www.friendforpet.ru/api/sites/default/files/2022-02/B1444207-6EE3-4BA4-97F7-2F9666AE2F63.jpeg",
//         "age": 1,
//         "rate": 9,
//         "favourite": false,
//         "description": "Дусеньке около 1 года с небольшим, здорова, привита, стерилизована. Лоточек и когтеточку знает прекрасно. Очень общительная и нежная, хочет постоянного внимания.",
//         "id": 7
//     },
//     {
//         "name": "Бруно",
//         "img_link": "https://www.friendforpet.ru/api/sites/default/files/2022-01/IMG-20211223-WA0049.jpg",
//         "age": 1,
//         "rate": 10,
//         "favourite": false,
//         "description": "Очаровательный активный кот Бруно, находится в постоянном движении! Очаровательный и ласковый кот. Приучен к лотку, ладит с другими котами, привит.",
//         "id": 8
//     },
//     {
//         "name": "Лара",
//         "img_link": "https://www.friendforpet.ru/api/sites/default/files/2022-01/%D1%81%D0%B2%D0%B5%D1%82%D0%BB%D1%8F%D1%87%D0%BE%D0%BA4_%D0%B0%D0%BB%D0%B5%D0%BA%D1%81.jpg",
//         "age": 1,
//         "rate": 9,
//         "favourite": true,
//         "description": "Немного боязливый, но очень добрый и нежный кот Светлячок. Приучен к лотку и когтеточке, ладит с детьми, привит. Станет вам хорошим другом",
//         "id": 9
//     }
// ]
// const kotiki = document.getElementById("cats");
// for (let i = 0; i < cats.length; i++) {
//     let cat = cats[i];
//     let ageWord;
//     let lastTwo = cat.age % 100;
//     let last = cat.age % 10;
//     if (lastTwo >= 11 && lastTwo <= 14) {
//         ageWord = "лет";
//     } else if (last === 1) {
//         ageWord = "год";
//     } else if (last >= 2 && last <= 4) {
//         ageWord = "года";
//     } else {
//         ageWord = "лет";
//     }
//     let stars = "";
//     for (let j = 1; j <= 10; j++) {
//         if (j <= cat.rate) {
//             stars += "★";
//         } 
//     }
//     let card = document.createElement("div");
//     if (cat.favourite) {
//         card.className = "cat fav";
//     } else {
//         card.className = "cat";
//     }
//     card.innerHTML = `
//         <img src="${cat.img_link}" alt="${cat.name}" width="200">
//         <h3>${cat.name}</h3>
//         <p>Возраст: ${cat.age} ${ageWord}</p>
//         <p>Рейтинг: ${stars}</p>
//         <p>${cat.description}</p>
//     `;
//     kotiki.appendChild(card);
// }


// 7 марта
// btn.addEventListener('click', () => {
//     btn.style.backgroundColor = 'red';
// })
// text.addEventListener('dblckick', () => {
//     text.style.color = 'blue';
// });
// button2.addEventListener('mousedown', () => {
//     document.body.style.backgroundColor = 'green';
// });
// button2.addEventListener('mouseup', () => {
//     document.body.style.backgroundColor = 'red';
// })
// // let button = document.getElementById('btn');
// // let removebtn = document.getElementById('removebtn');
// // button.addEventListener('click', () => {
// //     document.body.style.backgroundColor = 'blue';
// // });
// // button.addEventListener('click', () => {
// //     button.style.width = '300px'
// // });
// // button.addEventListener('click', handler);
// // function handler() {
// //     document.body.style.backgroundColor = 'blue';
// // }
// // removebtn.addEventListener('click', () => {
// //     button.removeEventListener('click', handler); // удаление обработчика событий
// // });
// // каждый раз когда происходит любое событие - браузер создаёт объект события
// // в котором хранятся доп. параметры о событии
// // function handler(event) {
// //     console.log(event.type); 
// //     console.log(event.target); //элемент на котором произошло событие
// // }
// // каждый элемент списка подсвечивался при клике
// let elements = document.querySelectorAll('li');
// let list = document.getElementById('list');
// for (let element of elements){
//     element.addEventListener('click', handleclick)
// }
// function handleclick(event){
//     elements.forEach((element) => {
//         element.style.backgroundColor = '';
//     })
//     event.target.style.backgroundColor = 'red';
// }
// Делегирование событий - это техника в JavaScript, при которой обработчик события навешивается на родительский элемент, а не на каждый дочерний элемент отдельно.
// grandparent.addEventListener('click', () => {
//     grandparent.style.borderColor = 'yellow';
// });
// parent.addEventListener('click', () => {
//     parent.style.borderColor = 'red';
// });
// child.addEventListener('click', () => {
//     child.style.borderColor = 'blue';
// });

// 14 марта
// Метод closest
// let list = document.querySelector('ul');//находим список
// list.addEventListener('click',function(event){
//     if (event.target.tagName =='BUTTON'){
//         event.target.closest('li').remove();//удаляем элемент списка
//     }
// });

// доп задание 
// let list = document.querySelector('ul');
// list.addEventListener('click', function(event) {
//     if (event.target.tagName === 'BUTTON') {
//         event.target.closest('li').style.textDecoration="line-through"
//     }
// });
// list.addEventListener('dblclick', function(event) {
//     if (event.target.tagName === 'BUTTON') {
//          event.target.closest('li').remove();
//     }
// });

// кт 3
// let menu = document.getElementById('menu');
// menu.addEventListener('click', function(event) {
//     let li = event.target.closest('li');
//     if (!li) return;
//     let  submenu = li.querySelector('ul');
//     if (submenu) {
//         submenu.hidden = !submenu.hidden;
//     }
// });

// 21.03 событие клавиатуры
// keydown - нажатие клавиши на клавиатуре
// keyup - отпускание клавиши на клавиатуре

// document.addEventListener('keydown',function(){
//     alert('вы нажали на клавишу');
// });

// document.addEventListener('keydown', function(even) {
//    console.log(even);
// });

// предотвратить деймтвие браузера по умолчанию
// document.addEventListener('keydown', function(even) {
//    if(event.key == 's'&&  event.ctrlKey){
//     event.preventDefault();
//    }
// });

// let text = document.querySelector('h1')
// document.addEventListener('keydown',function(event){
//     text.textContent = event.key;
// });

// let square = document.querySelector('div');
// let x = 0;
// let y = 0;
// let sp =1;
// document.addEventListener('keydown', function (event) {
//      if(event.shiftKey){
//      sp=600;
//      };
//     if (event.key == 'ArrowUp') {
//         y-=10*sp;
//     }
//     else if(event.key == 'ArrowDown'){
//         y +=10*sp;
//     }
//     else if(event.key == 'ArrowLeft'){
//         x -=10*sp;
//     }
//     else if(event.key == 'ArrowRight'){
//         x +=10*sp;
//     };
//     square.style.transform =`translate(${x}px, ${y}px)`;//интерполяция
// });

// доп задание
// let key = document.querySelector('.key');
// let ctrl = document.querySelector('.ctrl');
// let shift = document.querySelector('.shift');
// let alt = document.querySelector('.alt');
// let msg = document.querySelector('.message');

// document.addEventListener('keydown', function(event){
//     key.textContent = event.key;
//     ctrl.textContent = event.ctrlKey;
//     shift.textContent = event.shiftKey;
//     alt.textContent = event.altKey;

//     if (event.key === 'Enter') {
//         msg.textContent = 'Отправка!';
//     } else {
//         msg.textContent = '';
//     }
// });

// события ввода
// input - срабатывает при вводе символа
// change - срабатывает когда эл. теряет фокус 
// или при окончании изменения элемента(работает со всеми типа инпута)

// let input = document.querySelector('input');
// input.addEventListener('change', function(event){
//     console.log(event.target.value);
// });

// сделать счетчик символов в поле ввода

// let input = document.querySelector('input');
// let counter = document.createElement('div');
// counter.textContent = 'Символов: 0';
// input.before(counter);

// input.addEventListener('input', function(event) {
//     let length = event.target.value.length;
//     counter.textContent = Символов: ${length};
// });

// let checkbox = document.querySelector('input');
// let button = document.querySelector('button');

// checkbox.addEventListener('change', function(){
//     button.disabled = !checkbox.checked;
// });


// input, change 11.04
// получить дату и вывести ее в абзац в формате день.месяц.год

// let dateInput = document.getElementById('date')
// let result = document.getElementById('result')
// dateInput.addEventListener('change',function(event){
// console.log(event.target.value);//вывод в консоль выбранная дата
// }); 

// let dateInput = document.getElementById('date')
// let result = document.getElementById('result')
// dateInput.addEventListener('change',function(event){
//     let date = event.target.value;
//     let dateArray = date.split('-');//[2024,06,03]
//     let day = dateArray[2];
//     let month = dateArray[1];
//     let year = dateArray[0];
//     result.textContent =`${day}.${month}.${year}`
// });

// let input = document.getElementById('input');
// let text = document.getElementById('text');
// text.addEventListener('copy',function(event){
//      event.preventDefault();//запрещение копирования
//      alert('Копировать запрещено')
// });
// input.addEventListener('paste',function(event){
//     event.preventDefault();//запрещаем вставку
// });
// input.addEventListener('cut',function(event){
//     event.preventDefault();//запрещаем вырезаем текста
// });


// const taskInput = document.getElementById('taskInput');
// const addBtn = document.getElementById('addBtn');
// const taskList = document.getElementById('taskList');

// function addTask() {
//     let text = taskInput.value;
//     if (text === "") return;
   
//     let taskDiv = document.createElement('div');
//     taskDiv.className = 'task-item';   
//     taskDiv.textContent = text;     
    
//     taskDiv.ondblclick = function() {
//         taskDiv.remove();   
//     };
    
//     taskList.appendChild(taskDiv);
//     taskInput.value = "";
// }

// addBtn.onclick = addTask;

// кт банковская карта
// let bank = document.getElementById('bank');
// let payment = document.getElementById('payment');
// let cardNumber = document.getElementById('cardNumber');
// let  holder = document.getElementById('holder');
// let expiry = document.getElementById('expiry');
// let form = document.getElementById('cardForm');

// let previewBank = document.getElementById('previewBank');
// let previewPayment = document.getElementById('previewPayment');
// let previewNumber = document.getElementById('previewNumber');
// let previewHolder = document.getElementById('previewHolder');
// let previewExpiry = document.getElementById('previewExpiry');

// let tableBody = document.getElementById('tableBody');
// let formError = document.getElementById('formError');

// function updatePreview() {

//     previewBank.innerText =
//         bank.value || 'БАНК';

//     previewPayment.innerText =
//         payment.value || 'СИСТЕМА';

//     let num = cardNumber.value.replace(/\D/g, '');

//     let formatted = '';

//     for (let i = 0; i < num.length; i++) {

//         if (i > 0 && i % 4 === 0) {
//             formatted += ' ';
//         }

//         formatted += num[i];
//     }

//     previewNumber.innerText =
//         formatted || '**** **** **** ****';

//     previewHolder.innerText =
//         holder.value.trim().toUpperCase() || 'ИМЯ';

//     previewExpiry.innerText =
//         expiry.value.trim() || 'MM/YY';
// }

// function validateForm() {

//     if (!bank.value) {
//         return 'Выберите банк';
//     }

//     if (!payment.value) {
//         return 'Выберите платёжную систему';
//     }

//     const num = cardNumber.value.replace(/\D/g, '');

//     if (num.length !== 16) {
//         return 'Номер карты должен содержать 16 цифр';
//     }

//     const name = holder.value.trim();

//     if (name === '') {
//         return 'Введите имя держателя';
//     }

//     if (!/^[A-Za-zА-Яа-я\s]+$/.test(name)) {
//         return 'Имя должно содержать только буквы';
//     }

//     if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(expiry.value.trim())) {
//         return 'Введите срок в формате ММ/ГГ';
//     }

//     return '';
// }

// function addToTable() {

//     if (
//         tableBody.children.length === 1 &&
//         tableBody.innerText.includes('Нет добавленных карт')
//     ) {
//         tableBody.innerHTML = '';
//     }

//     const row = tableBody.insertRow();

//     row.insertCell(0).innerText = bank.value;

//     row.insertCell(1).innerText = payment.value;

//     const num = cardNumber.value.replace(/\D/g, '');

//     let formatted = '';

//     for (let i = 0; i < num.length; i += 4) {
//         formatted += num.substr(i, 4) + ' ';
//     }

//     row.insertCell(2).innerText = formatted.trim();

//     row.insertCell(3).innerText =
//         holder.value.trim().toUpperCase();

//     row.insertCell(4).innerText =
//         expiry.value.trim();
// }

// function resetForm() {

//     bank.selectedIndex = 0;
//     payment.selectedIndex = 0;

//     cardNumber.value = '';
//     holder.value = '';
//     expiry.value = '';

//     formError.innerText = '';

//     updatePreview();
// }

// form.addEventListener('submit', function(e) {

//     e.preventDefault();

//     const error = validateForm();

//     if (error) {

//         formError.innerText = error;

//     } else {

//         formError.innerText = '';

//         addToTable();

//         resetForm();
//     }
// });

// cardNumber.addEventListener('input', function(e) {

//     e.target.value =
//         e.target.value.replace(/\D/g, '').slice(0, 16);

//     updatePreview();
// });

// holder.addEventListener('input', updatePreview);
// expiry.addEventListener('input', updatePreview);

// bank.addEventListener('change', updatePreview);
// payment.addEventListener('change', updatePreview);

// updatePreview();

// сайт
const products = [
    { id: 1, name: "Платье", price: 4566666, category: "clothing", image: "https://i.pinimg.com/736x/9f/8a/49/9f8a493262165dad6a482a631f35356a.jpg" },
    { id: 2, name: "Брюки", price: 90000000, category: "clothing", image: "https://i.pinimg.com/1200x/d2/8c/54/d28c540b5c03f2cdedfb417cb6530a65.jpg" },
    { id: 3, name: "Блузка", price: 1999989989898999, category: "clothing", image: "https://i.pinimg.com/736x/aa/db/24/aadb244957e08ca306568e5105162884.jpg" },
    { id: 4, name: "Балетки", price: 676767676, category: "shoes", image: "https://i.pinimg.com/736x/8c/46/67/8c4667d600e2e622ad4ad4676fd86f47.jpg" },
    { id: 5, name: "Лабутены", price: 12000000, category: "shoes", image: "https://i.pinimg.com/736x/2d/2d/53/2d2d53dd581d53923a563e9323cb1141.jpg" },
    { id: 6, name: "Сумка-тоут", price: 8787888787, category: "accessories", image: "https://i.pinimg.com/1200x/e8/d3/51/e8d351241967fd98750e1368b4a0a26d.jpg" },
    { id: 7, name: "Солнцезащитные очки", price: 3443436666666, category: "accessories", image: "https://i.pinimg.com/736x/a3/32/66/a332667394baf8ecc58254b74b1a55b8.jpg" }
];

let cart = [];   
function saveCart() {
    localStorage.setItem('fif_cart', JSON.stringify(cart));
}

function loadCart() {
    let saved = localStorage.getItem('fif_cart');
    cart = saved ? JSON.parse(saved) : [];
    updateCartUI(); 
}

function addToCart(productId) {
    let existing = cart.find(item => item.id === productId);
    if (existing) {
        existing.quantity++;
    } else {
        cart.push({ id: productId, quantity: 1 });
    }
    saveCart();
    updateCartUI();
    showToast("Добавлено в корзину");   
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCart();
    updateCartUI();
}

function updateQuantity(productId, delta) {
    let item = cart.find(i => i.id === productId);
    if (item) {
        item.quantity += delta;
        if (item.quantity <= 0) {
            removeFromCart(productId);
        } else {
            saveCart();
            updateCartUI();
        }
    }
}

function getCartTotal() {
    return cart.reduce((sum, item) => {
        let product = products.find(p => p.id === item.id);
        return sum + (product ? product.price * item.quantity : 0);
    }, 0);
}

function updateCartUI() {
    let count = cart.reduce((sum, item) => sum + item.quantity, 0);
    document.getElementById('cartCount').innerText = count;
    renderCartModal();   
}

function renderCartModal() {
    let container = document.getElementById('cartItemsList');
    if (!container) return;
    if (cart.length === 0) {
        container.innerHTML = '<li style="text-align:center; padding:20px;">Корзина пуста</li>';
        document.getElementById('cartTotalPrice').innerText = 'Итого: 0 ₽';
        return;
    }
    let html = '';
    cart.forEach(item => {
        let product = products.find(p => p.id === item.id);
        if (!product) return;
        html += `
            <li class="cart-item">
                <div>
                    <strong>${product.name}</strong><br>
                    ${product.price} ₽
                </div>
                <div class="cart-item-quantity">
                    <button class="qty-btn" data-id="${item.id}" data-delta="-1">-</button>
                    <span>${item.quantity}</span>
                    <button class="qty-btn" data-id="${item.id}" data-delta="1">+</button>
                    <button class="remove-item" data-id="${item.id}"><i class="fas fa-trash-alt"></i></button>
                </div>
            </li>
        `;
    });
    container.innerHTML = html;
    document.getElementById('cartTotalPrice').innerHTML = `Итого: ${getCartTotal().toLocaleString()} ₽`;

    document.querySelectorAll('.qty-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            let id = parseInt(btn.dataset.id);
            let delta = parseInt(btn.dataset.delta);
            updateQuantity(id, delta);
        });
    });
    document.querySelectorAll('.remove-item').forEach(btn => {
        btn.addEventListener('click', () => {
            let id = parseInt(btn.dataset.id);
            removeFromCart(id);
        });
    });
}

function renderProductsByCategory(category) {
    let filtered = products.filter(p => p.category === category);
    let container = document.getElementById('productsContainer');
    container.innerHTML = '';
    filtered.forEach(product => {
        let card = document.createElement('article');
        card.className = 'product-card';
        card.innerHTML = `
            <img src="${product.image}" alt="${product.name}" loading="lazy">
            <div class="product-info">
                <h3 class="product-title">${product.name}</h3>
                <div class="product-price">${product.price.toLocaleString()} ₽</div>
                <button class="add-to-cart" data-id="${product.id}">В корзину</button>
            </div>
        `;
        container.appendChild(card);
    });
    document.querySelectorAll('.add-to-cart').forEach(btn => {
        btn.addEventListener('click', () => {
            let id = parseInt(btn.dataset.id);
            addToCart(id);
        });
    });
}

function initTabs() {
    let btns = document.querySelectorAll('.tab-btn');
    btns.forEach(btn => {
        btn.addEventListener('click', () => {
            btns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            let category = btn.dataset.cat;  
            renderProductsByCategory(category);
        });
    });
    renderProductsByCategory('clothing');
}

const reviews = [
    { text: "Люблю этот магазин! Вещи невероятно качественные, а доставка быстрая. Стала постоянной клиенткой", author: "Анна К.", stars: 5 },
    { text: "Платье сидит как влитое, получила кучу комплиментов. Обязательно закажу ещё!", author: "Екатерина П.", stars: 5 },
    { text: "Отличный сервис, помогли с размером. Сумка просто шикарная!", author: "Мария В.", stars: 4 },
    { text: "Очень стильные вещи, не боюсь выглядеть уникально. Спасибо FiF!", author: "Алиса Д.", stars: 5 }
];
let currentReviewIndex = 0;   

function renderStars(rating) {
    let starsHtml = '';
    for (let i = 1; i <= 5; i++) {
        starsHtml += i <= rating ? '<i class="fas fa-star"></i>' : '<i class="far fa-star"></i>';
    }
    return starsHtml;
}

function updateSlider() {
    let review = reviews[currentReviewIndex];
    document.getElementById('reviewText').innerText = review.text;
    document.getElementById('reviewAuthor').innerText = review.author;
    document.getElementById('reviewStars').innerHTML = renderStars(review.stars);
    let dotsContainer = document.getElementById('dotsContainer');
    dotsContainer.innerHTML = '';
    reviews.forEach((_, idx) => {
        let dot = document.createElement('span');
        dot.classList.add('dot');
        if (idx === currentReviewIndex) dot.classList.add('active');
        dot.addEventListener('click', () => {
            currentReviewIndex = idx;
            updateSlider();
        });
        dotsContainer.appendChild(dot);
    });
}

function initSlider() {
    updateSlider();
    document.getElementById('prevBtn').addEventListener('click', () => {
        currentReviewIndex = (currentReviewIndex - 1 + reviews.length) % reviews.length;
        updateSlider();
    });
    document.getElementById('nextBtn').addEventListener('click', () => {
        currentReviewIndex = (currentReviewIndex + 1) % reviews.length;
        updateSlider();
    });
}

function initAccordion() {
    let faqItems = document.querySelectorAll('.faq-item');
    faqItems.forEach(item => {
        let question = item.querySelector('.faq-question');
        question.addEventListener('click', () => {
            let isActive = item.classList.contains('active');
            faqItems.forEach(i => i.classList.remove('active'));
            if (!isActive) {
                item.classList.add('active');
            }
        });
    });
}

function initForm() {
    let form = document.getElementById('subscribeForm');
    let messageDiv = document.getElementById('formMessage');
    form.addEventListener('submit', (e) => {
        e.preventDefault();  
        let emailInput = document.getElementById('emailInput');
        let email = emailInput.value.trim();
        let emailPattern = /^[^\s@]+@([^\s@]+\.)+[^\s@]+$/;  
        if (!email) {
            messageDiv.innerHTML = 'Введите email, пожалуйста.';
            messageDiv.style.color = '#c44569';
        } else if (!emailPattern.test(email)) {
            messageDiv.innerHTML = 'Введите корректный email (пример: name@domain.com)';
            messageDiv.style.color = '#c44569';
        } else {
            messageDiv.innerHTML = 'Спасибо! Скидка 10% уже на твоей почте';
            messageDiv.style.color = '#2d8c5a';
            emailInput.value = '';   
            setTimeout(() => {
                messageDiv.innerHTML = '';
            }, 3000);
        }
    });
}

function initModal() {
    let modal = document.getElementById('cartModal');
    let cartIcon = document.getElementById('cartIcon');
    let closeBtn = document.getElementById('closeModalBtn');
    cartIcon.addEventListener('click', () => {
        renderCartModal();   
        modal.style.display = 'flex';
    });
    closeBtn.addEventListener('click', () => {
        modal.style.display = 'none';
    });
    window.addEventListener('click', (e) => {
        if (e.target === modal) modal.style.display = 'none';
    });
}
function showToast(message) {
    let toast = document.createElement('div');
    toast.className = 'toast-msg';
    toast.innerText = message;
    document.body.appendChild(toast);
    setTimeout(() => {
        toast.remove();
    }, 1500);
}
document.addEventListener('DOMContentLoaded', () => {
    loadCart();        
    initTabs();        
    initSlider();      
    initAccordion();  
    initForm();       
    initModal();      
});