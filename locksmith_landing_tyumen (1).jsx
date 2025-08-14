import React from "react";

// Одностраничный лендинг "мастера по вскрытию замков" для Тюмени
// TailwindCSS assumed. Использует простую структуру: Hero, Services, HowItWorks, Advantages, FAQ, Contact

export default function LocksmithLanding() {
  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 antialiased">
      <header className="container mx-auto p-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-yellow-400 to-yellow-500 flex items-center justify-center shadow-md">
            <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6 text-gray-900" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 11c0 1.104-.9 2-2 2s-2-.896-2-2 .9-2 2-2 2 .896 2 2z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5" />
            </svg>
          </div>
          <div>
            <h1 className="text-xl font-semibold">Геннадий — мастер по вскрытию замков</h1>
            <p className="text-xs text-gray-400">Тюмень — честно, спокойно, по делу</p>
          </div>
        </div>
        <nav className="hidden md:flex gap-6 text-sm text-gray-300">
          <a href="#services" className="hover:text-white">Услуги</a>
          <a href="#how" className="hover:text-white">Как работаю</a>
          <a href="#faq" className="hover:text-white">Вопросы</a>
          <a href="#contact" className="hover:text-white">Связаться</a>
        </nav>
      </header>

      <main className="container mx-auto px-6 py-12">
        {/* Hero */}
        <section className="grid md:grid-cols-2 gap-8 items-center mb-12">
          <div>
            <h2 className="text-3xl md:text-4xl font-extrabold leading-tight">
              ❌ <span className="text-yellow-400">Без громких слов</span> — просто открываю замки и автомобили
            </h2>
            <p className="mt-4 text-gray-300 max-w-xl">
              Никаких «от 500 ₽», «приеду за 5 минут» или «работаю 24/7». Вы общаетесь со мной — не с диспетчером. Цена и время приезда называю сразу по телефону и они не меняются на месте.
            </p>

            <div className="mt-6 flex gap-3">
              <a href="#contact" className="inline-block bg-yellow-400 text-gray-900 px-5 py-2 rounded-md font-medium">Связаться</a>
              <a href="#services" className="inline-block border border-gray-700 px-5 py-2 rounded-md text-gray-300 hover:text-white">Услуги</a>
            </div>

            <div className="mt-6 text-sm text-gray-400 max-w-xl">
              <p><strong>Тюмень.</strong> Работаю только при подтверждённых документах на объект. Сомнительные обращения — обход.</p>
            </div>
          </div>

          <div className="relative">
            <div className="rounded-xl bg-gradient-to-br from-gray-800 to-gray-700 p-6 shadow-xl">
              <div className="w-full h-64 bg-[url('/images/lock-sample.jpg')] bg-cover bg-center rounded-md opacity-90" />
            </div>
            <div className="absolute -bottom-6 left-6 bg-gradient-to-br from-yellow-400 to-yellow-500 px-4 py-2 rounded-md shadow-lg text-gray-900 font-semibold">Аварийное вскрытие и замена</div>
          </div>
        </section>

        {/* Services */}
        <section id="services" className="mb-12">
          <h3 className="text-2xl font-bold mb-4">Услуги</h3>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="p-5 bg-gray-800 rounded-lg">
              <h4 className="font-semibold text-lg">Вскрытие замков и дверей</h4>
              <p className="text-gray-400 mt-2">Квартиры, дома, офисы, гаражи — аккуратно, по возможности без повреждений.</p>
            </div>
            <div className="p-5 bg-gray-800 rounded-lg">
              <h4 className="font-semibold text-lg">Замена и установка</h4>
              <p className="text-gray-400 mt-2">Подбор и монтаж цилиндров, сувальдных и накладных замков. Гарантия на работу.</p>
            </div>
            <div className="p-5 bg-gray-800 rounded-lg">
              <h4 className="font-semibold text-lg">Вскрытие автомобилей</h4>
              <p className="text-gray-400 mt-2">Все марки — аккуратно, без царапин. Цена называется заранее.</p>
            </div>
          </div>
        </section>

        {/* How it works */}
        <section id="how" className="mb-12">
          <h3 className="text-2xl font-bold mb-4">Как всё происходит</h3>
          <div className="grid md:grid-cols-5 gap-4 text-center text-sm">
            <div className="p-4 bg-gray-800 rounded-lg">
              <div className="font-semibold text-yellow-400">1. Звонок</div>
              <div className="text-gray-400 mt-2">Вы объясняете проблему.</div>
            </div>
            <div className="p-4 bg-gray-800 rounded-lg">
              <div className="font-semibold text-yellow-400">2. Договор</div>
              <div className="text-gray-400 mt-2">Озвучиваю цену и время до выезда.</div>
            </div>
            <div className="p-4 bg-gray-800 rounded-lg">
              <div className="font-semibold text-yellow-400">3. Приезд</div>
              <div className="text-gray-400 mt-2">Приезжаю лично, без посредников.</div>
            </div>
            <div className="p-4 bg-gray-800 rounded-lg">
              <div className="font-semibold text-yellow-400">4. Работа</div>
              <div className="text-gray-400 mt-2">Вскрытие или замена, четко и аккуратно.</div>
            </div>
            <div className="p-4 bg-gray-800 rounded-lg">
              <div className="font-semibold text-yellow-400">5. Оплата</div>
              <div className="text-gray-400 mt-2">Оплата после результата.</div>
            </div>
          </div>
        </section>

        {/* Advantages */}
        <section className="mb-12">
          <h3 className="text-2xl font-bold mb-4">Почему выбирают меня</h3>
          <ul className="grid md:grid-cols-3 gap-4 text-gray-300">
            <li className="bg-gray-800 p-4 rounded-lg">Профильное обучение и реальный опыт</li>
            <li className="bg-gray-800 p-4 rounded-lg">Без навязанных услуг — только по делу</li>
            <li className="bg-gray-800 p-4 rounded-lg">Честный расчёт и прозрачные условия</li>
            <li className="bg-gray-800 p-4 rounded-lg">Вы работаете напрямую со мной</li>
            <li className="bg-gray-800 p-4 rounded-lg">Только при наличии документов</li>
            <li className="bg-gray-800 p-4 rounded-lg">Гарантия аккуратной работы</li>
          </ul>
        </section>

        {/* FAQ */}
        <section id="faq" className="mb-12">
          <h3 className="text-2xl font-bold mb-4">Частые вопросы</h3>
          <div className="space-y-4">
            <div className="bg-gray-800 p-4 rounded-lg">
              <div className="font-semibold">Сколько стоит вызов?</div>
              <div className="text-gray-400 mt-2">Цена зависит от типа замка и времени суток — называю диапазон сразу по телефону, окончательная сумма не растёт после осмотра.</div>
            </div>
            <div className="bg-gray-800 p-4 rounded-lg">
              <div className="font-semibold">Вы приедете без документов?</div>
              <div className="text-gray-400 mt-2">Нет — выезд только при подтверждении права (паспорт, договор и т.п.).</div>
            </div>
            <div className="bg-gray-800 p-4 rounded-lg">
              <div className="font-semibold">Как долго ждать?</div>
              <div className="text-gray-400 mt-2">Стараюсь выезжать быстро, точное время завиcит от моей текущей занятости и расстояния.</div>
            </div>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="mb-24">
          <h3 className="text-2xl font-bold mb-4">Связаться</h3>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-gray-800 p-6 rounded-lg">
              <h4 className="font-semibold">Форма связи</h4>
              <p className="text-gray-400 mt-2">Оставьте заявку — я свяжусь и назову цену и время.</p>
              <form className="mt-4 space-y-3">
                <input className="w-full p-3 rounded bg-gray-900 border border-gray-700" placeholder="Имя" />
                <input className="w-full p-3 rounded bg-gray-900 border border-gray-700" placeholder="Телефон или Viber/WhatsApp" />
                <textarea className="w-full p-3 rounded bg-gray-900 border border-gray-700" placeholder="Коротко — что случилось"></textarea>
                <button type="button" className="mt-2 bg-yellow-400 text-gray-900 px-4 py-2 rounded">Отправить</button>
              </form>
            </div>

            <div className="bg-gray-800 p-6 rounded-lg">
              <h4 className="font-semibold">Информация</h4>
              <p className="text-gray-400 mt-2">Работаю лично. Вы общаетесь со мной напрямую, без посредников.</p>
              <p className="text-gray-400 mt-2">Цены называю заранее. Выезд при наличии документов, подтверждающих право.</p>
              <p className="text-gray-400 mt-4">Если нужно — могу прислать фото до/после работ и краткие рекомендации по безопасности.</p>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-gray-800 py-6">
        <div className="container mx-auto px-6 text-center text-gray-500">© Мастер по вскрытию замков — Геннадий. Все права защищены.</div>
      </footer>
    </div>
  );
}
