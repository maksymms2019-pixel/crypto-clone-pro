// Source-language keys keep translations traceable; parameters are positional.
const rows = `
Не вдалось виконати авто-вхід через Telegram. Перезапусти Mini-App.|Telegram sign-in failed. Restart the Mini App.|No se pudo iniciar sesión con Telegram. Reinicia la miniapp.|Telegram-Anmeldung fehlgeschlagen. Starte die Mini-App neu.
Обери монету|Choose a coin|Elige una moneda|Coin auswählen
Пошук монети…|Search coins…|Buscar monedas…|Coins suchen…
Монетка|Coin|Moneda|Coin
Срібна монета|Silver coin|Moneda de plata|Silbercoin
Діамантова монета|Diamond coin|Moneda de diamante|Diamantcoin
Увійди, щоб збирати монетки|Sign in to collect coins|Inicia sesión para recoger monedas|Melde dich an, um Coins zu sammeln
Зачекай трохи перед наступною монеткою|Wait a moment before the next coin|Espera un momento antes de la siguiente moneda|Warte kurz vor dem nächsten Coin
Не вдалось зарахувати монетку|Could not credit the coin|No se pudo abonar la moneda|Coin konnte nicht gutgeschrieben werden
Спробуй ще раз за мить|Try again in a moment|Inténtalo de nuevo en un momento|Versuche es gleich erneut
Новий рівень: {0}|New level: {0}|Nuevo nivel: {0}|Neue Stufe: {0}
Відкрити щоденну скриню|Open daily chest|Abrir cofre diario|Tägliche Truhe öffnen
Мої монетки|My coins|Mis monedas|Meine Coins
Ти в рейтингу 🏆|You're on the leaderboard 🏆|Estás en la clasificación 🏆|Du bist in der Rangliste 🏆
Тебе приховано з рейтингу|You're hidden from the leaderboard|No apareces en la clasificación|Du bist in der Rangliste ausgeblendet
Не вдалось змінити налаштування|Could not update settings|No se pudieron cambiar los ajustes|Einstellungen konnten nicht geändert werden
Цей код уже забрали 😔|This code has already been claimed 😔|Este código ya se ha usado 😔|Dieser Code wurde bereits eingelöst 😔
Такого коду не існує|This code does not exist|Este código no existe|Dieser Code existiert nicht
Не вдалось активувати код|Could not redeem the code|No se pudo canjear el código|Code konnte nicht eingelöst werden
Не вдалось створити код|Could not create the code|No se pudo crear el código|Code konnte nicht erstellt werden
Спробуй ще раз за мить|Try again in a moment|Inténtalo de nuevo en un momento|Versuche es gleich erneut
Coin ID скопійовано|Coin ID copied|Coin ID copiado|Coin ID kopiert
Гаманець|Wallet|Monedero|Wallet
Рейтинг|Leaderboard|Clasificación|Rangliste
Розіграші|Giveaways|Sorteos|Verlosungen
Закрити|Close|Cerrar|Schließen
монеток|coins|monedas|Coins
монет|coins|monedas|Coins
Щоденна скриня готова|Daily chest is ready|El cofre diario está listo|Die tägliche Truhe ist bereit
Скриня вже відкрита|Chest already opened|Cofre ya abierto|Truhe bereits geöffnet
Монети, буст ×2 або золотий дощ|Coins, a ×2 boost or gold rain|Monedas, un impulso ×2 o lluvia de oro|Coins, ×2-Boost oder Goldregen
Відкрити|Open|Abrir|Öffnen
Активний буст|Active boost|Impulso activo|Aktiver Boost
— ще|— remaining|— quedan|— noch
монеток зібрано|coins collected|monedas recogidas|Coins gesammelt
Рівень:|Level:|Nivel:|Stufe:
Максимум|Maximum|Máximo|Maximum
Ще|More|Más|Mehr
монеток до рівня «|coins to level “|monedas para el nivel «|Coins bis zur Stufe „
Ти на максимальному рівні 🔥|You're at the highest level 🔥|Estás en el nivel máximo 🔥|Du hast die höchste Stufe erreicht 🔥
Рівні|Levels|Niveles|Stufen
Монетка з'являється на екрані час від часу — тапни по ній, щоб зібрати. Трапляються срібні (+30) і діамантові (+100).|Coins appear on screen from time to time — tap to collect. Look out for silver (+30) and diamond (+100) coins.|De vez en cuando aparecen monedas en pantalla: tócalas para recogerlas. Hay monedas de plata (+30) y de diamante (+100).|Ab und zu erscheinen Coins auf dem Bildschirm — tippe darauf, um sie zu sammeln. Es gibt Silbercoins (+30) und Diamantcoins (+100).
Монетки дають участь у розіграшах і аірдропах — деталі у вкладці «Розіграші».|Coins let you join giveaways and airdrops — see the Giveaways tab for details.|Las monedas te permiten participar en sorteos y airdrops. Consulta la pestaña Sorteos.|Coins ermöglichen die Teilnahme an Verlosungen und Airdrops — mehr im Tab Verlosungen.
Ти — #{0}|You're #{0}|Tu puesto: #{0}|Dein Platz: #{0}
Ти поки поза рейтингом|You're not on the leaderboard yet|Aún no estás en la clasificación|Du bist noch nicht in der Rangliste
Участь вимкнена — увімкни, щоб з'явитись|Participation is off — enable it to appear|La participación está desactivada: actívala para aparecer|Teilnahme deaktiviert — aktiviere sie, um angezeigt zu werden
Брати участь у розіграшах|Join giveaways|Participar en sorteos|An Verlosungen teilnehmen
Твоє ім'я та баланс видно в рейтингу|Your name and balance are visible on the leaderboard|Tu nombre y saldo son visibles en la clasificación|Dein Name und Guthaben sind in der Rangliste sichtbar
Завантажую рейтинг…|Loading leaderboard…|Cargando clasificación…|Rangliste wird geladen…
Рейтинг поки порожній — будь першим 🚀|The leaderboard is empty — be the first 🚀|La clasificación está vacía: sé el primero 🚀|Die Rangliste ist leer — sei der Erste 🚀
(ти)|(you)|(tú)|(du)
Промокод|Promo code|Código promocional|Aktionscode
Активувати|Redeem|Canjear|Einlösen
Хто перший увів код — той і забрав монетки.|The first person to enter the code claims the coins.|La primera persona en introducir el código se lleva las monedas.|Wer den Code zuerst eingibt, erhält die Coins.
Адмін · створити код|Admin · create code|Admin · crear código|Admin · Code erstellen
Кількість монеток|Coin amount|Cantidad de monedas|Coin-Anzahl
Створити|Create|Crear|Erstellen
вільний|available|disponible|verfügbar
Твій Coin ID|Your Coin ID|Tu Coin ID|Deine Coin ID
Скопійовано|Copied|Copiado|Kopiert
Копіювати|Copy|Copiar|Kopieren
Замість скріншотів: під час розіграшу просто називаєш свій Coin ID — організатор звіряє його з офіційним зрізом балансів.|No screenshots needed: give your Coin ID during a giveaway and the organizer checks the official balance snapshot.|No necesitas capturas: da tu Coin ID durante el sorteo y el organizador lo comprobará en el registro oficial de saldos.|Keine Screenshots nötig: Nenne bei einer Verlosung deine Coin ID. Der Veranstalter prüft den offiziellen Guthabenstand.
Мої результати в розіграшах|My giveaway results|Mis resultados en sorteos|Meine Verlosungsergebnisse
Завантажую…|Loading…|Cargando…|Wird geladen…
Зріз балансів фіксується в момент розіграшу і незмінний — твій результат завжди можна перевірити тут. Жодних скріншотів.|Balances are frozen at the giveaway time — you can always verify your result here. No screenshots needed.|Los saldos se fijan al realizar el sorteo: puedes comprobar tu resultado aquí. Sin capturas.|Guthabenstände werden zum Verlosungszeitpunkt eingefroren — dein Ergebnis ist hier jederzeit überprüfbar. Ohne Screenshots.
Картинку збережено|Image saved|Imagen guardada|Bild gespeichert
Не вдалось згенерувати картинку|Could not generate image|No se pudo generar la imagen|Bild konnte nicht erstellt werden
Завантажити картинку|Download image|Descargar imagen|Bild herunterladen
Деталі|Details|Detalles|Details
зараз|now|ahora|jetzt
Скриня вже відкрита — заходь пізніше 🎁|Chest already opened — come back later 🎁|Cofre ya abierto: vuelve más tarde 🎁|Truhe bereits geöffnet — komm später wieder 🎁
Не вдалось відкрити скриню|Could not open chest|No se pudo abrir el cofre|Truhe konnte nicht geöffnet werden
Щоденна скриня|Daily chest|Cofre diario|Tägliche Truhe
Усередині — комбінація з 5 монет, буст ×2 на годину або золотий дощ. Заходь щодня: серія входів додає бонус.|Inside: a 5-coin combo, a one-hour ×2 boost or gold rain. Come back daily for streak bonuses.|Dentro: un combo de 5 monedas, un impulso ×2 durante una hora o lluvia de oro. Vuelve cada día para obtener bonos por racha.|Darin: eine 5-Coin-Kombination, ein ×2-Boost für eine Stunde oder Goldregen. Tägliche Besuche bringen Serienboni.
Відкриваю…|Opening…|Abriendo…|Wird geöffnet…
Відкрити скриню|Open chest|Abrir cofre|Truhe öffnen
Комбінація з 5 монет 🎰|5-coin combo 🎰|Combo de 5 monedas 🎰|5-Coin-Kombination 🎰
Буст ×2|×2 boost|Impulso ×2|×2-Boost
Найближчу годину кожна монетка дає вдвічі більше|Every coin is worth double for the next hour|Cada moneda vale el doble durante la próxima hora|Jeder Coin zählt in der nächsten Stunde doppelt
бонусом|bonus|de bono|Bonus
Золотий дощ ✨|Gold rain ✨|Lluvia de oro ✨|Goldregen ✨
Серія:|Streak:|Racha:|Serie:
Забрати|Claim|Recoger|Abholen
Недостатньо монеток|Not enough coins|No hay suficientes monedas|Nicht genug Coins
Ставки вже закрито|Betting has closed|Las apuestas están cerradas|Vorhersagen sind geschlossen
Ти вже зробив прогноз|You already made a prediction|Ya has hecho una predicción|Du hast bereits eine Vorhersage abgegeben
Увійди, щоб грати|Sign in to play|Inicia sesión para jugar|Zum Spielen anmelden
Результат|Result|Resultado|Ergebnis
Ціна о 21:00 буде вище за|Will the price at 21:00 (Kyiv) be higher than|¿Será el precio a las 21:00 (Kyiv) superior a|Wird der Preis um 21:00 Uhr (Kyjiw) höher sein als
Фінал:|Final:|Final:|Endstand:
= без змін|= unchanged|= sin cambios|= unverändert
Твій прогноз:|Your prediction:|Tu predicción:|Deine Vorhersage:
Ставки закрито|Betting closed|Apuestas cerradas|Vorhersagen geschlossen
учасн.|participants|participantes|Teilnehmer
Раунд скасовано, ставки повернено|Round cancelled, stakes refunded|Ronda cancelada, apuestas reembolsadas|Runde abgebrochen, Einsätze erstattet
Помилка|Error|Error|Fehler
Прогноз прийнято! Результат о 21:00|Prediction accepted! Result at 21:00 (Kyiv)|¡Predicción aceptada! Resultado a las 21:00 (Kyiv)|Vorhersage angenommen! Ergebnis um 21:00 Uhr (Kyjiw)
🔮 Прогноз дня|🔮 Daily prediction|🔮 Predicción del día|🔮 Tagesvorhersage
Вгадай — ×2 і квиток 🎟|Get it right — ×2 and a ticket 🎟|Acierta: ×2 y un boleto 🎟|Richtig tippen — ×2 und ein Los 🎟
Новий раунд стартує щодня о 12:00 (Київ)|A new round starts daily at 12:00 (Kyiv)|Nueva ronda cada día a las 12:00 (Kyiv)|Neue Runde täglich um 12:00 Uhr (Kyjiw)
▲ твій|▲ yours|▲ tuya|▲ deine
▼ твій|▼ yours|▼ tuya|▼ deine
Скасувати раунд і повернути ставки?|Cancel round and refund stakes?|¿Cancelar la ronda y reembolsar las apuestas?|Runde abbrechen und Einsätze erstatten?
Адмін: скасувати раунд і повернути ставки|Admin: cancel round and refund stakes|Admin: cancelar ronda y reembolsar apuestas|Admin: Runde abbrechen und Einsätze erstatten
Мої прогнози|My predictions|Mis predicciones|Meine Vorhersagen
квитків|tickets|boletos|Lose
вгадано|correct|aciertos|richtig
серія|streak|racha|Serie
Ще немає прогнозів|No predictions yet|Aún no hay predicciones|Noch keine Vorhersagen
повернено|refunded|reembolsado|erstattet
очікує|pending|pendiente|ausstehend
Щось пішло не так|Something went wrong|Algo salió mal|Etwas ist schiefgelaufen
Невідома помилка|Unknown error|Error desconocido|Unbekannter Fehler
Назад|Back|Atrás|Zurück
На головну|Home|Inicio|Startseite
Спробувати ще|Try again|Reintentar|Erneut versuchen
Жадібність|Greed|Codicia|Gier
Помірна жадібність|Moderate greed|Codicia moderada|Mäßige Gier
Нейтрально|Neutral|Neutral|Neutral
Страх|Fear|Miedo|Angst
Сильний страх|Extreme fear|Miedo extremo|Extreme Angst
Зростають 24h|24h gainers|Subidas 24 h|Gewinner 24 Std.
Падають 24h|24h losers|Caídas 24 h|Verlierer 24 Std.
Встановити CryptoTime|Install CryptoTime|Instalar CryptoTime|CryptoTime installieren
Натисни «Поділитись» → «На екран Домівка» — і додаток працюватиме як нативний.|Tap Share → Add to Home Screen to use CryptoTime like an app.|Pulsa Compartir → Añadir a pantalla de inicio para usar CryptoTime como una app.|Tippe auf Teilen → Zum Home-Bildschirm, um CryptoTime wie eine App zu nutzen.
Один тап — і CryptoTime з’явиться на головному екрані як справжній додаток.|One tap adds CryptoTime to your home screen as an app.|Un toque añade CryptoTime a tu pantalla de inicio como una app.|Mit einem Tippen erscheint CryptoTime als App auf deinem Home-Bildschirm.
Встановити|Install|Instalar|Installieren
Стан ринку · сьогодні|Market pulse · today|Estado del mercado · hoy|Marktlage · heute
Аналізуємо ринок…|Analyzing the market…|Analizando el mercado…|Markt wird analysiert…
% у плюсі|% gaining|% al alza|% im Plus
Офлайн — показуємо збережені дані|Offline — showing saved data|Sin conexión: mostrando datos guardados|Offline — gespeicherte Daten werden angezeigt
Свічки|Candles|Velas|Kerzen
Бари|Bars|Barras|Balken
Лінія|Line|Línea|Linie
Area|Area|Área|Fläche
Налаштування графіка|Chart settings|Ajustes del gráfico|Chart-Einstellungen
Тип графіка|Chart type|Tipo de gráfico|Chart-Typ
Об'єм|Volume|Volumen|Volumen
Стовпчики обʼєму|Volume bars|Barras de volumen|Volumenbalken
Ковзні середні|Moving averages|Medias móviles|Gleitende Durchschnitte
Індикатори і малювання — у бічній панелі TradingView.|Indicators and drawing tools are in the TradingView sidebar.|Los indicadores y herramientas de dibujo están en el panel lateral de TradingView.|Indikatoren und Zeichenwerkzeuge findest du in der TradingView-Seitenleiste.
Згорнути|Exit fullscreen|Salir de pantalla completa|Vollbild verlassen
На весь екран|Fullscreen|Pantalla completa|Vollbild
Завантаження графіку…|Loading chart…|Cargando gráfico…|Chart wird geladen…
Що зараз шукають|Trending searches|Búsquedas en tendencia|Aktuell gesucht
AI помилка|AI error|Error de IA|KI-Fehler
Бронза|Bronze|Bronce|Bronze
Початок колекції — лови монетки на екрані|Start your collection — catch coins on screen|Empieza tu colección: recoge monedas en pantalla|Starte deine Sammlung — fange Coins auf dem Bildschirm
Срібло|Silver|Plata|Silber
Холодний метал — ти вже в грі|Cool metal — you're in the game|Metal frío: ya estás en el juego|Kühles Metall — du bist im Spiel
Золото|Gold|Oro|Gold
Золотий статус — тримай темп|Golden status — keep it up|Estatus de oro: mantén el ritmo|Goldstatus — bleib dran
Діамант|Diamond|Diamante|Diamant
Крижаний кристал — еліта мисливців|Icy crystal — elite collector|Cristal de hielo: coleccionista de élite|Eiskristall — Sammlerelite
Легенда|Legend|Leyenda|Legende
Топ-колекціонер CryptoTime 🔥|Top CryptoTime collector 🔥|Coleccionista top de CryptoTime 🔥|CryptoTime-Spitzensammler 🔥
Який зараз стан ринку?|What's the current market outlook?|¿Cuál es la situación actual del mercado?|Wie ist die aktuelle Marktlage?
Огляд капіталізації, тренду, F&G|Market cap, trends and F&G overview|Resumen de capitalización, tendencias y F&G|Überblick über Marktkapitalisierung, Trends und F&G
Що відбувається з Solana?|What's happening with Solana?|¿Qué está pasando con Solana?|Was passiert bei Solana?
Ціна, новини, метрики|Price, news and metrics|Precio, noticias y métricas|Preis, Nachrichten und Kennzahlen
Покажи топ-гейнерів за 24h|Show the top 24h gainers|Muestra las mayores subidas de las últimas 24 h|Zeige die größten Gewinner der letzten 24 Stunden
Лідери ринку зараз|Market leaders right now|Líderes actuales del mercado|Aktuelle Marktführer
Які важливі новини про ETF?|What's the latest important ETF news?|¿Cuáles son las noticias importantes sobre ETF?|Welche wichtigen ETF-Nachrichten gibt es?
Свіже з джерел|Latest from the sources|Lo último de las fuentes|Aktuelles aus den Quellen
Огляд ринку|Market overview|Resumen del mercado|Marktüberblick
Дані монети|Coin data|Datos de la moneda|Coin-Daten
Тренди|Trends|Tendencias|Trends
Лідери руху|Top movers|Mayores movimientos|Größte Kursbewegungen
Пошук новин|News search|Buscar noticias|Nachrichtensuche
Порівняння|Comparison|Comparación|Vergleich
AI-аналітик · CryptoTime|AI analyst · CryptoTime|Analista de IA · CryptoTime|KI-Analyst · CryptoTime
Розумний AI з доступом до живих даних ринку та новин.|Smart AI with access to live market data and news.|IA con acceso a datos del mercado y noticias en tiempo real.|Intelligente KI mit Zugriff auf aktuelle Marktdaten und Nachrichten.
AI-аналітик|AI analyst|Analista de IA|KI-Analyst
Підключено до live-даних|Connected to live data|Conectado a datos en directo|Mit Live-Daten verbunden
Очистити|Clear|Limpiar|Leeren
Новий|New|Nuevo|Neu
Аналітик ринку з живими даними|Market analyst with live data|Analista de mercado con datos en directo|Marktanalyst mit Live-Daten
Запитай про монету, метрики, тренди чи новину. AI підтягне свіжі дані через інструменти і відповість українською.|Ask about a coin, metrics, trends or news. AI uses fresh data and replies in your chosen language.|Pregunta sobre monedas, métricas, tendencias o noticias. La IA usa datos actualizados y responde en tu idioma.|Frage nach Coins, Kennzahlen, Trends oder Nachrichten. Die KI nutzt aktuelle Daten und antwortet in deiner gewählten Sprache.
Інструменти|Tools|Herramientas|Werkzeuge
Без обмежень тем|Any crypto topic|Cualquier tema cripto|Alle Kryptothemen
З чого почати|Where to start|Por dónde empezar|Erste Schritte
Напиши питання…|Ask a question…|Escribe una pregunta…|Stelle eine Frage…
З поверненням!|Welcome back!|¡Bienvenido de nuevo!|Willkommen zurück!
Реєстрація успішна! Вітаємо.|Account created! Welcome.|¡Cuenta creada! Bienvenido.|Konto erstellt! Willkommen.
Акаунт створено! Увійди, будь ласка.|Account created! Please sign in.|¡Cuenta creada! Inicia sesión.|Konto erstellt! Bitte melde dich an.
Вхід / Реєстрація|Sign in / Sign up|Iniciar sesión / Registrarse|Anmelden / Registrieren
Увійди в CryptoTime — слідкуй за крипто-ринком, веди портфоліо та читай новини.|Sign in to CryptoTime to follow crypto markets, manage your portfolio and read news.|Inicia sesión en CryptoTime para seguir el mercado cripto, gestionar tu cartera y leer noticias.|Melde dich bei CryptoTime an, um Kryptomärkte zu verfolgen, dein Portfolio zu verwalten und Nachrichten zu lesen.
Крипто-огляд, портфоліо й новини. Все в одному місці.|Crypto overview, portfolio and news. All in one place.|Resumen cripto, cartera y noticias. Todo en un solo lugar.|Kryptoüberblick, Portfolio und Nachrichten. Alles an einem Ort.
Вхід|Sign in|Iniciar sesión|Anmelden
Реєстрація|Sign up|Registrarse|Registrieren
Імʼя (опційно)|Name (optional)|Nombre (opcional)|Name (optional)
Пароль (мін. 6 символів)|Password (min. 6 characters)|Contraseña (mín. 6 caracteres)|Passwort (mind. 6 Zeichen)
Увійти|Sign in|Iniciar sesión|Anmelden
Створити акаунт|Create account|Crear cuenta|Konto erstellen
Реєструючись, ти погоджуєшся з умовами використання.|By signing up, you agree to the terms of use.|Al registrarte, aceptas las condiciones de uso.|Mit der Registrierung akzeptierst du die Nutzungsbedingungen.
Невірний email або пароль.|Incorrect email or password.|Correo o contraseña incorrectos.|E-Mail oder Passwort falsch.
Акаунт з таким email вже існує. Спробуй увійти.|An account with this email already exists. Try signing in.|Ya existe una cuenta con este correo. Intenta iniciar sesión.|Ein Konto mit dieser E-Mail existiert bereits. Versuche dich anzumelden.
Email ще не підтверджено.|Email not confirmed yet.|Correo aún no confirmado.|E-Mail noch nicht bestätigt.
Пароль має містити щонайменше 6 символів.|Password must contain at least 6 characters.|La contraseña debe tener al menos 6 caracteres.|Das Passwort muss mindestens 6 Zeichen enthalten.
Невірний формат email.|Invalid email format.|Formato de correo no válido.|Ungültiges E-Mail-Format.
Забагато спроб. Зачекай хвилину й спробуй знову.|Too many attempts. Wait a minute and try again.|Demasiados intentos. Espera un minuto e inténtalo de nuevo.|Zu viele Versuche. Warte eine Minute und versuche es erneut.
Цей пароль скомпрометований. Обери надійніший.|This password has been compromised. Choose a stronger one.|Esta contraseña se ha filtrado. Elige una más segura.|Dieses Passwort wurde kompromittiert. Wähle ein sichereres.
Калькулятор крипто|Crypto calculator|Calculadora cripto|Kryptorechner
Конвертер крипто і USD з реальними курсами.|Crypto and USD converter with live exchange rates.|Conversor de cripto y USD con tipos de cambio actuales.|Krypto- und USD-Umrechner mit aktuellen Kursen.
Калькулятор|Calculator|Calculadora|Rechner
Конвертер крипти і USD|Crypto and USD converter|Conversor de cripto y USD|Krypto- und USD-Umrechner
З|From|De|Von
В|To|A|Nach
Скопіювати результат|Copy result|Copiar resultado|Ergebnis kopieren
Історія|History|Historial|Verlauf
Увійди, щоб користуватись Watchlist|Sign in to use your watchlist|Inicia sesión para usar tu lista de seguimiento|Melde dich an, um deine Merkliste zu nutzen
Сесія неактивна — увійди ще раз.|Session expired — sign in again.|La sesión ha caducado: inicia sesión de nuevo.|Sitzung abgelaufen — melde dich erneut an.
Додано в Watchlist|Added to watchlist|Añadido a la lista de seguimiento|Zur Merkliste hinzugefügt
Прибрано зі списку|Removed from watchlist|Eliminado de la lista|Aus der Merkliste entfernt
Не вдалось оновити Watchlist|Could not update watchlist|No se pudo actualizar la lista|Merkliste konnte nicht aktualisiert werden
Не вдалось завантажити монету|Could not load coin|No se pudo cargar la moneda|Coin konnte nicht geladen werden
Дані ринку тимчасово недоступні. Спробуй за хвилину.|Market data temporarily unavailable. Try again in a minute.|Datos de mercado no disponibles temporalmente. Inténtalo en un minuto.|Marktdaten vorübergehend nicht verfügbar. Versuche es in einer Minute erneut.
Прибрати з Watchlist|Remove from watchlist|Quitar de la lista|Aus Merkliste entfernen
Додати в Watchlist|Add to watchlist|Añadir a la lista|Zur Merkliste hinzufügen
В портфель|Portfolio|Cartera|Portfolio
Конвертер|Converter|Conversor|Umrechner
Метрики|Metrics|Métricas|Kennzahlen
Капіталізація|Market cap|Capitalización|Marktkapitalisierung
Об'єм 24h|24h volume|Volumen 24 h|Volumen 24 Std.
% від MCap|% of market cap|% de capitalización|% der Marktkapitalisierung
від ATH|from ATH|desde ATH|vom ATH
від ATL|from ATL|desde ATL|vom ATL
Циркуляція|Circulating supply|Oferta circulante|Umlaufangebot
Випущено від макс. сапплая|Issued of maximum supply|Emitido de la oferta máxima|Ausgegeben vom Maximalangebot
Посилання|Links|Enlaces|Links
Сайт|Website|Sitio web|Website
Новини про|News about|Noticias sobre|Nachrichten über
тому|ago|atrás|zuvor
Про монету|About this coin|Sobre la moneda|Über diesen Coin
CryptoTime · Крипто-огляд|CryptoTime · Crypto overview|CryptoTime · Resumen cripto|CryptoTime · Kryptoüberblick
Реал-тайм ціни, портфоліо та новини крипто українською.|Live crypto prices, portfolio and news.|Precios cripto en directo, cartera y noticias.|Aktuelle Kryptopreise, Portfolio und Nachrichten.
Привіт 👋|Hello 👋|Hola 👋|Hallo 👋
З поверненням|Welcome back|Bienvenido de nuevo|Willkommen zurück
за 24 год|over 24h|en 24 h|in 24 Std.
з усього ринку|of the total market|del mercado total|des Gesamtmarkts
Індекс альтсезону|Altcoin season index|Índice de temporada de altcoins|Altcoin-Saisonindex
BTC проти альткоїнів|BTC vs altcoins|BTC frente a altcoins|BTC gegen Altcoins
AI-аналітик ринку|AI market analyst|Analista de mercado con IA|KI-Marktanalyst
Запитай про монети, метрики й тренди|Ask about coins, metrics and trends|Pregunta sobre monedas, métricas y tendencias|Frage nach Coins, Kennzahlen und Trends
Мій портфель|My portfolio|Mi cartera|Mein Portfolio
Перейди, щоб додати угоду і бачити P&L.|Open to add a trade and track P&L.|Abre para añadir una operación y ver pérdidas y ganancias.|Öffnen, um einen Trade hinzuzufügen und Gewinn/Verlust zu sehen.
Увійди, щоб бачити P&L і equity-кривy.|Sign in to track P&L and your equity curve.|Inicia sesión para ver pérdidas, ganancias y la curva de capital.|Melde dich an, um Gewinn/Verlust und deine Kapitalkurve zu sehen.
Додати|Add|Añadir|Hinzufügen
Топ монети|Top coins|Principales monedas|Top-Coins
Усі →|View all →|Ver todas →|Alle ansehen →
Heatmap топ-100|Top-100 heatmap|Mapa de calor del top 100|Top-100-Heatmap
Карта ринку за капіталізацією і 24h|Market map by capitalization and 24h change|Mapa por capitalización y cambio en 24 h|Marktkarte nach Kapitalisierung und 24-Std.-Änderung
Наш Telegram-канал|Our Telegram channel|Nuestro canal de Telegram|Unser Telegram-Kanal
Новини, сигнали та апдейти CryptoTime|CryptoTime news, signals and updates|Noticias, señales y novedades de CryptoTime|CryptoTime-Nachrichten, Signale und Updates
Підписатись|Subscribe|Suscribirse|Abonnieren
Усі|All|Todas|Alle
Heatmap · Крипто-карта|Heatmap · Crypto map|Mapa de calor · Mapa cripto|Heatmap · Kryptokarte
Карта ринку крипто за капіталізацією і зміною ціни.|Crypto market map by capitalization and price change.|Mapa del mercado cripto por capitalización y cambio de precio.|Kryptomarktkarte nach Kapitalisierung und Preisänderung.
Карта ринку|Market map|Mapa del mercado|Marktkarte
Карта|Map|Mapa|Karte
Бульбашки|Bubbles|Burbujas|Blasen
Розмір — капіталізація · колір — зміна · тап → деталі|Size — market cap · color — change · tap → details|Tamaño: capitalización · color: cambio · toca → detalles|Größe — Kapitalisierung · Farbe — Änderung · tippen → Details
Площа — частка капіталізації · колір — зміна · тап → міні-картка|Area — market cap share · color — change · tap → mini card|Área: cuota de capitalización · color: cambio · toca → ficha|Fläche — Kapitalisierungsanteil · Farbe — Änderung · tippen → Kurzinfo
Топ|Top|Principales|Top
Гейнери|Gainers|Subidas|Gewinner
Лузери|Losers|Caídas|Verlierer
Watchlist|Watchlist|Seguimiento|Merkliste
Ринки крипто|Crypto markets|Mercados cripto|Kryptomärkte
Топ криптовалют у реальному часі — ціна, капіталізація, графік за 24 години.|Top cryptocurrencies live — prices, market cap and 24h charts.|Principales criptomonedas en directo: precios, capitalización y gráficos de 24 h.|Top-Kryptowährungen live — Preise, Marktkapitalisierung und 24-Std.-Charts.
Ринки|Markets|Mercados|Märkte
Пошук BTC, ETH, SOL…|Search BTC, ETH, SOL…|Buscar BTC, ETH, SOL…|BTC, ETH, SOL suchen…
Watchlist для авторизованих|Sign in to use your watchlist|Inicia sesión para usar tu lista|Anmelden, um die Merkliste zu nutzen
Увійди, щоб зберігати улюблені монети.|Sign in to save your favorite coins.|Inicia sesión para guardar tus monedas favoritas.|Melde dich an, um deine Lieblingscoins zu speichern.
Watchlist порожній|Your watchlist is empty|Tu lista está vacía|Deine Merkliste ist leer
Відкрий монету і додай у Watchlist кнопкою із зіркою.|Open a coin and tap the star to add it to your watchlist.|Abre una moneda y pulsa la estrella para añadirla a tu lista.|Öffne einen Coin und tippe auf den Stern, um ihn zur Merkliste hinzuzufügen.
Головне|Top stories|Destacadas|Top-Meldungen
Щойно|Just in|Última hora|Gerade eingetroffen
Геополітика|Geopolitics|Geopolítica|Geopolitik
Регуляції|Regulation|Regulación|Regulierung
Макро|Macro|Macro|Makro
Безпека|Security|Seguridad|Sicherheit
Меми|Memes|Memes|Memes
Не вдалось оновити|Could not refresh|No se pudo actualizar|Aktualisierung fehlgeschlagen
Новини крипто|Crypto news|Noticias cripto|Kryptonachrichten
Свіжі крипто-новини з 20+ провідних джерел, українською.|Fresh crypto news from 20+ leading sources.|Noticias cripto de más de 20 fuentes destacadas.|Aktuelle Kryptonachrichten aus über 20 führenden Quellen.
Новини|News|Noticias|Nachrichten
Оновлюється кожні 2 хвилини|Updates every 2 minutes|Se actualiza cada 2 minutos|Aktualisierung alle 2 Minuten
Оновити|Refresh|Actualizar|Aktualisieren
інших джерел|other sources|otras fuentes|weitere Quellen
Не вдалось завантажити новини|Could not load news|No se pudieron cargar las noticias|Nachrichten konnten nicht geladen werden
Спробуй ще раз.|Please try again.|Inténtalo de nuevo.|Bitte versuche es erneut.
Нічого за цим фільтром|No results for this filter|Sin resultados para este filtro|Keine Ergebnisse für diesen Filter
Новин ще немає|No news yet|Aún no hay noticias|Noch keine Nachrichten
Спробуй інший таг або «Головне».|Try another tag or Top stories.|Prueba otra etiqueta o Destacadas.|Versuche ein anderes Thema oder Top-Meldungen.
Зачекай — підтягуємо свіжі з джерел.|Please wait — fetching the latest stories.|Espera: estamos cargando las últimas noticias.|Bitte warten — aktuelle Meldungen werden geladen.
інших джерел про це|other sources on this story|otras fuentes sobre esta noticia|weitere Quellen zu dieser Meldung
404 — Не знайдено|404 — Not found|404 — No encontrado|404 — Nicht gefunden
Ця сторінка зникла, як alt-season коли всі чекали.|This page disappeared, just like the altcoin season everyone was waiting for.|Esta página desapareció, como la temporada de altcoins que todos esperaban.|Diese Seite ist verschwunden — wie die Altcoin-Saison, auf die alle warteten.
Угоду видалено|Trade deleted|Operación eliminada|Trade gelöscht
Портфель|Portfolio|Cartera|Portfolio
P&L, holdings, equity. Веди крипто-портфоліо у CryptoTime.|P&L, holdings and equity. Manage your crypto portfolio in CryptoTime.|Pérdidas, ganancias, activos y capital. Gestiona tu cartera en CryptoTime.|Gewinn/Verlust, Bestände und Kapital. Verwalte dein Kryptoportfolio in CryptoTime.
Угода|Trade|Operación|Trade
Почни з першої угоди|Start with your first trade|Empieza con tu primera operación|Starte mit deinem ersten Trade
Додай buy-угоду — портфоліо порахує середню ціну, поточну вартість і P&L автоматично.|Add a buy trade — your portfolio calculates average cost, current value and P&L automatically.|Añade una compra: la cartera calcula el coste medio, el valor actual y las pérdidas y ganancias.|Füge einen Kauf hinzu — dein Portfolio berechnet Durchschnittskosten, aktuellen Wert und Gewinn/Verlust automatisch.
Додати угоду|Add trade|Añadir operación|Trade hinzufügen
Загальна вартість|Total value|Valor total|Gesamtwert
Вкладено|Invested|Invertido|Investiert
Активів|Assets|Activos|Vermögenswerte
Активи|Holdings|Activos|Bestände
Останні угоди|Recent trades|Últimas operaciones|Letzte Trades
Невірна кількість|Invalid amount|Cantidad no válida|Ungültige Menge
Невірна ціна|Invalid price|Precio no válido|Ungültiger Preis
Доступ заборонено (RLS). Перезайди, будь ласка.|Access denied. Please sign in again.|Acceso denegado. Inicia sesión de nuevo.|Zugriff verweigert. Bitte melde dich erneut an.
Не заповнене поле — перевір кількість/ціну.|Missing field — check the amount and price.|Falta un campo: comprueba la cantidad y el precio.|Fehlendes Feld — prüfe Menge und Preis.
Угоду додано|Trade added|Operación añadida|Trade hinzugefügt
Нова угода|New trade|Nueva operación|Neuer Trade
Купив|Bought|Compré|Gekauft
Продав|Sold|Vendí|Verkauft
Монета|Coin|Moneda|Coin
Кількість|Amount|Cantidad|Menge
Ціна USD|Price USD|Precio USD|Preis USD
Комісія USD|Fee USD|Comisión USD|Gebühr USD
Дата|Date|Fecha|Datum
Зберегти угоду|Save trade|Guardar operación|Trade speichern
Лист відправлено — перевір пошту|Email sent — check your inbox|Correo enviado: revisa tu bandeja|E-Mail gesendet — prüfe dein Postfach
Пароль оновлено|Password updated|Contraseña actualizada|Passwort aktualisiert
Відновлення пароля|Password recovery|Recuperar contraseña|Passwort wiederherstellen
Відновити пароль|Reset password|Restablecer contraseña|Passwort zurücksetzen
Новий пароль|New password|Nueva contraseña|Neues Passwort
Введи email — надішлемо посилання для відновлення.|Enter your email to receive a password reset link.|Introduce tu correo para recibir un enlace de recuperación.|Gib deine E-Mail ein, um einen Link zum Zurücksetzen zu erhalten.
Введи новий пароль для свого акаунту.|Enter a new password for your account.|Introduce una nueva contraseña para tu cuenta.|Gib ein neues Passwort für dein Konto ein.
Надіслати|Send|Enviar|Senden
Зберегти|Save|Guardar|Speichern
Видалити дані назавжди? Це не можна скасувати.|Delete data permanently? This cannot be undone.|¿Eliminar los datos para siempre? No se puede deshacer.|Daten endgültig löschen? Dies kann nicht rückgängig gemacht werden.
Дані видалено.|Data deleted.|Datos eliminados.|Daten gelöscht.
Обери зображення|Choose an image|Elige una imagen|Bild auswählen
Зображення має бути до 4 МБ|Image must be under 4 MB|La imagen debe ser menor de 4 MB|Das Bild muss kleiner als 4 MB sein
Аватарку оновлено|Avatar updated|Avatar actualizado|Profilbild aktualisiert
Не вдалось завантажити|Upload failed|No se pudo subir|Hochladen fehlgeschlagen
Увійди, щоб керувати акаунтом і даними.|Sign in to manage your account and data.|Inicia sesión para gestionar tu cuenta y tus datos.|Melde dich an, um dein Konto und deine Daten zu verwalten.
Імʼя|Name|Nombre|Name
Налаштування|Settings|Ajustes|Einstellungen
Акцент|Accent|Color de acento|Akzentfarbe
Колір акцентних кнопок і підсвітки.|Color of accent buttons and highlights.|Color de los botones y elementos destacados.|Farbe der hervorgehobenen Schaltflächen und Akzente.
Мова|Language|Idioma|Sprache
Вийти|Sign out|Cerrar sesión|Abmelden
Видалити дані|Delete data|Eliminar datos|Daten löschen
Збережено|Saved|Guardado|Gespeichert
Золотий|Gold|Dorado|Gold
Бірюзовий|Cyan|Turquesa|Türkis
Мʼятний|Mint|Menta|Mint
Океан|Ocean|Océano|Ozean
Огляд|Overview|Resumen|Übersicht
Усе|All|Todo|Alle
Зростають|Gainers|Subidas|Gewinner
Падають|Losers|Caídas|Verlierer
У тренді|Trending|En tendencia|Im Trend
Шукати монету…|Search a coin…|Buscar una moneda…|Coin suchen…
Скасувати|Cancel|Cancelar|Abbrechen
Страх/Жадібність|Fear & Greed|Miedo y codicia|Angst und Gier
Капіталізація|Market cap|Capitalización|Marktkapitalisierung
Об'єм 24h|24h volume|Volumen 24 h|Volumen 24 Std.
Dominance|Dominance|Dominancia|Dominanz
Cap|Market cap|Capitalización|Kapitalisierung
ETH Dominance|ETH dominance|Dominancia de ETH|ETH-Dominanz
P&L · holdings|P&L · holdings|Pérdidas y ganancias · activos|Gewinn/Verlust · Bestände
buy|buy|compra|Kauf
sell|sell|venta|Verkauf
avg|avg|promedio|Ø
Stables|Stablecoins|Stablecoins|Stablecoins
Сильно бичачий|Strongly bullish|Muy alcista|Stark bullisch
Бичачий|Bullish|Alcista|Bullisch
Нейтральний|Neutral|Neutral|Neutral
Обережний|Cautious|Cauteloso|Vorsichtig
Ведмежий|Bearish|Bajista|Bärisch
Сильний оптимізм|Strong optimism|Optimismo fuerte|Starker Optimismus
Переважає оптимізм|Optimism prevails|Predomina el optimismo|Optimismus überwiegt
Ринок у балансі|Balanced market|Mercado equilibrado|Ausgeglichener Markt
Обережні настрої|Cautious sentiment|Sentimiento cauteloso|Vorsichtige Stimmung
Ведмеді тиснуть|Bears apply pressure|Presión bajista|Bären machen Druck
Альтсезон|Altcoin season|Temporada de altcoins|Altcoin-Saison
Альти сильні|Altcoins are strong|Altcoins fuertes|Altcoins sind stark
Баланс|Balance|Equilibrio|Gleichgewicht
Сезон біткоїна|Bitcoin season|Temporada de Bitcoin|Bitcoin-Saison
Ласкаво просимо до CryptoTime|Welcome to CryptoTime|Bienvenido a CryptoTime|Willkommen bei CryptoTime
Обери свою мову|Choose your language|Elige tu idioma|Wähle deine Sprache
Зрозумій ринок. Знайди свій ритм.|Understand the market. Find your rhythm.|Entiende el mercado. Encuentra tu ritmo.|Verstehe den Markt. Finde deinen Rhythmus.
Продовжити|Continue|Continuar|Weiter
Далі|Next|Siguiente|Weiter
Пропустити|Skip|Omitir|Überspringen
Почати|Get started|Empezar|Loslegen
Ринок під рукою|The market at your fingertips|El mercado a tu alcance|Der Markt in deiner Hand
Ціни, метрики та графіки в одному місці. Побач головне без зайвого пошуку.|Prices, metrics and charts in one place. See what matters without the extra searching.|Precios, métricas y gráficos en un solo lugar. Ve lo importante sin buscar de más.|Preise, Kennzahlen und Charts an einem Ort. Sieh das Wesentliche ohne langes Suchen.
Твої інструменти|Your toolkit|Tus herramientas|Deine Werkzeuge
Стеж за портфелем, читай новини та запитуй AI. Для збереження портфеля потрібен акаунт.|Track your portfolio, read news and ask AI. An account is needed to save your portfolio.|Sigue tu cartera, lee noticias y pregunta a la IA. Necesitas una cuenta para guardar tu cartera.|Verfolge dein Portfolio, lies Nachrichten und frage die KI. Zum Speichern deines Portfolios brauchst du ein Konto.
Більше, ніж ціни|More than prices|Más que precios|Mehr als Preise
Збирай монетки, відкривай щоденну скриню та піднімайся в рейтингу. Для участі увійди в акаунт.|Collect coins, open your daily chest and climb the leaderboard. Sign in to participate.|Recoge monedas, abre tu cofre diario y sube en la clasificación. Inicia sesión para participar.|Sammle Coins, öffne deine tägliche Truhe und steige in der Rangliste auf. Melde dich zur Teilnahme an.
Переглянути знайомство|Replay introduction|Ver introducción|Einführung ansehen
Безкоштовний огляд · без обов'язкової реєстрації|Free overview · no sign-up required|Resumen gratuito · sin registro obligatorio|Kostenloser Überblick · ohne Registrierung
Змінити мову|Change language|Cambiar idioma|Sprache ändern
Не вдалося зберегти налаштування акаунта. Повтори пізніше.|Could not save account preferences. Try again later.|No se pudieron guardar las preferencias. Inténtalo más tarde.|Kontoeinstellungen konnten nicht gespeichert werden. Versuche es später erneut.
`;

export const messages: Record<string, { en: string; es: string; de: string }> = {};
for (const row of rows.trim().split('\n')) {
  const [key, en, es, de] = row.split('|');
  messages[key] = { en, es, de };
}
