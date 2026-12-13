(function(){
'use strict';
var exercises=[
{id:'att-01',title:'Сканирование букв',category:'Внимание',skill:'Избирательное внимание',task:'Сколько букв «А» в строке: К А Р А М Е Л Ь А К А Ц И Я?',answer:'4',explanation:'Нужно последовательно просканировать строку и не пересчитывать уже просмотренные символы.'},
{id:'att-02',title:'Найди лишнее',category:'Внимание',skill:'Классификация',task:'Какое слово не подходит: сосна, берёза, дуб, ромашка, клён?',answer:'ромашка',explanation:'Ромашка — травянистое растение, остальные — деревья.'},
{id:'att-03',title:'Целевой символ',category:'Внимание',skill:'Концентрация',task:'Посчитай цифры 7: 7 2 9 7 4 1 7 7 3 8 2 7 5 0 7',answer:'6',explanation:'Последовательно проверь все 15 позиций: целевой символ встречается шесть раз.'},
{id:'att-04',title:'Сравнение деталей',category:'Внимание',skill:'Точность наблюдения',task:'Какая пара полностью совпадает: 1) K8M-42Q / K8N-42Q; 2) P7R-19A / P7R-19A; 3) T3V-6B2 / T3V-682? Ответь номером.',answer:'2',explanation:'Во второй паре совпадают все символы.'},
{id:'att-05',title:'Счёт в обратном порядке',category:'Внимание',skill:'Устойчивое внимание',task:'Назови числа от 30 до 18 в обратном порядке, пропуская числа, которые делятся на 3. Введи оставшиеся числа через пробел.',answer:'29 28 26 25 23 22 20 19',explanation:'Из последовательности исключены 30, 27, 24, 21 и 18.'},

{id:'mem-01',title:'Обратная последовательность',category:'Память',skill:'Рабочая память',display:'4 · 8 · 1 · 6 · 3',task:'Введи показанные цифры в обратном порядке.',answer:'36184',explanation:'Рабочая память удерживает последовательность и преобразует её по правилу.'},
{id:'mem-02',title:'Порядок слов',category:'Память',skill:'Вербальная память',display:'маяк · груша · поезд · облако · ключ',task:'Введи пять слов в том же порядке через пробел.',answer:'маяк груша поезд облако ключ',explanation:'Проверяется точное воспроизведение слов и их порядка.'},
{id:'mem-03',title:'Сортировка в уме',category:'Память',skill:'Обновление рабочей памяти',display:'8 · 2 · 6 · 1 · 9',task:'Введи числа по возрастанию через пробел.',answer:'1 2 6 8 9',explanation:'Нужно удержать элементы и перестроить их по заданному правилу.'},
{id:'mem-04',title:'Запомни пары',category:'Память',skill:'Ассоциативная память',display:'снег—холод; огонь—тепло; лёд—скользко; мёд—сладко',task:'Какое качество было связано со льдом?',answer:'скользко',explanation:'Связывание элементов смысловыми парами облегчает последующее извлечение.'},
{id:'mem-05',title:'Двойное преобразование',category:'Память',skill:'Манипуляция информацией',display:'3 · 1 · 4 · 2',task:'Сложи первое и последнее число, затем введи сумму.',answer:'5',explanation:'Нужно удержать позиции и выполнить преобразование без повторного показа.'},

{id:'math-01',title:'Устный счёт: сложение',category:'Математика',skill:'Числовая обработка',task:'Вычисли без калькулятора: 37 + 28 = ?',answer:'65',explanation:'Разложи 28 на 20 и 8: 37 + 20 + 8 = 65.'},
{id:'math-02',title:'Устный счёт: умножение',category:'Математика',skill:'Автоматизация вычислений',task:'Вычисли: 16 × 7 = ?',answer:'112',explanation:'10 × 7 + 6 × 7 = 70 + 42 = 112.'},
{id:'math-03',title:'Процент от числа',category:'Математика',skill:'Процентное мышление',task:'Сколько составляет 15% от 200?',answer:'30',explanation:'10% от 200 — 20, 5% — 10; вместе 30.'},
{id:'math-04',title:'Оценка результата',category:'Математика',skill:'Приближённый счёт',task:'Округли 49 × 21 до ближайшей удобной оценки: 50 × 20 = ?',answer:'1000',explanation:'Оценка помогает быстро проверить порядок величины точного результата.'},
{id:'math-05',title:'Дроби',category:'Математика',skill:'Числовые отношения',task:'Сколько будет 3/4 от 80?',answer:'60',explanation:'80 ÷ 4 = 20; 20 × 3 = 60.'},

{id:'logic-01',title:'Числовой ряд',category:'Логика',skill:'Поиск закономерностей',task:'Продолжи ряд: 2, 5, 8, 11, __',answer:'14',explanation:'Каждый следующий элемент увеличивается на 3.'},
{id:'logic-02',title:'Удваивание',category:'Логика',skill:'Индуктивное рассуждение',task:'Продолжи ряд: 3, 6, 12, 24, __',answer:'48',explanation:'Каждый элемент вдвое больше предыдущего.'},
{id:'logic-03',title:'Логический вывод',category:'Логика',skill:'Дедукция',task:'Все воробьи — птицы. Некоторые птицы не умеют летать. Следует ли, что некоторые воробьи не умеют летать? Ответь: да или нет.',answer:'нет',explanation:'Из утверждений это не следует: речь о некоторых птицах, но не обязательно о воробьях.'},
{id:'logic-04',title:'Порядок событий',category:'Логика',skill:'Причинно-временные связи',task:'Что должно произойти раньше: посадить семя, полить почву, увидеть росток? Введи три действия через запятую.',answer:'посадить семя, полить почву, увидеть росток',explanation:'Сначала семя помещают в почву, затем обеспечивают влагу, после чего при подходящих условиях появляется росток.'},
{id:'logic-05',title:'Задача на условие',category:'Логика',skill:'Условные правила',task:'Если сегодня не понедельник, завтра не среда, а сегодня вторник. Какой сегодня день?',answer:'вторник',explanation:'Условие прямо задаёт сегодняшний день; дополнительные ограничения ему не противоречат.'},

{id:'verbal-01',title:'Синоним',category:'Слова',skill:'Семантическая гибкость',task:'Подбери наиболее точный синоним к слову «точный»: верный, быстрый, громкий или редкий?',answer:'верный',explanation:'«Верный» ближе всего по смыслу к «точный» в значении правильного результата.'},
{id:'verbal-02',title:'Антоним',category:'Слова',skill:'Словарный доступ',task:'Назови антоним слова «расширять».',answer:'сужать',explanation:'«Сужать» обозначает действие, противоположное расширению.'},
{id:'verbal-03',title:'Аналогия',category:'Слова',skill:'Вербальное рассуждение',task:'Птица относится к гнезду так же, как пчела относится к ___.',answer:'улью',explanation:'Это аналогия по типичному месту обитания.'},
{id:'verbal-04',title:'Обобщение',category:'Слова',skill:'Абстрагирование',task:'Одним словом назови общую категорию: скрипка, барабан, флейта.',answer:'музыкальные инструменты',explanation:'Все три объекта относятся к музыкальным инструментам.'},
{id:'verbal-05',title:'Точное определение',category:'Слова',skill:'Понятийное мышление',task:'Как называется краткое изложение главных мыслей текста?',answer:'резюме',explanation:'Резюме передаёт основное содержание без второстепенных деталей.'},

{id:'flex-01',title:'Смена правила',category:'Гибкость',skill:'Когнитивное переключение',task:'Сначала назови чётные числа от 2 до 10 по возрастанию, затем нечётные от 9 до 1 по убыванию. Введи через пробел.',answer:'2 4 6 8 10 9 7 5 3 1',explanation:'Нужно переключить правило после завершения первой последовательности.'},
{id:'flex-02',title:'Чередование категорий',category:'Гибкость',skill:'Переключение категорий',task:'Чередуй «животное» и «город»: кошка, Париж, собака, ___. Какой тип слова нужен дальше?',answer:'город',explanation:'После животного, города, животного снова требуется город.'},
{id:'flex-03',title:'Другой способ',category:'Гибкость',skill:'Генерация альтернатив',task:'Назови один способ использовать пустую картонную коробку, кроме хранения вещей. Ответ — короткая фраза.',answer:'',explanation:'Здесь оценивается не единственный ответ, а самостоятельная полезная идея.' ,open:true},
{id:'flex-04',title:'Переформулирование',category:'Гибкость',skill:'Смена перспективы',task:'Переформулируй «Я не успеваю» как конкретную задачу, которую можно проверить. Ответ должен содержать действие и срок.',answer:'',explanation:'Хорошая формулировка описывает наблюдаемое действие и конкретный срок.',open:true},
{id:'flex-05',title:'Найди альтернативу',category:'Гибкость',skill:'План Б',task:'Автобус отменили. Назови один реалистичный альтернативный способ добраться до места вовремя.',answer:'',explanation:'Гибкость — это поиск подходящей альтернативы при изменении условий.',open:true},

{id:'spatial-01',title:'Направления',category:'Пространство',skill:'Пространственная ориентация',task:'Ты смотришь на север. Поверни направо, затем ещё раз направо. Куда смотришь?',answer:'юг',explanation:'Два поворота направо дают разворот на 180 градусов.'},
{id:'spatial-02',title:'Поворот фигуры',category:'Пространство',skill:'Мысленное вращение',task:'Стрелка ↑ повернулась на 90° по часовой стрелке. Куда она указывает?',answer:'→',explanation:'Поворот вверх направленной стрелки по часовой стрелке даёт направление вправо.'},
{id:'spatial-03',title:'Координаты',category:'Пространство',skill:'Ментальная карта',task:'Начни в точке (0,0), пройди 3 клетки на восток и 2 на север. Какова конечная точка?',answer:'3,2',explanation:'Восток увеличивает x, север увеличивает y.'},
{id:'spatial-04',title:'Зеркальное отражение',category:'Пространство',skill:'Зрительно-пространственное преобразование',task:'В зеркале слева направо отражается слово «КОТ». Какая буква будет крайней слева в отражении?',answer:'Т',explanation:'Зеркальное отражение меняет порядок букв: ТОК.'},
{id:'spatial-05',title:'Маршрут',category:'Пространство',skill:'Планирование пути',task:'Иди 2 шага на север, 1 на восток, 2 на юг. Где окажешься относительно старта?',answer:'1 шаг на восток',explanation:'Северные и южные перемещения взаимно компенсируются.'},

{id:'estimate-01',title:'Оценка времени',category:'Оценка',skill:'Практическая оценка',task:'Если одно задание занимает 7 минут, сколько примерно займут 8 заданий?',answer:'56 минут',explanation:'7 × 8 = 56 минут; оценка помогает планировать блок работы.'},
{id:'estimate-02',title:'Сравнение величин',category:'Оценка',skill:'Числовая интуиция',task:'Что больше: 0,7 или 2/3? Введи большее значение.',answer:'0,7',explanation:'2/3 ≈ 0,667, поэтому 0,7 больше.'},
{id:'estimate-03',title:'Проверка правдоподобия',category:'Оценка',skill:'Контроль ошибок',task:'Человек купил 3 предмета по 19 ₽. Какой результат правдоподобен: 57 ₽ или 570 ₽?',answer:'57',explanation:'19 × 3 = 57; второй вариант завышен в десять раз.'},
{id:'estimate-04',title:'Доля от целого',category:'Оценка',skill:'Оценка пропорций',task:'В группе 20 человек, четверть отсутствует. Сколько человек пришло?',answer:'15',explanation:'Четверть от 20 — 5; присутствуют 20 − 5 = 15.'},
{id:'estimate-05',title:'Округление',category:'Оценка',skill:'Быстрая оценка',task:'Округли 1 487 до ближайшей сотни.',answer:'1500',explanation:'Десятки равны 87, поэтому округляем 1 487 вверх до 1 500.'},

{id:'plan-01',title:'Приоритет по сроку',category:'Планирование',skill:'Приоритизация',task:'Два дела: A — важно, срок сегодня; B — неважно, срок через неделю. Что выполнить первым?',answer:'a',explanation:'Сначала выполняется важное дело с ближайшим сроком.'},
{id:'plan-02',title:'Разбиение задачи',category:'Планирование',skill:'Декомпозиция',task:'Нужно подготовить доклад. Какой первый шаг лучше: «сделать всё» или «сформулировать тему и найти 3 источника»?',answer:'сформулировать тему и найти 3 источника',explanation:'Конкретный первый шаг снижает неопределённость и позволяет начать работу.'},
{id:'plan-03',title:'Оценка загрузки',category:'Планирование',skill:'Планирование времени',task:'Есть 45 минут. Задачи занимают 20, 15 и 15 минут. Успеешь ли выполнить все три без сокращения? Ответь да или нет.',answer:'нет',explanation:'Суммарно требуется 50 минут, то есть на 5 минут больше доступного времени.'},
{id:'plan-04',title:'Зависимости',category:'Планирование',skill:'Последовательность действий',task:'Для отправки письма нужно сначала написать текст, затем проверить адрес, затем нажать «Отправить». Что идёт вторым?',answer:'проверить адрес',explanation:'Проверка адреса выполняется после подготовки текста и до отправки.'},
{id:'plan-05',title:'Буфер времени',category:'Планирование',skill:'Управление риском',task:'Встреча начинается в 14:00. Дорога обычно занимает 25 минут. Какое время выхода даёт 10 минут запаса?',answer:'13:25',explanation:'25 минут дороги плюс 10 минут буфера — выход в 13:25.'},

{id:'reason-01',title:'Факт или мнение',category:'Рассуждение',skill:'Критическая оценка',task:'«Этот фильм длится 120 минут» — факт или мнение?',answer:'факт',explanation:'Продолжительность можно проверить по измеряемым данным.'},
{id:'reason-02',title:'Корреляция и причинность',category:'Рассуждение',skill:'Причинное мышление',task:'Летом одновременно растут продажи мороженого и число купающихся. Доказывает ли это, что мороженое заставляет людей плавать? Ответь да или нет.',answer:'нет',explanation:'Оба показателя могут расти из-за третьего фактора — тёплой погоды.'},
{id:'reason-03',title:'Проверка источника',category:'Рассуждение',skill:'Информационная грамотность',task:'Что надёжнее для проверки медицинского утверждения: анонимный комментарий или актуальная рекомендация профильной медицинской организации? Ответь: комментарий или организация.',answer:'организация',explanation:'Профильная организация обычно указывает авторство, доказательства и дату обновления.'},
{id:'reason-04',title:'Недостающая информация',category:'Рассуждение',skill:'Работа с неопределённостью',task:'Тебе сказали: «Поезд опоздает». Какой ключевой вопрос нужно задать для планирования?',answer:'на сколько минут',explanation:'Без величины задержки невозможно оценить дальнейший маршрут и запас времени.'},
{id:'reason-05',title:'Сильный аргумент',category:'Рассуждение',skill:'Оценка аргументации',task:'Какой аргумент сильнее: «мне нравится этот метод» или «в контролируемом сравнении метод улучшил результат»?',answer:'в контролируемом сравнении метод улучшил результат',explanation:'Контролируемое сравнение даёт более проверяемые основания, хотя важны качество метода и повторяемость.'}
];
var categories=['Все','Внимание','Память','Математика','Логика','Слова','Гибкость','Пространство','Оценка','Планирование','Рассуждение'];
function progress(){var s=window.state||{};if(!s.cognitiveExerciseProgress||typeof s.cognitiveExerciseProgress!=='object')s.cognitiveExerciseProgress={completed:{},attempts:[]};if(!s.cognitiveExerciseProgress.completed)s.cognitiveExerciseProgress.completed={};if(!Array.isArray(s.cognitiveExerciseProgress.attempts))s.cognitiveExerciseProgress.attempts=[];return s.cognitiveExerciseProgress;}
function normalize(v){return String(v||'').trim().toLowerCase().replace(/ё/g,'е').replace(/\s+/g,' ');}
function esc(v){return String(v==null?'':v).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}
function render(filter){
 var p=progress(),selected=filter||window.__cognitiveFilter||'Все',done=Object.keys(p.completed).filter(function(k){return p.completed[k];}).length;
 window.__cognitiveFilter=selected;
 var html='<div class="page"><div class="row-between"><div><div class="title-xl">🧠 50 когнитивных упражнений</div><div class="subtitle">10 направлений · 50 разных заданий · результат сохраняется локально</div></div><button class="btn btn-ghost btn-sm" onclick="renderMemory()">Назад</button></div>';
 html+='<div class="grid-2 mb-3"><div class="card"><div class="stat-value">'+done+'/50</div><div class="stat-label">Освоено упражнений</div></div><div class="card"><div class="stat-value">'+p.attempts.length+'</div><div class="stat-label">Всего попыток</div></div></div>';
 html+='<div class="row-wrap mb-3">'+categories.map(function(c){return '<button class="btn btn-xs '+(selected===c?'btn-primary':'btn-ghost')+'" onclick="renderCognitiveExercises(&quot;'+c+'&quot;)">'+c+'</button>';}).join('')+'</div>';
 exercises.filter(function(e){return selected==='Все'||e.category===selected;}).forEach(function(e){html+='<article class="card mb-2"><div class="row-between"><div><b>'+esc(e.title)+'</b><div class="footnote">'+esc(e.category)+' · '+esc(e.skill)+'</div></div><span class="footnote">'+(p.completed[e.id]?'✓ Пройдено':'Новый')+'</span></div><button class="btn btn-primary btn-block mt-2" onclick="startCognitiveExercise(&quot;'+e.id+'&quot;)">Выполнить</button></article>';});
 html+='<p class="footnote text-center mt-3">Это тренажёр отдельных навыков, а не тест IQ и не медицинская оценка. Сравнивай свои результаты в одинаковых условиях.</p></div>';
 var root=document.getElementById('app');if(root)root.innerHTML=html;
}
function start(id){
 var e=exercises.find(function(x){return x.id===id;});if(!e)return;
 var prompt=e.task;
 function showAnswerForm(){
  var body='<div class="mb-2"><b>'+esc(e.skill)+'</b><p>'+esc(prompt)+'</p></div><input id="cognitiveAnswer" class="input" autocomplete="off" placeholder="Твой ответ">'+(e.open?'<p class="footnote mt-2">Ответ оценивается по факту выполнения и конкретности, не по совпадению с образцом.</p>':'')+'<button class="btn btn-primary btn-block mt-3" onclick="submitCognitiveExercise(&quot;'+e.id+'&quot;)">Проверить ответ</button>';
  if(typeof window.openSheet==='function')window.openSheet(e.title,body);else{var root=document.getElementById('app');if(root)root.innerHTML='<div class="page"><button class="btn btn-ghost" onclick="renderCognitiveExercises()">← Назад</button><div class="card">'+body+'</div></div>';}
  var input=document.getElementById('cognitiveAnswer');if(input)input.focus();
 }
 if(e.display){
  var body='<div class="text-center"><div class="title-xl" style="letter-spacing:2px">'+esc(e.display)+'</div><p class="footnote mt-3">Запомни информацию. Через 6 секунд она исчезнет.</p><div id="cognitiveCountdown" class="stat-value">6</div></div>';
  if(typeof window.openSheet==='function')window.openSheet(e.title,body);
  var left=6,timer=setInterval(function(){left--;var el=document.getElementById('cognitiveCountdown');if(el)el.textContent=left;if(left<=0){clearInterval(timer);showAnswerForm();}},1000);
 }else showAnswerForm();
 window.__activeCognitiveExercise=id;
}
function submit(id){
 var e=exercises.find(function(x){return x.id===id;});if(!e)return;
 var input=document.getElementById('cognitiveAnswer'),answer=String(input&&input.value||'').trim();if(!answer)return typeof window.toast==='function'?window.toast('Введи ответ перед проверкой','warning'):null;
 var correct=e.open?answer.length>=8:normalize(answer)===normalize(e.answer);
 var p=progress();p.attempts.push({id:e.id,at:new Date().toISOString(),correct:correct,answer:answer});if(p.attempts.length>500)p.attempts=p.attempts.slice(-500);if(correct)p.completed[e.id]=true;
 if(typeof window.save==='function')window.save();
 var result='<div class="text-center"><div class="title-xl">'+(correct?'✓ Верно':'Попробуй ещё раз')+'</div><p>'+(correct?'Задание выполнено.':e.open?'Добавь конкретики и попробуй снова.':'Правильный ответ: <b>'+esc(e.answer)+'</b>')+'</p><p class="footnote">'+esc(e.explanation)+'</p><button class="btn btn-primary btn-block" onclick="renderCognitiveExercises()">К списку упражнений</button></div>';
 if(typeof window.openSheet==='function')window.openSheet('Результат',result);else render();
}
window.renderCognitiveExercises=render;
window.startCognitiveExercise=start;
window.submitCognitiveExercise=submit;
window.LIFEOS_COGNITIVE_EXERCISES=exercises;
window.LIFEOS_COGNITIVE_CATEGORIES=categories;
})();