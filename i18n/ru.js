window.KCS = window.KCS || {};
window.KCS.ru = {
meta: { title: 'Kriala Group — кейс · Саба', desc: 'Как Саба с нуля основал и построил клининговую компанию Kriala Group в Тбилиси: бизнес, бренд, печать, униформа, соцсети, домен и почта, сайт krialagroup.online.' },
ui: { kicker: 'Кейс', brand: 'Kriala Group', skip: 'Перейти к содержанию', chapters: 'Главы', language: 'Язык', toDark: 'Включить тёмную тему', toLight: 'Включить светлую тему', drag: 'Потяните, чтобы сравнить', embedTitle: 'krialagroup.online вживую' },
body: `
<section class="hero" id="top" data-no="00">
 <div class="wrap">
  <div class="hero__grid">
   <div>
    <p class="eyebrow">Кейс · Моя компания · 2026</p>
    <h1>Kriala Group: клининговая компания, которую я построил <em>с нуля</em>.</h1>
    <p class="lead">Я придумал бизнес, дал ему имя и нарисовал бренд. Потом сделал печатные материалы, униформу, страницы в соцсетях, домен и почту, а также сайт <a href="https://krialagroup.online/" target="_blank" rel="noopener noreferrer">krialagroup.online</a>. Каждый экран я спроектировал сам и собрал вместе с Claude, моим ИИ-напарником по программированию. Потом протестировал с десятком людей и менял, пока результат меня не устроил.</p>
    <ul class="role" aria-label="Мои роли">
     <li>Основатель и CEO</li><li>Бренд-дизайнер</li><li>Продуктовый дизайнер</li><li>UX/UI-дизайнер</li><li>Веб-дизайнер</li><li>Фронтенд-разработчик (с помощью ИИ, через промпты в Claude)</li>
    </ul>
    <div class="cta"><a class="btn" href="https://krialagroup.online/" target="_blank" rel="noopener noreferrer">Открыть сайт ↗</a><a class="btn btn--line" href="#ch-website">История сайта</a></div>
   </div>
   <div class="hero__art">
    {{site:desk-home|Главная страница Kriala Group с нарисованным домом, где комнаты выбираются по одной}}
    <div class="float">{{site:phone-home|Та же главная страница на телефоне}}</div>
   </div>
  </div>
  <dl class="meta">
   <div><dt>Роли</dt><dd>Всё: бизнес, бренд, печать, соцсети, продукт, UX/UI, фронтенд</dd></div>
   <div><dt>Инструменты</dt><dd>Claude (ИИ-программирование), HTML/CSS/JS, Cloudflare, Google Apps Script, Brevo, Canva (идеи логотипа), Playwright, Lighthouse</dd></div>
   <div><dt>Сроки</dt><dd>16 дек. 2026: первый вариант · 21 дек.: запуск · 31 дек.: полная проверка качества</dd></div>
   <div><dt>Языки</dt><dd>Грузинский (основной) · английский · русский</dd></div>
   <div><dt>Платформы</dt><dd>Телефон, планшет, компьютер · светлая и тёмная тема · Chromium и Firefox</dd></div>
  </dl>
  <div class="nums" aria-label="Реальные цифры">
   <div class="num"><b data-n="10">~10</b><span>человек протестировали сайт: друзья и первые пользователи</span></div>
   <div class="num"><b data-n="14">14</b><span>раундов дизайна сайта</span></div>
   <div class="num"><b data-n="55" data-s="+">55+</b><span>сохранённых версий на GitHub после запуска</span></div>
   <div class="num"><b>3 × 2</b><span>языка × темы (светлая и тёмная)</span></div>
   <div class="num"><b data-n="21">21</b><span>живая страница (7 страниц на 3 языках)</span></div>
   <div class="num"><b>48 → 94</b><span>скорость главной страницы на телефоне (Lighthouse)</span></div>
   <div class="num"><b>220/220</b><span>автоматических сценариев клиента прошли на живом сайте</span></div>
   <div class="num"><b data-n="40" data-s="+">40+</b><span>материалов бренда: логотипы, печать, соцсети, униформа</span></div>
  </div>
 </div>
</section>

<section class="ch" id="ch-founder" data-no="01">
 <div class="wrap">
  <div class="ch__head"><div class="ch__no" aria-hidden="true">01</div><div><p class="eyebrow">История основателя</p><h2>Зачем дизайнеру клининговая компания</h2></div></div>
  <div class="cols">
   <div>
    <p class="lead">Kriala Group — моя компания. Она уже была зарегистрирована, у неё была команда и профессиональное оборудование, но в интернете не было ничего: ни сайта, ни страниц, ни имени, которое можно найти. Клиенты приходили только по рекомендациям.</p>
    <p>Я учился продуктовому дизайну и UX/UI в ComSchool. Это был шанс применить всё на реальном деле, которое принадлежит мне. Сдать красивый макет мне было мало. Я хотел бизнес, который незнакомый человек в Тбилиси найдёт, которому доверится и который забронирует меньше чем за минуту, на своём языке.</p>
    <p>Все решения я принимал сам, от названия и цветов до порядка шагов в форме бронирования. Код писал Claude по моим промптам. Каждую версию я проверял на своём телефоне, ноутбуке и вместе с друзьями и просил изменений, пока всё не заработало так, как я хотел.</p>
   </div>
   <div class="card">
    <span class="tag">Название</span>
    <h3>От «წკრიალა» к Kriala Group</h3>
    <p>«წკრიალა» (цкриала) по-грузински значит «сверкающий, до скрипа чистый». Рабочие варианты: Tskriala, Kriala, Kriano, Krialux, Elvarisi и Natelisi. Я выбрал <b>Kriala Group</b>: коротко, легко произносится по-грузински, по-английски и по-русски и при этом явно происходит от грузинского слова.</p>
    <p>По-грузински я сначала написал «კრიალა გრუპი», а потом исправил на <b>კრიალა ჯგუფი</b>, с правильным грузинским словом «группа».</p>
   </div>
  </div>
 </div>
</section>

<section class="ch ch--alt" id="ch-business" data-no="02">
 <div class="wrap">
  <div class="ch__head"><div class="ch__no" aria-hidden="true">02</div><div><p class="eyebrow">Бизнес</p><h2>Что делает Kriala, для кого и где</h2></div></div>
  <div class="cols--3 cols">
   <div class="card"><span class="tag">Услуги · 8</span><h3>Квартиры, ремонты, офисы</h3><ul class="ticks"><li>Уборка квартир</li><li>Уборка после ремонта</li><li>Уборка после праздников и мероприятий</li><li>Окна</li><li>Балконы</li><li>Ковры</li><li>Коммерческие помещения</li><li>Стрижка газона</li></ul></div>
   <div class="card"><span class="tag">География</span><h3>Тбилиси и окрестности</h3><p>Тбилиси, Мцхета, Коджори, Джохори и Табахмела. Работаем 24/7: принимаем заказы в любое время, а в нестандартные часы цена может меняться.</p><p class="muted small">Сначала часы работы были указаны как 07:00–02:00, потом их везде заменили на 24/7, включая Google (см. главу 09).</p></div>
   <div class="card"><span class="tag">Цены</span><h3>Честные цены «от»</h3><p>Цена считается за квадратный метр. Уборка после ремонта от 10 ₾/м² (минимум 300 ₾), квартира от 5 ₾/м² (минимум 150 ₾). Для остальных услуг показаны стартовые цены. Итоговая цена определяется после осмотра, а оплата — после работы.</p></div>
  </div>
  <div class="gap"></div>
  <div class="cols--wide cols">
   <figure class="shot">{{site:desk-services|Страница услуг: восемь нарисованных карточек}}</figure>
   <div class="card"><span class="tag">Как работает бронирование</span><h3>Пять шагов, потом звонит живой человек</h3><ul class="ticks"><li>Выберите помещение — квартиру, дом или офис, — а затем комнаты.</li><li>Выберите услугу и дополнения.</li><li>Выберите день и время, включая поздние часы.</li><li>Оставьте имя, телефон и e-mail. Оба проверяются на реальный формат.</li><li>Получите примерную цену и письмо-подтверждение на своём языке. Заявка попадает в мою Google-таблицу, мою почту и мою личную CRM.</li></ul></div>
  </div>
 </div>
</section>

<section class="ch" id="ch-research" data-no="03">
 <div class="wrap">
  <div class="ch__head"><div class="ch__no" aria-hidden="true">03</div><div><p class="eyebrow">Исследование</p><h2>Что я узнал, прежде чем что-то рисовать</h2></div></div>
  <div class="cols">
   <div>
    <h3>Рынок Тбилиси</h3>
    <p>В Тбилиси и Батуми уборку заказывают у компаний или частных уборщиков, которых находят по рекомендациям и в соцсетях. Цена зависит от площади и типа уборки, а уборка после ремонта стоит дороже. <span class="src">(<a href="https://madloba.info/en/faq/home-services-and-repairs/cleaning-services-in-tbilisi-and-batumi/" target="_blank" rel="noopener noreferrer">Madloba</a>)</span></p>
    <p>Это совпадало с историей самой Kriala: вся работа приходила по сарафанному радио. Значит, сайт должен делать работу рекомендации, то есть быстро вызывать доверие.</p>
    <h3>Грузия онлайн, и с телефона</h3>
    <p>В 2024 году интернет был у 91,5% домохозяйств Грузии (94,5% в городах, 87,5% в сёлах). <span class="src">(<a href="https://geostat.ge/index.php/en/single-news/3245" target="_blank" rel="noopener noreferrer">Геостат</a>, подтверждено <a href="https://freedomhouse.org/country/georgia/freedom-net/2024" target="_blank" rel="noopener noreferrer">Freedom House</a>)</span> В 2025 году — 92,0%. <span class="src">(<a href="https://gbc.ge/en/news/Economics-news/92-of-households-use-the-internet" target="_blank" rel="noopener noreferrer">GBC</a>)</span> Поэтому я проектировал сначала под телефон, а компьютер проверял во вторую очередь.</p>
   </div>
   <div>
    <h3>Почему три языка</h3>
    <p>Грузинский — первый. Но в 2024 году 56% жителей Грузии назвали свой русский средним или продвинутым, и только 17% сказали, что не знают его совсем. <span class="src">(<a href="https://caucasusbarometer.org/en/cb2024ge/KNOWRUS" target="_blank" rel="noopener noreferrer">Кавказский барометр 2024</a>)</span> Английский растёт: доля людей без базового английского снизилась с 73% в 2009 году до 58% в 2019-м. <span class="src">(<a href="https://crrc-caucasus.blogspot.com/2019/09/young-people-are-learning-english-in.html" target="_blank" rel="noopener noreferrer">CRRC</a>)</span> В Тбилиси много экспатов и гостей. Русский и английский расширяют аудиторию и не мешают грузинскому сайту.</p>
    <h3>Сигналы доверия</h3>
    <p>97% покупателей читают отзывы, когда выбирают местный бизнес. <span class="src">(<a href="https://www.brightlocal.com/research/local-consumer-review-survey/" target="_blank" rel="noopener noreferrer">BrightLocal</a>)</span> Kriala — новая компания, и <b>публичных отзывов у неё пока нет</b>. Я не подделал ни одного. Доверие строится иначе: понятные цены «от», гарантия, оплата после работы, реальные контакты (телефон, WhatsApp, Messenger, Instagram, e-mail) и быстрый, аккуратный сайт.</p>
    <h3>Почему тёмная тема</h3>
    <p>Уборку часто заказывают вечером, а то и ночью, с телефона. Спокойная тёмная тема в это время меньше утомляет глаза. Крупные сайты, например Housekeep, тоже её поддерживают.</p>
   </div>
  </div>
  <div class="gap"></div>
  <h3>Семь реальных клининговых сайтов, которые я изучил (все открыты и проверены 31 декабря 2026)</h3>
  <div class="tbl"><table>
   <thead><tr><th>Сайт</th><th>Где</th><th>Что делают хорошо</th><th>Что я взял</th><th>В чём Kriala лучше</th><th>В чём Kriala пока отстаёт</th></tr></thead>
   <tbody>
    <tr><td><b><a href="https://www.vardo.ge/" target="_blank" rel="noopener noreferrer">Vardo</a></b></td><td>Грузия</td><td>Грузинский и английский, калькулятор цены, очень широкий выбор услуг (почасовая уборка, глажка, химчистка)</td><td>Понятная цена за м² и калькулятор на странице; мой главный местный ориентир</td><td>Есть русский; нарисованный дом, где комнаты выбираются по одной; более спокойный премиальный вид</td><td>Меньше услуг; пока нет ни истории, ни отзывов</td></tr>
    <tr><td><b><a href="https://www.smartcleaner.ge/" target="_blank" rel="noopener noreferrer">SmartCleaner</a></b></td><td>Грузия</td><td>Грузинский, английский и русский; ориентация на телефон; ежедневная, почасовая и послеремонтная уборка</td><td>Подтверждение, что три языка — норма для Тбилиси</td><td>Пошаговое бронирование в 5 шагов с оценкой цены и письмом-подтверждением</td><td>Пока нет почасовой услуги</td></tr>
    <tr><td><b><a href="https://mistercleaner.ge/" target="_blank" rel="noopener noreferrer">MisterCleaner</a></b></td><td>Грузия</td><td>Грузинский и английский; раздел советов; пишут, что работают с 2017 года</td><td>Полезный контент строит доверие; я написал настоящий FAQ</td><td>Русский; тёмная тема; оценка скорости на телефоне 94+</td><td>Годы опыта: у них есть, у Kriala пока нет</td></tr>
    <tr><td><b><a href="https://www.hometress.com/" target="_blank" rel="noopener noreferrer">Hometress</a></b></td><td>Филадельфия, США</td><td>Фиксированные цены «всё включено», заметная кнопка «Book now», дружелюбный нарисованный дом, отзывы</td><td>Мой дизайн-ориентир: нарисованный дом, зелёный и небесно-голубой, много воздуха</td><td>Нет входа в аккаунт: связь сразу через звонок, WhatsApp или Messenger</td><td>Отзывы и более долгая история</td></tr>
    <tr><td><b><a href="https://www.helpling.de/" target="_blank" rel="noopener noreferrer">Helpling</a></b></td><td>Германия</td><td>Маркетплейс с приложением и диапазоном цен сразу</td><td>Показывать диапазон цены до запроса деталей</td><td>Одна надёжная компания вместо маркетплейса</td><td>Нет приложения</td></tr>
    <tr><td><b><a href="https://www.handy.com/" target="_blank" rel="noopener noreferrer">Handy</a></b></td><td>США</td><td>Мгновенное бронирование, дополнения, «гарантия удовлетворения»</td><td>Дополнения как простой выбор; понятная строка о гарантии</td><td>Местный язык и местные контакты</td><td>Нет онлайн-оплаты и мгновенного подтверждения времени</td></tr>
    <tr><td><b><a href="https://housekeep.com/" target="_blank" rel="noopener noreferrer">Housekeep</a></b></td><td>Лондон, Великобритания</td><td>«Get a quote», отзывы на Trustpilot, поддержка тёмной темы</td><td>Сначала расчёт, а не жёсткая продажа; тёмная тема, сделанная как следует</td><td>Нарисованный вручную, более тёплый стиль</td><td>Отзывы на сторонних площадках</td></tr>
   </tbody>
  </table></div>
  <p class="src">Greeny (greeny.ge) тоже был в моём списке, но при проверке сайт был «временно отключён», поэтому я его не включил.</p>
  <div class="gap"></div>
  <h3>Персоны <span class="tag tag--coral">Гипотезы для проверки</span></h3>
  <div class="cols--3 cols">
   <div class="card"><span class="tag">Гипотеза</span><h3>Нино, только что сделала ремонт</h3><p>У неё квартира в Тбилиси, строители только ушли, всюду пыль. Ей нужна уборка после ремонта на этой неделе, и она хочет узнать цену до звонка.</p></div>
   <div class="card"><span class="tag">Гипотеза</span><h3>Ирина, предпочитает русский</h3><p>Ей проще читать по-русски, чем по-грузински, и она заказывает уборку для дома родителей в Мцхете. Ей нужен весь сайт на русском и чат в WhatsApp вместо формы.</p></div>
   <div class="card"><span class="tag">Гипотеза</span><h3>Гиорги, офис-менеджер</h3><p>Он управляет небольшим офисом и нуждается в регулярной коммерческой уборке, часто после рабочего дня. Ему нужна компания, которая отвечает и ночью и даёт понятный расчёт.</p></div>
  </div>
  <p class="src">Это рабочие гипотезы на основе исследования выше, а не реальные интервью. Их ещё нужно проверить с настоящими клиентами.</p>
 </div>
</section>

<section class="ch ch--alt" id="ch-define" data-no="04">
 <div class="wrap">
  <div class="ch__head"><div class="ch__no" aria-hidden="true">04</div><div><p class="eyebrow">Задача</p><h2>Пять проблем, которые должен был решить сайт</h2></div></div>
  <div class="cols--3 cols">
   <div class="card"><span class="tag">1 · Доверие</span><h3>Новое имя, которого никто не знает</h3><p>Отзывов пока нет. Доверие дают качество, понятные цены, оплата после работы, гарантия и живые люди, которым можно позвонить.</p></div>
   <div class="card"><span class="tag">2 · Цена</span><h3>«Сколько стоит?» — первый вопрос</h3><p>Цена видна сразу, в виде цен «от» и живого расчёта, с понятной пометкой, что итоговая цена определяется после осмотра.</p></div>
   <div class="card"><span class="tag">3 · Скорость</span><h3>Бронирование за минуту</h3><p>Пять коротких шагов на телефоне, без аккаунта и без входа, и кнопка звонка, WhatsApp или Messenger на каждом экране.</p></div>
   <div class="card"><span class="tag">4 · Язык</span><h3>Грузинский первым, но не единственным</h3><p>Полностью грузинский, английский и русский, с правильными письмами-подтверждениями на каждом языке, и без того, чтобы браузер случайно переводил страницу.</p></div>
   <div class="card"><span class="tag">5 · Доступность</span><h3>Находиться и открываться</h3><p>Появляться в Google, Bing и Яндексе и открываться в России, где Cloudflare бывает медленным.</p></div>
   <div class="card"><span class="tag tag--mist">Показатели успеха</span><h3>Что я буду отслеживать</h3><ul class="ticks"><li>Заявки в неделю (таблица + CRM)</li><li>Нажатия на звонок, WhatsApp и Messenger</li><li>Сколько людей, начав бронирование, доводят его до конца</li><li>Видимость в поиске по запросам «დალაგება», «დასუფთავება», «уборка», «cleaning Tbilisi»</li><li>Скорость на телефоне ≥ 90 на каждой странице</li></ul></div>
  </div>
 </div>
</section>

<section class="ch" id="ch-brand" data-no="05">
 <div class="wrap">
  <div class="ch__head"><div class="ch__no" aria-hidden="true">05</div><div><p class="eyebrow">Айдентика бренда</p><h2>Логотип, палитра и голос — с нуля</h2></div></div>
  <h3>Поиск логотипа</h3>
  <p>Для старта я сделал четыре идеи в ИИ-генераторе логотипов Canva. Claude советовал тёмно-синюю линейную версию (#4). Я выбрал <b>#3, KG с пузырьками</b>: она показалась мне дружелюбнее и чище и говорит о чистоте без клише с бутылкой спрея. Потом её перерисовали в точный векторный знак.</p>
  <div class="gallery gallery--sm">
   <figure>{{img:img/brand/idea-1-leaf-K-badge-blue.webp|692|700|Идея логотипа 1: значок K с листом, синий}}<figcaption>Идея 1 · K с листом</figcaption></figure>
   <figure>{{img:img/brand/idea-2-drop-leaf-sparkle-white.webp|667|662|Идея логотипа 2: капля, лист и искра}}<figcaption>Идея 2 · капля и лист</figcaption></figure>
   <figure>{{img:img/brand/idea-3-KG-bubbles-blue.webp|655|646|Идея логотипа 3: KG с пузырьками, мой выбор}}<figcaption><b>Идея 3 · KG + пузырьки (выбрана 17 дек.)</b></figcaption></figure>
   <figure>{{img:img/brand/idea-4-KG-line-navy.webp|668|648|Идея логотипа 4: линейный KG, тёмно-синий}}<figcaption>Идея 4 · линейный KG (выбор Claude)</figcaption></figure>
  </div>
  <div class="gap"></div>
  <div class="cols">
   <div class="card">
    <span class="tag">Финальный знак</span><h3>K в королевском синем, G в зелёном, искра и пузырьки</h3>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;margin:12px 0">
     <div style="background:#FAF8F4;border-radius:14px;padding:22px;border:1px solid var(--line)">{{img:img/brand/kriala-mark.svg|154|114|Знак Kriala на светлом фоне}}</div>
     <div style="background:#0B1F33;border-radius:14px;padding:22px">{{img:img/brand/kriala-mark-white.svg|154|114|Знак Kriala на тёмном фоне}}</div>
     <div style="background:#FAF8F4;border-radius:14px;padding:22px;border:1px solid var(--line)">{{img:img/brand/kriala-logo-blue.svg|300|120|Логотип Kriala Group, синий}}</div>
     <div style="background:#0B1F33;border-radius:14px;padding:22px">{{img:img/brand/kriala-logo-white.svg|300|120|Логотип Kriala Group, белый}}</div>
    </div>
    <p class="small"><b>Можно:</b> на льняном, белом или тёмно-синем фоне; свободное поле вокруг не меньше высоты искры; на тёмном — белая версия.<br><b>Нельзя:</b> растягивать, перекрашивать K и G, ставить синюю K на тёмно-синий фон, добавлять тени.</p>
   </div>
   <div class="card">
    <span class="tag">Иконка приложения</span><h3>Один квадрат для всех приложений</h3>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:16px;align-items:center;margin:12px 0">{{img:img/brand/kriala-icon.svg|200|200|Иконка Kriala: белые KG на королевском синем}}{{img:img/brand/profile-dark.webp|1080|1080|Аватар для Facebook и Instagram, тёмная версия}}</div>
    <p class="small">Тот же квадрат — это иконка вкладки браузера, значок в результатах Google, аватар в Facebook и Instagram и картинка отправителя письма. В тёмных результатах Google белый круг выглядел «обрезанным», поэтому иконка для поиска стала тёмно-синей (глава 09).</p>
   </div>
  </div>
  <div class="gap"></div>
  <h3>Палитра с реальной проверкой контраста</h3>
  <div class="swatches">
   <div class="sw"><i style="background:#0B1F33"></i><div><b>Полночь</b><br><code>#0B1F33</code><br>Текст на льне 15,7 : 1 ✓</div></div>
   <div class="sw"><i style="background:#197A55"></i><div><b>Зелёный Kriala</b><br><code>#197A55</code><br>На льне 5,0 : 1 · белый на нём 5,3 : 1 ✓</div></div>
   <div class="sw"><i style="background:#FAF8F4;border-bottom:1px solid var(--line)"></i><div><b>Лён</b><br><code>#FAF8F4</code><br>Основной светлый фон</div></div>
   <div class="sw"><i style="background:#0E3B9C"></i><div><b>Синий логотипа</b><br><code>#0E3B9C</code><br>На белом 9,9 : 1 ✓</div></div>
   <div class="sw"><i style="background:#1DB86A"></i><div><b>Зелёный логотипа</b><br><code>#1DB86A</code><br>2,6 : 1 → только в логотипе, никогда не для текста</div></div>
   <div class="sw"><i style="background:#4F8EF7"></i><div><b>Небесный</b><br><code>#4F8EF7</code><br>3,0 : 1 → иллюстрации, рамка фокуса</div></div>
   <div class="sw"><i style="background:#E36A52"></i><div><b>Коралловый</b><br><code>#E36A52</code><br>3,1 : 1 → только декор</div></div>
   <div class="sw"><i style="background:#5B6B7F"></i><div><b>Приглушённый</b><br><code>#5B6B7F</code><br>На льне 5,1 : 1 ✓ (был #66768A)</div></div>
  </div>
  <p class="small muted">Тёмная тема: текст #E9EFEA на тёмно-синем — 14,3 : 1, зелёный #5DD4A0 — 9,1 : 1, приглушённый #98A89F — 6,7 : 1. Всё проверено по формуле WCAG.</p>
  <div class="gap"></div>
  <div class="cols">
   <div>
    <h3>Типографика в трёх письменностях</h3>
    <div class="spec">
     <div><span class="s1">Fraunces / Noto Serif Georgian</span><small>Заголовки · мягкая журнальная антиква. Для грузинского — Noto Serif Georgian.</small></div>
     <div><span class="s2">DM Sans / Noto Sans Georgian: чёткий текст, на телефоне от 16 px</span><small>Основной текст и кнопки. Русский использует подобранный системный шрифт.</small></div>
     <div><span class="s3">IBM Plex Mono · подписи · 24/7</span><small>Мелкие подписи, цены и цифры. Есть латиница и кириллица.</small></div>
    </div>
    <p class="small muted">Все 51 файл шрифтов лежат на самом сайте, а не грузятся из Google. Они подгружаются сразу после первой отрисовки, поэтому текст виден мгновенно в подобранном по размеру запасном шрифте и ничего не прыгает.</p>
   </div>
   <div>
    <h3>Тон</h3>
    <div class="card"><p><b>Грузинский:</b> тёплый, вежливый и прямой, на «вы» (თქვენ), без сленга и преувеличений.<br><b>Английский:</b> короткие предложения, простые слова, дружелюбный профессиональный тон.<br><b>Русский:</b> вежливое «Вы», естественные формулировки для русскоязычного читателя, а не дословный перевод.</p><p class="small muted">Глоссарий (583 текстовых ключа, 8 названий услуг) держит названия услуг одинаковыми на всех трёх языках.</p></div>
    <h3>Иллюстрации, а не стоковые фото</h3>
    <p>После одного из просмотров я сказал, что сайт «выглядит как сделанный ИИ». С тех пор каждая картинка — иллюстрация в стиле ручного рисунка: дом, комнаты, сцены «до/после», карта и иллюстрации бронирования. Никаких стоковых фото улыбающихся людей в перчатках.</p>
    <p class="small muted">Отступы и формы: радиусы углов 6 / 10 / 14 / 20 / 26 px и единый ритм между секциями. Общая проверка отступов 30 декабря сделала его одинаковым везде.</p>
   </div>
  </div>
 </div>
</section>

<section class="ch ch--alt" id="ch-applications" data-no="06">
 <div class="wrap">
  <div class="ch__head"><div class="ch__no" aria-hidden="true">06</div><div><p class="eyebrow">Носители бренда</p><h2>Всё, что я сделал для Kriala, кроме сайта</h2></div></div>
  <p class="lead">Каждый файл ниже — реальный и готов к печати или публикации. <b>Пока ничего не напечатано и не сшито:</b> визитки, флаеры и униформа — это готовые к печати макеты и прототипы, и они так и подписаны.</p>
  <h3>Визитки · грузинский, английский, русский <span class="tag tag--mist">Готово к печати · ещё не напечатано</span></h3>
  <div class="gallery gallery--wide">
   <figure>{{img:img/brand/card-ka.webp|1400|886|Грузинская визитка, лицевая и оборотная сторона, с QR-кодом}}<figcaption>Грузинская · обе стороны, QR-код на сайт</figcaption></figure>
   <figure>{{img:img/brand/card-en.webp|1400|886|Английская визитка}}<figcaption>Английская</figcaption></figure>
   <figure>{{img:img/brand/card-ru.webp|1400|886|Русская визитка}}<figcaption>Русская</figcaption></figure>
  </div>
  <div class="gap"></div>
  <h3>Флаеры для остановок и подъездов · на трёх языках <span class="tag tag--mist">Готово к печати · ещё не напечатано</span></h3>
  <p>В Грузии маленькие флаеры на остановках и в подъездах — реальный способ найти услугу. Эти — формата A5, с услугами, ценами «от», телефоном, WhatsApp и QR-кодом.</p>
  <div class="gallery">
   <figure>{{img:img/brand/flyer-ka.webp|1100|1542|Грузинский флаер}}<figcaption>Грузинский</figcaption></figure>
   <figure>{{img:img/brand/flyer-en.webp|1100|1542|Английский флаер}}<figcaption>Английский</figcaption></figure>
   <figure>{{img:img/brand/flyer-ru.webp|1100|1542|Русский флаер}}<figcaption>Русский</figcaption></figure>
   <figure>{{img:img/brand/qr-card.webp|1000|1414|QR-карточка A4, открывающая krialagroup.online}}<figcaption>QR-карточка A4 · код проверен и открывает сайт</figcaption></figure>
  </div>
  <div class="gap"></div>
  <h3>Униформа: кепки, жилеты, футболки <span class="tag tag--coral">Прототип · ещё не изготовлено</span></h3>
  <p>Достаточно просто, чтобы сделала любая типография в Тбилиси: один-два цвета, логотип на груди, «კრიალა ჯგუფი» и номер телефона на спине. План — по три штуки каждого вида для первой команды.</p>
  <div class="gallery gallery--wide">
   <figure>{{img:img/brand/merch-OVERVIEW.webp|1400|924|Обзор прототипов униформы}}<figcaption>Обзорная доска</figcaption></figure>
   <figure>{{img:img/brand/merch-mockup-caps.webp|1400|554|Мокапы кепок}}<figcaption>Кепки · мокап</figcaption></figure>
   <figure>{{img:img/brand/merch-mockup-vests.webp|1400|554|Мокапы жилетов}}<figcaption>Жилеты · мокап</figcaption></figure>
   <figure>{{img:img/brand/merch-ORDER-shirt.webp|1400|700|Лист заказа футболок для типографии}}<figcaption>Лист заказа футболок для типографии</figcaption></figure>
   <figure>{{img:img/brand/merch-ORDER-cap.webp|1400|700|Лист заказа кепок}}<figcaption>Лист заказа кепок</figcaption></figure>
   <figure>{{img:img/brand/merch-spec-sheet.webp|1400|784|Спецификация печати с цветами и размерами}}<figcaption>Спецификация: цвета, размещение, размеры</figcaption></figure>
  </div>
  <div class="gap"></div>
  <h3>Instagram и Facebook</h3>
  <p>Обе страницы работают: <a href="https://www.instagram.com/krialagroup" target="_blank" rel="noopener noreferrer">instagram.com/krialagroup</a> и <a href="https://www.facebook.com/krialagroup" target="_blank" rel="noopener noreferrer">facebook.com/krialagroup</a>. Я занял чистое имя «krialagroup» на обеих, написал грузинские описания и сделал аватар, обложку, первые посты, сторис и обложки хайлайтов.</p>
  <figure class="shot">{{img:img/brand/fb-cover.webp|1100|418|Обложка Facebook}}</figure><figcaption>Обложка Facebook</figcaption>
  <div class="gap"></div>
  <div class="gallery">
   <figure>{{img:img/brand/ig-1-intro.webp|1080|1350|Пост в Instagram 1: знакомство}}<figcaption>Пост 1 · кто мы</figcaption></figure>
   <figure>{{img:img/brand/ig-2-prices.webp|1080|1350|Пост в Instagram 2: цены}}<figcaption>Пост 2 · цены «от»</figcaption></figure>
   <figure>{{img:img/brand/ig-3-steps.webp|1080|1350|Пост в Instagram 3: как работает бронирование}}<figcaption>Пост 3 · как это работает</figcaption></figure>
   <figure>{{img:img/brand/ig-4-guarantee.webp|1080|1350|Пост в Instagram 4: гарантия}}<figcaption>Пост 4 · гарантия</figcaption></figure>
  </div>
  <div class="gap"></div>
  <div class="gallery gallery--sm">
   <figure>{{img:img/brand/story-book.webp|1080|1920|Сторис в Instagram: забронируйте}}<figcaption>Сторис · забронировать</figcaption></figure>
   <figure>{{img:img/brand/hl-services.webp|1080|1920|Обложка хайлайта: услуги}}<figcaption>Хайлайт · услуги</figcaption></figure>
   <figure>{{img:img/brand/hl-prices.webp|1080|1920|Обложка хайлайта: цены}}<figcaption>Хайлайт · цены</figcaption></figure>
   <figure>{{img:img/brand/hl-booking.webp|1080|1920|Обложка хайлайта: бронирование}}<figcaption>Хайлайт · бронирование</figcaption></figure>
   <figure>{{img:img/brand/hl-guarantee.webp|1080|1920|Обложка хайлайта: гарантия}}<figcaption>Хайлайт · гарантия</figcaption></figure>
  </div>
  <div class="gap"></div>
  <h3>Каталог WhatsApp Business: по карточке на каждую услугу</h3>
  <div class="gallery gallery--sm">
   <figure>{{img:img/brand/wa-apartment.webp|1080|1080|Каталог WhatsApp: уборка квартиры}}<figcaption>Квартира</figcaption></figure>
   <figure>{{img:img/brand/wa-renovation.webp|1080|1080|Каталог WhatsApp: после ремонта}}<figcaption>После ремонта</figcaption></figure>
   <figure>{{img:img/brand/wa-event.webp|1080|1080|Каталог WhatsApp: после мероприятий}}<figcaption>После мероприятий</figcaption></figure>
   <figure>{{img:img/brand/wa-windows.webp|1080|1080|Каталог WhatsApp: окна}}<figcaption>Окна</figcaption></figure>
   <figure>{{img:img/brand/wa-balcony.webp|1080|1080|Каталог WhatsApp: балкон}}<figcaption>Балкон</figcaption></figure>
   <figure>{{img:img/brand/wa-carpet.webp|1080|1080|Каталог WhatsApp: ковры}}<figcaption>Ковры</figcaption></figure>
   <figure>{{img:img/brand/wa-commercial.webp|1080|1080|Каталог WhatsApp: коммерческие помещения}}<figcaption>Коммерческие</figcaption></figure>
   <figure>{{img:img/brand/wa-lawn.webp|1080|1080|Каталог WhatsApp: стрижка газона}}<figcaption>Стрижка газона</figcaption></figure>
  </div>
  <div class="gap"></div>
  <div class="cols">
   <div class="card"><span class="tag">Домен и почта</span><h3>krialagroup.online и info@krialagroup.online</h3><p>Домен я купил на GoDaddy и перенёс его DNS в Cloudflare. Корпоративный адрес <b>info@krialagroup.online</b> пересылается в мою почту (Cloudflare Email Routing). Подтверждения бронирований уходят с домена через Brevo.</p><p class="small">Проверено 31 декабря: SPF ✓, DKIM (два ключа Brevo) ✓, DMARC (quarantine) ✓. HTTPS с «www» и без, а также http — всё ведёт на один адрес: https://krialagroup.online/.</p></div>
   <div class="card"><span class="tag">Письмо о бронировании</span><h3>Фирменное письмо на языке клиента</h3><p>После каждого бронирования клиент получает тёплое письмо на том языке, на котором был на сайте. В нём логотип, краткое описание заявки, примерная цена и кликабельные кнопки звонка, WhatsApp, Messenger, Instagram и Facebook. Я получаю фирменную копию со всеми деталями, а заявка попадает ещё и в таблицу и в CRM.</p><p class="small muted">В тёмных почтовых приложениях у иконок были белые углы. Когда я это заметил, их сделали прозрачными.</p></div>
  </div>
  <div class="gap"></div>
  <figure class="shot">{{img:img/brand/brandpack-overview.webp|1600|1056|Обзор всего бренд-пакета}}</figure><figcaption>Весь бренд-пакет на одной доске</figcaption>
 </div>
</section>

<section class="ch" id="ch-website" data-no="07">
 <div class="wrap">
  <div class="ch__head"><div class="ch__no" aria-hidden="true">07</div><div><p class="eyebrow">Сайт</p><h2>Четырнадцать раундов — от первого варианта до запуска</h2></div></div>
  <div class="cols--wide cols">
   <ol class="tl">
    <li><time>16 дек.</time><h4>v1 · первый вариант по брифу</h4><p>Зелёная эко-палитра прямо из брифа и основные секции.</p></li>
    <li><time>16 дек.</time><h4>v2 · тёмные чернила и латунь</h4><p>«Мне не нравятся цвета и брендинг»: отклонено. Я хотел премиальности, но в более лёгком ключе.</p></li>
    <li><time>16 дек.</time><h4>v3 · Hometress как ориентир</h4><p>Я нашёл Hometress и сказал: вот так. Нарисованный дом, куда добавляешь комнаты, зелёный и небесно-голубой, без входа в аккаунт, кнопка «Забронировать», ведущая сразу на звонок или WhatsApp.</p></li>
    <li><time>16 дек.</time><h4>v4 · палитра Kriala</h4><p>Полночный синий, зелёный Kriala и лён, шрифты Fraunces, DM Sans и IBM Plex Mono.</p></li>
    <li><time>16 дек.</time><h4>v5 · «выглядит как сделанный ИИ»</h4><p>Везде только рисунки от руки: более «живописный» дом и нарисованные сцены «до/после».</p></li>
    <li><time>16 дек.</time><h4>v6 · всё на одном экране</h4><p>Первый экран помещается целиком, стрелка справа вверху исправлена, комнат для выбора стало больше.</p></li><li><time>17 дек.</time><h4>Логотип</h4><p>Выбрана идея логотипа #3: «третий лучше».</p></li>
    <li><time>20 дек.</time><h4>v7 · 10 комнат, бронирование в 5 шагов</h4><p>Ванная, гостиная, кухня, спальни… Поздние слоты, фильтры и анимированные шаги, которые всегда начинаются сверху.</p></li>
    <li><time>20 дек.</time><h4>v8 · таблица заявок и набор для соцсетей</h4><p>Каждое бронирование попадает в Google-таблицу. Я написал описания и обложки.</p></li>
    <li><time>20 дек.</time><h4>v9 · квартира, дом, офис</h4><p>Переключатель между тремя нарисованными зданиями, стрижка газона как услуга, занавес с птицами между страницами и милые экраны ошибок.</p></li>
    <li><time>20 дек.</time><h4>v10 · больше никакого «мрачного советского стиля»</h4><p>Квартиру и офис перерисовали в дружелюбном стиле дома, с детальными комнатами внутри.</p></li>
    <li><time>21 дек.</time><h4>v11 · тёмная тема, /en и /ru, полная проверка</h4><p>Полная тёмная тема, отдельные адреса для языков и первый полный аудит.</p></li>
    <li><time>21 дек.</time><h4>v12–v14 · солнце/луна, языковое облако, ночные огни</h4><p>Переключатель солнца и луны, сказочный занавес, облачко с птицей при смене языка и окна, которые светятся ночью. Те же лампы видны и днём.</p></li>
    <li><time>21 дек.</time><h4>Запуск на krialagroup.online</h4><p>Cloudflare плюс копия на GitHub Pages для России. Подруга в России сайт открыла.</p></li>
    <li><time>22–31 дек.</time><h4>После запуска</h4><p>Обязательный e-mail и проверка номера, фирменные письма, скорость на телефоне, контакты, 24/7, CRM, поисковики, калькулятор v2, выравнивание отступов и полный раунд по скорости и доступности.</p></li>
   </ol>
   <div>
    <div class="device" data-embed>
     <div class="device__screen"><div class="device__load"><div><b>Попробуйте прямо здесь</b><p class="small">Настоящий krialagroup.online внутри телефона.</p><button class="btn" type="button">Загрузить сайт</button></div></div></div>
    </div>
    <p class="small muted" style="text-align:center;margin-top:10px">Нажимайте на комнаты, меняйте язык или тему, начните бронирование. Это живой сайт, а не картинка.</p>
   </div>
  </div>
  <div class="gap"></div>
  <h3>Главная страница: запуск 21 декабря → сегодня</h3>
  {{ba:img/evo/107a419-desk-home.webp|img/evo/today-desk-home.webp|1600|1000|21 дек.|Сегодня|главная страница на компьютере}}
  <div class="gap"></div>
  <div class="cols">
   <div><h3>Бронирование на телефоне</h3>{{ba:img/evo/107a419-phone-booking.webp|img/evo/today-phone-booking.webp|585|1266|21 дек.|Сегодня|шаг бронирования на телефоне}}</div>
   <div><h3>Калькулятор: «какой-то мёртвый» → v2</h3>{{ba:img/evo/9d5295f-phone-pricing-calc.webp|img/evo/bcd9f76-phone-pricing-calc.webp|585|1266|v1 · 29 дек.|v2 · 30 дек.|калькулятор цены на телефоне}}</div>
  </div>
  <div class="gap"></div>
  <h3>Информационная архитектура</h3>
  <div class="cols--3 cols">
   <div class="card"><span class="tag">7 страниц × 3 языка</span><p>Главная · Услуги · Цены · Бронирование · О нас · Контакты · Правила, плюс страница 404 и личная CRM по адресу /crm.</p></div>
   <div class="card"><span class="tag">Сценарий главной</span><p>Дом (выбор комнат) → живой расчёт → услуги → как это работает → до/после → карта → вопросы → бронирование.</p></div>
   <div class="card"><span class="tag">Связь везде</span><p>Сначала звонок, потом WhatsApp, Messenger и Instagram, в таком порядке, потому что люди просили звонок первым. Входа в аккаунт нет нигде.</p></div>
  </div>
  <div class="gap"></div>
  <h3>Экраны на вашем языке и в вашей теме</h3>
  <p class="small muted">Эти картинки следуют языку и теме, которые вы выбрали вверху. Переключите их и посмотрите, как меняются экраны.</p>
  <div class="gallery gallery--wide">
   <figure class="shot">{{site:desk-rooms|Нарисованный дом с кликабельными комнатами}}<figcaption>Дом: 10 кликабельных комнат; переключение между квартирой, домом и офисом</figcaption></figure>
   <figure class="shot">{{site:desk-process|Как это работает, в четырёх нарисованных шагах}}<figcaption>Как это работает</figcaption></figure>
   <figure class="shot">{{site:desk-ba|Нарисованный слайдер «до/после»}}<figcaption>До/после: нарисовано вручную, можно тянуть</figcaption></figure>
   <figure class="shot">{{site:desk-area|Нарисованная карта Тбилиси и окрестностей}}<figcaption>Карта района работы, Тбилиси выделен</figcaption></figure>
   <figure class="shot">{{site:desk-calc|Калькулятор цены}}<figcaption>Калькулятор v2</figcaption></figure>
   <figure class="shot">{{site:desk-booking|Страница бронирования}}<figcaption>Бронирование</figcaption></figure>
   <figure class="shot">{{site:desk-about|Страница «О нас»}}<figcaption>О нас</figcaption></figure>
  </div>
  <div class="gap"></div>
  <div class="gallery gallery--sm">
   <figure class="phone-shot">{{site:phone-calc|Калькулятор на телефоне}}</figure>
   <figure class="phone-shot">{{site:phone-booking|Бронирование на телефоне}}</figure>
   <figure class="phone-shot">{{site:phone-faq|Вопросы на телефоне}}</figure>
   <figure class="phone-shot">{{site:phone-contact|Контакты на телефоне}}</figure>
   <figure class="phone-shot">{{site:phone-svcpage|Страница услуги на телефоне}}</figure>
  </div>
  <div class="gap"></div>
  <h3>Тёмная тема: спроектирована, а не инвертирована</h3>
  <div class="cols">
   <div>{{lightdark:desk-home|Светлая|Тёмная|главная страница}}</div>
   <div><p>У тёмной темы свой набор цветов: глубокий тёмно-синий, мягкий мятно-зелёный и тёплый белый текст. Меняются и рисунки. Окна загораются, лампы, которые были и днём, включаются, а солнце сменяет луна. Это было замечание тестировщика, к которому я отнёсся серьёзно: «лампу что, построили, когда настала ночь?»</p><p>Сайт всегда открывается в светлой теме и становится тёмным, только если нажать переключатель солнца и луны. Это моё решение. В тёмной теме на переключателе видно маленькое солнце, так что понятно, как вернуться.</p></div>
  </div>
  <div class="gap"></div>
  <h3>Видеообзор</h3>
  <video controls preload="none" poster="media/walkthrough-poster.jpg" width="1440" height="900"><source src="media/kriala-walkthrough-hd.mp4" type="video/mp4"></video>
  <p class="small muted">65 секунд: выбор комнат, до/после, карта, смена языка EN/RU/KA, тёмная тема и шаги бронирования. <a href="media/kriala-walkthrough-whatsapp.mp4" download>Скачать маленькую версию для WhatsApp (5 МБ)</a>.</p>
 </div>
</section>

<section class="ch ch--alt" id="ch-testing" data-no="08">
 <div class="wrap">
  <div class="ch__head"><div class="ch__no" aria-hidden="true">08</div><div><p class="eyebrow">Тестирование с людьми</p><h2>Около десяти человек, настоящие телефоны, много раундов</h2></div></div>
  <p class="lead">Kriala протестировали около 10 человек: мои друзья и первые пользователи, на своих телефонах, iPad и компьютерах, в Грузии и в России. Всем понравилось. По ходу они говорили, что сломано или непонятно, и я это менял. Тестирование было неформальным, без лаборатории и сценария, и я описываю его именно так.</p>
  <div class="tbl"><table>
   <thead><tr><th>Когда</th><th>Кто</th><th>Что произошло</th><th>Что я изменил</th></tr></thead>
   <tbody>
    <tr><td>21 дек.</td><td>Подруга в России</td><td>Вообще не могла открыть сайт: Cloudflare там часто медленный или заблокирован.</td><td>Вторая копия на GitHub Pages для России. <b>«У неё открылось».</b></td></tr>
    <tr><td>21 дек.</td><td>Один из друзей</td><td>Настоящее бронирование с телефона. Оно пришло в таблицу и мне на почту.</td><td>Подтверждение, что путь заявки работает от начала до конца. Тестовые строки потом удалены.</td></tr>
    <tr><td>21 дек.</td><td>Я, при тесте в Firefox</td><td>На последнем шаге не появлялось поле e-mail.</td><td>E-mail стал обязательным, с проверкой реальных доменов (gmail.com, mail.ru…) и только правильными грузинскими мобильными префиксами.</td></tr>
    <tr><td>21 дек.</td><td>Один из друзей</td><td>Последние изменения не появлялись: браузер держал старую версию.</td><td>Заголовки no-cache и автоматическая проверка версии, так что каждый посетитель сразу получает обновления.</td></tr>
    <tr><td>21 дек.</td><td>Друг с iPad</td><td>Браузер предложил перевести грузинскую страницу, и кнопка языка «ქარ» превратилась в русское слово «женщина».</td><td>Правильные языковые теги на каждой странице и translate="no" на тексте бренда. Теперь браузер ничего не переводит.</td></tr>
    <tr><td>21 дек.</td><td>Клиенты (письмо-подтверждение)</td><td>Письмо-подтверждение приходило не на том языке, простым текстом.</td><td>Письма теперь на языке сайта и полностью в фирменном стиле, с логотипом.</td></tr>
    <tr><td>22 дек.</td><td>Друзья, проверявшие на телефонах</td><td>«Грузится наполовину, плохо загружается, немного лагает».</td><td>Раунд скорости для телефонов: облегчённые рисунки и плавная прокрутка.</td></tr>
    <tr><td>29 дек.</td><td>Друг в России</td><td>Искал «Kriala Group» в Яндексе: ничего не нашлось.</td><td>Сайт подтверждён в Яндекс Вебмастере и Bing, в HTML добавлен настоящий текст для поисковых роботов.</td></tr>
    <tr><td>29 дек.</td><td>Мой брат-маркетолог</td><td>Попросил Google Analytics и Google Tag Manager.</td><td>Добавлены GA4 и GTM, плюс бережная к приватности статистика Cloudflare.</td></tr>
    <tr><td>29 дек.</td><td>Семья и друзья</td><td>Заполнили тестовые бронирования, чтобы попробовать CRM.</td><td>CRM очищена, оставлен один чётко помеченный демо-клиент.</td></tr>
    <tr><td>29 дек.</td><td>Один из друзей, вместе со мной</td><td>«Шаги заказа выглядят очень солидно и круто, но калькулятор… какой-то мёртвый».</td><td>Калькулятор v2: нарисованный, живой, с меняющимся расчётом (слайдер в главе 07).</td></tr>
   </tbody>
  </table></div>
  <div class="gap"></div>
  <div class="cols">
   <div class="card"><span class="tag">Честные ограничения</span><h3>Чего это тестирование не скажет</h3><ul class="ticks"><li>Друзья добры, поэтому «всем понравилось» — хороший знак, а не доказательство.</li><li>Никто не выполнял задания на время, и я не записывал сессии.</li><li>Все тестировщики меня знали, поэтому мнения незнакомого человека я пока не слышал.</li><li>Я записывал не каждое замечание, поэтому в таблице только то, что сохранилось в наших чатах.</li></ul></div>
   <div class="card"><span class="tag tag--mist">Дальше</span><h3>Полноценный тест добавил бы</h3><ul class="ticks"><li>5–8 незнакомых людей на каждый язык с конкретными заданиями («забронируйте уборку после ремонта на 60 м² на следующую пятницу»).</li><li>Время на задание и число завершённых бронирований.</li><li>Записи сессий на телефоне.</li><li>Короткий опрос после первых настоящих уборок.</li></ul></div>
  </div>
 </div>
</section>

<section class="ch" id="ch-fixes" data-no="09">
 <div class="wrap">
  <div class="ch__head"><div class="ch__no" aria-hidden="true">09</div><div><p class="eyebrow">Проблема → решение</p><h2>Каждая реальная проблема и что её решило</h2></div></div>
  <div class="fixes">
   <article class="fix"><time>16 дек.</time><h3>Второй вариант был не про меня</h3><dl><dt>Проблема</dt><dd>Тёмные чернила и латунь выглядели тяжело и не как домашний сервис.</dd><dt>Решение</dt><dd>Hometress как ориентир; полночный синий, зелёный и лён.</dd><dt>Итог</dt><dd>Спокойный премиальный вид, который остаётся дружелюбным.</dd></dl></article>
   <article class="fix"><time>16 дек.</time><h3>«Выглядит как сделанный ИИ»</h3><dl><dt>Причина</dt><dd>Шаблонные формы и визуал как со стоков.</dd><dt>Решение</dt><dd>Рисунки от руки везде, больше деталей и цвета.</dd><dt>Итог</dt><dd>У сайта появился свой характер.</dd></dl></article>
   <article class="fix"><time>16 дек.</time><h3>Слишком много прокрутки на первом экране</h3><dl><dt>Решение</dt><dd>Первый экран помещается целиком; сломанная стрелка исправлена; больше комнат для выбора.</dd><dt>Итог</dt><dd>Действие с ценой видно без прокрутки.</dd></dl></article>
   <article class="fix"><time>20 дек.</time><h3>«Далее» оставлял меня внизу</h3><dl><dt>Проблема</dt><dd>Каждый шаг бронирования открывался прокрученным вниз, без анимации.</dd><dt>Решение</dt><dd>Каждый шаг начинается сверху с мягким переходом.</dd><dt>Итог</dt><dd>Нужное действие всегда на виду.</dd></dl></article>
   <article class="fix"><time>20 дек.</time><h3>Изменить один ответ — значит пройти все шаги заново</h3><dl><dt>Решение</dt><dd>«Изменить» в итоге открывает нужный шаг, а после правки сразу возвращает к итогу.</dd><dt>Итог</dt><dd>Не нужно пять раз нажимать «Далее».</dd></dl></article>
   <article class="fix"><time>20 дек.</time><h3>«Мрачное здание в советском стиле»</h3><dl><dt>Решение</dt><dd>Квартиру и офис перерисовали в стиле дома, с детальными комнатами внутри.</dd><dt>Итог</dt><dd>Три здания, которые выглядят как одна семья.</dd></dl></article>
   <article class="fix"><time>21 дек.</time><h3>Лампа появлялась только ночью</h3><dl><dt>Решение</dt><dd>Те же лампы днём и ночью; ночью они светятся.</dd><dt>Итог</dt><dd>Тёмная тема — это тот же дом, только вечером.</dd></dl></article>
   <article class="fix"><time>21 дек.</time><h3>Первый экран на телефоне был «очень плохим»</h3><dl><dt>Решение</dt><dd>Новая раскладка первого экрана для телефона, место над подсказкой у дома.</dd><dt>Итог</dt><dd>Чисто от iPhone SE до больших Android.</dd></dl></article>
   <article class="fix"><time>21 дек.</time><h3>Из России не открывалось</h3><dl><dt>Решение</dt><dd>Копия на GitHub Pages для России.</dd><dt>Итог</dt><dd>«У неё открылось».</dd></dl></article>
   <article class="fix"><time>21 дек.</time><h3>Фальшивые e-mail и номера</h3><dl><dt>Решение</dt><dd>E-mail обязателен, с проверкой реального домена; грузинские мобильные только с правильными префиксами (5XX).</dd><dt>Итог</dt><dd>Более чистые заявки.</dd></dl></article>
   <article class="fix"><time>21 дек.</time><h3>Обновления не доходили до посетителей</h3><dl><dt>Причина</dt><dd>Кеш браузера.</dd><dt>Решение</dt><dd>Заголовки no-cache и автоматическая проверка версии.</dd><dt>Итог</dt><dd>Каждый посетитель видит самый новый сайт.</dd></dl></article>
   <article class="fix"><time>21 дек.</time><h3>iPad перевёл «ქარ» как «женщина»</h3><dl><dt>Решение</dt><dd>Правильные теги lang; translate="no" на тексте бренда.</dd><dt>Итог</dt><dd>Нежелательного перевода больше нет.</dd></dl></article>
   <article class="fix"><time>22 дек.</time><h3>Телефоны: «грузится наполовину, лагает»</h3><dl><dt>Решение</dt><dd>Облегчённые рисунки и плавная прокрутка; 31 декабря — заранее отрисованные сцены и отложенные скрипты.</dd><dt>Итог</dt><dd>Оценка на телефоне 48 → 94.</dd></dl></article>
   <article class="fix"><time>25 дек.</time><h3>Неудобный порядок способов связи</h3><dl><dt>Решение</dt><dd>Сначала звонок, потом WhatsApp, Messenger и Instagram, одинаково по всему сайту.</dd><dt>Итог</dt><dd>Самый быстрый способ связаться — первый.</dd></dl>{{ba:img/chat/chat-30.webp|img/chat/chat-31.webp|362|332|До|После|меню контактов}}</article>
   <article class="fix"><time>25 дек.</time><h3>Белые квадраты вокруг иконок в письме</h3><dl><dt>Решение</dt><dd>По-настоящему прозрачные иконки, выровненные типографика и отступы в письме.</dd><dt>Итог</dt><dd>Нормально выглядит и в тёмных почтовых приложениях.</dd></dl></article>
   <article class="fix"><time>29 дек.</time><h3>Google показывал «07:00–02:00»</h3><dl><dt>Решение</dt><dd>24/7 в тексте, в структурированных данных, в профиле компании и на всех языках.</dd><dt>Итог</dt><dd>Один правильный ответ везде.</dd></dl>{{img:img/chat/chat-34.webp|860|346|Результат Google, который ещё показывал старые часы}}</article>
   <article class="fix"><time>29 дек.</time><h3>Белая «обрезанная» иконка в тёмном Google</h3><dl><dt>Решение</dt><dd>Тёмно-синий квадрат как иконка для поиска, читается и на светлых, и на тёмных результатах.</dd><dt>Итог</dt><dd>Аккуратная иконка в выдаче.</dd></dl></article>
   <article class="fix"><time>29 дек.</time><h3>Search Console: страницы не индексировались</h3><dl><dt>Причина</dt><dd>Дублирующиеся адреса, проблемы с canonical и редиректами.</dd><dt>Решение</dt><dd>Один canonical-адрес на страницу, редиректы 301, чистая карта сайта с hreflang; индексация запрошена постранично.</dd><dt>Итог</dt><dd>Все страницы корректны; Google обходит их заново.</dd></dl></article>
   <article class="fix"><time>29 дек.</time><h3>В Яндексе ничего</h3><dl><dt>Решение</dt><dd>Подтверждение в Яндексе и Bing, настоящий текст в HTML.</dd><dt>Итог</dt><dd>Ждём индексации.</dd></dl></article>
   <article class="fix"><time>29–30 дек.</time><h3>Калькулятор, который «какой-то мёртвый»</h3><dl><dt>Решение</dt><dd>Калькулятор v2: нарисованные комнаты, счётчики, меняющийся расчёт; затем исправлены отступ сверху у панели и подгонка рисунка.</dd><dt>Итог</dt><dd>С ним хочется поиграть.</dd></dl>{{img:img/chat/chat-42.webp|1600|868|Проблема с отступами в калькуляторе, которую я заметил}}</article>
   <article class="fix"><time>30 дек.</time><h3>Проблемы с отступами по всему сайту</h3><dl><dt>Решение</dt><dd>Общее выравнивание отступов: ритм секций, слайдер по центру, заголовки и отступы в бронировании.</dd><dt>Итог</dt><dd>Одинаковые отступы на каждой странице.</dd></dl></article>
   <article class="fix"><time>31 дек.</time><h3>Медленная первая загрузка на телефоне</h3><dl><dt>Причина</dt><dd>Большие сцены, рисовавшиеся на лету, блокирующие скрипты и шрифты из Google.</dd><dt>Решение</dt><dd>Заранее отрисованные сцены в WebP, отложенные скрипты, шрифты на своём сервере, которые грузятся после первой отрисовки.</dd><dt>Итог</dt><dd>LCP на телефоне 5,9 с → 2,7 с; блокировка 1454 → 94 мс.</dd></dl></article>
   <article class="fix"><time>31 дек.</time><h3>Пропала форма бронирования (поймано до релиза)</h3><dl><dt>Причина</dt><dd>После перевода скриптов в отложенный режим форма пропускала свой сигнал «собраться».</dd><dt>Решение</dt><dd>Запуск ждёт загрузки страницы; это поймало попиксельное сравнение.</dd><dt>Итог</dt><dd>Исправлено до того, как это увидел хоть один посетитель.</dd></dl></article>
   <article class="fix"><time>31 дек.</time><h3>Макет прыгал при загрузке</h3><dl><dt>Причина</dt><dd>Секции отрисовывались раньше, чем скрипты их заполняли (сдвиг макета 0,49).</dd><dt>Решение</dt><dd>Секции невидимы, пока не собраны, а запасные шрифты подобраны по размеру.</dd><dt>Итог</dt><dd>Сдвиг макета 0–0,02.</dd></dl></article>
   <article class="fix"><time>31 дек.</time><h3>Быстрые нажатия на смену языка терялись</h3><dl><dt>Решение</dt><dd>Побеждает последнее нажатие; меню на телефоне ждёт анимацию облака.</dd><dt>Итог</dt><dd>«Спам»-тест смены языка проходит на всех движках.</dd></dl></article>
   <article class="fix"><time>31 дек.</time><h3>Мелкие проблемы с контрастом и нажатием</h3><dl><dt>Решение</dt><dd>Приглушённый текст стал темнее (5,1 : 1), зоны нажатия больше без изменения вида, текст 16 px на телефоне, настоящие заголовки в подвале.</dd><dt>Итог</dt><dd>Доступность главной 95 → 100.</dd></dl></article>
   <article class="fix"><time>31 дек.</time><h3>Две строки в файле заголовков слиплись</h3><dl><dt>Причина</dt><dd>Пропущенный перенос строки соединил правила для файла версии и карты сайта.</dd><dt>Решение</dt><dd>Разделили снова.</dd><dt>Итог</dt><dd>version.json никогда не кешируется, правило для карты сайта работает.</dd></dl></article>
  </div>
 </div>
</section>

<section class="ch ch--alt" id="ch-build" data-no="10">
 <div class="wrap">
  <div class="ch__head"><div class="ch__no" aria-hidden="true">10</div><div><p class="eyebrow">Разработка и тесты</p><h2>Как это устроено и откуда я знаю, что оно работает</h2></div></div>
  <div class="cols--3 cols">
   <div class="card"><span class="tag">Стек</span><h3>Просто и быстро</h3><p>Чистые HTML, CSS и JavaScript без фреймворка. Нарисованные SVG-сцены заранее переводятся в WebP. Небольшой скрипт сборки делает страницы /en и /ru. Всё работает на Cloudflare Worker на krialagroup.online, плюс копия на GitHub Pages для России.</p></div>
   <div class="card"><span class="tag">Заявки</span><h3>Ни одна заявка не теряется</h3><p>Бронирование → Google Apps Script → Google-таблица + письмо мне + письмо-подтверждение клиенту (Brevo). Есть поле-ловушка для ботов, проверки на сервере и безопасный текст в таблице (вставка формул заблокирована).</p></div>
   <div class="card"><span class="tag">Личная CRM</span><h3>krialagroup.online/crm</h3><p>Войти могут только разрешённые адреса, по одноразовому коду. Три неверные попытки блокируют вход. Сессия сохраняется до выхода, есть роли: администратор и команда с ограниченными правами. Клиенты, статусы, заметки, запросы, уведомления и расходы, на грузинском, английском и русском.</p></div>
  </div>
  <div class="gap"></div>
  <div class="cols">
   <div class="card"><span class="tag">Как я работаю с ИИ</span><h3>Промпт → проверка → тест → снова</h3><p>Я простыми словами описываю, что хочу, часто со скриншотом проблемы. Claude пишет код и проверяет его в настоящих браузерах. Я смотрю результат на своём телефоне и ноутбуке. Если не нравится, говорю, и это меняется или откатывается: 22 декабря я попробовал большой «аудиторский» промпт от другого ИИ в отдельной ветке, результат не понравился, и я его выбросил. Без моего «да» ничего не уходит в продакшн.</p></div>
   <div class="card"><span class="tag">Безопасность</span><h3>Приватно по умолчанию</h3><ul class="ticks"><li>Только HTTPS (HSTS), строгий Content-Security-Policy, nosniff, Permissions-Policy.</li><li>Ни ключей, ни паролей в коде; секреты хранятся в Cloudflare.</li><li>Репозиторий с исходниками на GitHub приватный. Посторонние видят «not found».</li><li>CRM нельзя встроить во фрейм нигде; сайт может встраивать только этот кейс.</li></ul></div>
  </div>
  <div class="gap"></div>
  <h3>Скорость: раунд 31 декабря (Lighthouse, медиана 5 запусков на живом сайте)</h3>
  <div class="tbl tbl--narrow"><table>
   <thead><tr><th>Главная страница</th><th>До</th><th>После</th></tr></thead>
   <tbody>
    <tr><td>Скорость на телефоне</td><td class="bad">48</td><td class="good">94</td></tr>
    <tr><td>Телефон: показ крупнейшего элемента (LCP)</td><td class="bad">5,9 с</td><td class="good">2,7 с</td></tr>
    <tr><td>Телефон: время блокировки (TBT)</td><td class="bad">1454 мс</td><td class="good">94 мс</td></tr>
    <tr><td>Телефон: первый текст (FCP)</td><td>2,8 с</td><td class="good">1,7 с</td></tr>
    <tr><td>Скорость на компьютере</td><td>90</td><td class="good">100</td></tr>
    <tr><td>Доступность (телефон)</td><td>95</td><td class="good">100</td></tr>
    <tr><td>Лучшие практики · SEO</td><td>100 · 100</td><td class="good">100 · 100</td></tr>
   </tbody>
  </table></div>
  <p class="small muted">Каждая живая страница получает на телефоне 94–97. Доступность — 100 на большинстве страниц и 96–97 на нескольких. Единственное, что снижает оценку, — ярко-зелёное «ჯგუფი» в логотипе (2,6 : 1). WCAG разрешает это для логотипов, и я сохранил цвет бренда.</p>
  <div class="gap"></div>
  <div class="cols">
   <div>{{ba:img/speed/phone-light-home-before.webp|img/speed/phone-light-home-after.webp|585|1266|До|После|главная на телефоне — тот же вид, гораздо быстрее}}</div>
   <div class="card"><span class="tag">Тестирование</span><h3>Что проверяется каждый раз</h3><ul class="ticks"><li>11 размеров экрана, от телефонов 320 px до экранов 1920 px, плюс альбомная ориентация.</li><li>Движки Chromium и Firefox.</li><li>3 языка × светлая и тёмная тема.</li><li>220 автоматических сценариев клиента: бронирование, звонок, WhatsApp, смена языка, кнопка «назад», обновление на середине, неверный ввод. На живом сайте проходят 220/220.</li><li>Попиксельное сравнение с замороженной копией «до», чтобы выходили только задуманные изменения.</li><li>Проверка, что нигде не остался текст на чужом языке, и «спам»-тест быстрых нажатий на язык и тему.</li></ul></div>
  </div>
  <div class="gap"></div>
  <h3>Находимость</h3>
  <p>Заголовки и описания на каждом языке, картинки Open Graph, один canonical-адрес на страницу, hreflang для ka/en/ru, карта сайта с 21 адресом, структурированные данные CleaningService (24/7, зона обслуживания, телефон), Google Search Console, Bing и Яндекс Вебмастер, а также профиль в Google Business (создан, ждёт подтверждения).</p>
 </div>
</section>

<section class="ch" id="ch-results" data-no="11">
 <div class="wrap">
  <div class="ch__head"><div class="ch__no" aria-hidden="true">11</div><div><p class="eyebrow">Результаты и следующие шаги</p><h2>Где Kriala сегодня</h2></div></div>
  <div class="cols">
   <div>
    <h3>Что работает</h3>
    <ul class="ticks"><li>krialagroup.online на трёх языках, в светлой и тёмной теме, быстрый на телефоне.</li><li>Бронирование, которое доходит до меня тремя путями: таблица, почта и CRM.</li><li>Instagram, Facebook, готовые карточки каталога для WhatsApp и корпоративная почта.</li><li>Готовые к печати визитки, флаеры, QR-карточка и прототипы униформы.</li><li>Около 10 тестировщиков, и всем понравилось.</li></ul>
    <h3>Честно о результатах</h3>
    <p>Бизнес-результатов, которые можно показать, у Kriala пока нет: ни публичных отзывов, ни статистики бронирований, ни выручки. Выдумывать я не буду. С первого месяца буду измерять: заявки в неделю, нажатия на звонок и WhatsApp, завершённые бронирования, позиции в поиске и первые настоящие отзывы.</p>
   </div>
   <div>
    <h3>Чему я научился</h3>
    <div class="card"><ul class="ticks"><li><b>Как основатель:</b> сайт — лишь одна часть. Название, почта, печать, соцсети и поиск должны говорить одно и то же.</li><li><b>Как дизайнер:</b> моё чутьё, когда я говорил «похоже на ИИ» или «какой-то мёртвый», каждый раз оказывалось право. Сказать это вслух значило сделать работу лучше.</li><li><b>Работая с ИИ:</b> ясные промпты, скриншоты и быстрая обратная связь лучше длинных ТЗ. Тест на реальных устройствах ловит то, чего макет никогда не покажет.</li><li><b>О честности:</b> новый бизнес с ценами «от» и реальными контактами выглядит надёжнее, чем с фальшивыми отзывами.</li></ul></div>
    <h3>Дальше</h3>
    <ul class="ticks"><li>Напечатать визитки и флаеры, сделать первую униформу.</li><li>Подтвердить профиль в Google Business и собрать первые настоящие отзывы.</li><li>Утвердить итоговые цены на шесть услуг и условия гарантии.</li><li>Настоящие фото «до/после» с объектов, с разрешения клиентов.</li><li>Полноценный тест с незнакомыми людьми (глава 08).</li></ul>
   </div>
  </div>
 </div>
</section>

<section class="ch ch--alt" id="ch-links" data-no="12">
 <div class="wrap">
  <div class="ch__head"><div class="ch__no" aria-hidden="true">12</div><div><p class="eyebrow">Ссылки</p><h2>Посмотрите сами</h2></div></div>
  <div class="links">
   <a class="link" href="https://krialagroup.online/ru/" target="_blank" rel="noopener noreferrer"><b>krialagroup.online ↗</b><span>Живой сайт компании</span></a>
   <a class="link" href="https://www.instagram.com/krialagroup" target="_blank" rel="noopener noreferrer"><b>Instagram ↗</b><span>@krialagroup</span></a>
   <a class="link" href="https://www.facebook.com/krialagroup" target="_blank" rel="noopener noreferrer"><b>Facebook ↗</b><span>facebook.com/krialagroup</span></a>
   <a class="link" href="brand-kit/kriala-brand-kit.zip" download><b>Бренд-кит ↓</b><span>Логотипы (SVG), цвета и краткое описание компании</span></a>
   <a class="link" href="pdf/kriala-case-study-ru.pdf" target="_blank" rel="noopener"><b>PDF-версия ↓</b><span>Этот кейс в формате A4 PDF</span></a>
  </div>
 </div>
</section>
<footer class="credits"><div class="wrap"><p><b>Авторство.</b> Kriala Group с нуля основал и построил Саба: бизнес, айдентика бренда, логотипы, печать, униформа, соцсети, настройка домена и почты, продуктовый и UX/UI-дизайн и фронтенд-разработка — вместе с Claude в роли ИИ-напарника по программированию.</p><p class="small muted">Всё здесь — правда. Цифры взяты из Lighthouse, истории git проекта и наших рабочих чатов. Персоны — гипотезы. Имена тестировщиков намеренно не указаны. © 2026 Kriala Group.</p></div></footer>
`
};
