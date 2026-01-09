import React, { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import '../App.css';


const KANJI_DATA: any = {
           1: [
                { kanji: '一', on: 'ICHI', kun: 'hito(tsu)', hira: 'ひとつ', mean: 'Uno', ex: '一人', exRomaji: 'hitori', exMean: 'Una persona' },
                { kanji: '二', on: 'NI', kun: 'futa(tsu)', hira: 'ふたつ', mean: 'Dos', ex: '二月', exRomaji: 'nigatsu', exMean: 'Febrero' },
                { kanji: '三', on: 'SAN', kun: 'mit(tsu)', hira: 'みっつ', mean: 'Tres', ex: '三日', exRomaji: 'mikka', exMean: 'Día tres' },
                { kanji: '四', on: 'SHI', kun: 'yon/yo', hira: 'よん', mean: 'Cuatro', ex: '四角', exRomaji: 'shikaku', exMean: 'Cuadrado' },
                { kanji: '五', on: 'GO', kun: 'it(tsu)', hira: 'いつつ', mean: 'Cinco', ex: '五円', exRomaji: 'goen', exMean: '5 yenes' },
                { kanji: '六', on: 'ROKU', kun: 'mut(tsu)', hira: 'むっつ', mean: 'Seis', ex: '六月', exRomaji: 'rokugatsu', exMean: 'Junio' },
                { kanji: '七', on: 'SHICHI', kun: 'nana', hira: 'なな', mean: 'Siete', ex: '七夕', exRomaji: 'tanabata', exMean: 'Festival Tanabata' },
                { kanji: '八', on: 'HACHI', kun: 'yat(tsu)', hira: 'やっつ', mean: 'Ocho', ex: '八百屋', exRomaji: 'yaoya', exMean: 'Frutería' },
                { kanji: '九', on: 'KYUU', kun: 'kokono', hira: 'ここのつ', mean: 'Nueve', ex: '九時', exRomaji: 'kuji', exMean: '9 en punto' },
                { kanji: '十', on: 'JUU', kun: 'too', hira: 'とお', mean: 'Diez', ex: '十分', exRomaji: 'juubun', exMean: 'Suficiente' },
                { kanji: '百', on: 'HYAKU', kun: 'momo', hira: 'ひゃく', mean: 'Cien', ex: '三百', exRomaji: 'sanbyaku', exMean: 'Trescientos' },
                { kanji: '千', on: 'SEN', kun: 'chi', hira: 'せん', mean: 'Mil', ex: '三千', exRomaji: 'sanzen', exMean: 'Tres mil' },
                { kanji: '万', on: 'MAN', kun: 'yorozu', hira: 'まん', mean: 'Diez mil', ex: '一万円', exRomaji: 'ichimanen', exMean: 'Diez mil yenes' },
                { kanji: '円', on: 'EN', kun: 'maru', hira: 'えん', mean: 'Yen/Círculo', ex: '円高', exRomaji: 'endaka', exMean: 'Yen fuerte' },
                { kanji: '日', on: 'NICHI', kun: 'hi', hira: 'ひ', mean: 'Día/Sol', ex: '日本', exRomaji: 'nihon', exMean: 'Japón' },
                { kanji: '月', on: 'GETSU', kun: 'tsuki', hira: 'つき', mean: 'Mes/Luna', ex: '一月', exRomaji: 'ichigatsu', exMean: 'Enero' },
                { kanji: '火', on: 'KA', kun: 'hi', hira: 'ひ', mean: 'Fuego', ex: '火曜日', exRomaji: 'kayoubi', exMean: 'Martes' },
                { kanji: '水', on: 'SUI', kun: 'mizu', hira: 'みず', mean: 'Agua', ex: '水泳', exRomaji: 'suiei', exMean: 'Natación' },
                { kanji: '木', on: 'MOKU', kun: 'ki', hira: 'き', mean: 'Árbol', ex: '木曜日', exRomaji: 'mokuyoubi', exMean: 'Jueves' },
                { kanji: '金', on: 'KIN', kun: 'kane', hira: 'かね', mean: 'Oro/Dinero', ex: 'お金', exRomaji: 'okane', exMean: 'Dinero' },
                { kanji: '土', on: 'DO', kun: 'tsuchi', hira: 'つち', mean: 'Tierra', ex: '土曜日', exRomaji: 'doyoubi', exMean: 'Sábado' },
                { kanji: '曜', on: 'YOU', kun: 'sin kun', hira: 'よう', mean: 'Día semana', ex: '何曜日', exRomaji: 'nanyoubi', exMean: '¿Qué día?' },
                { kanji: '本', on: 'HON', kun: 'moto', hira: 'ほん', mean: 'Libro/Origen', ex: '日本語', exRomaji: 'nihongo', exMean: 'Idioma japonés' },
                { kanji: '人', on: 'JIN', kun: 'hito', hira: 'ひと', mean: 'Persona', ex: '日本人', exRomaji: 'nihonjin', exMean: 'Japonés' },
                { kanji: '今', on: 'KON', kun: 'ima', hira: 'いま', mean: 'Ahora', ex: '今日', exRomaji: 'kyou', exMean: 'Hoy' },
                { kanji: '寺', on: 'JI', kun: 'tera', hira: 'てら', mean: 'Templo', ex: '山寺', exRomaji: 'yamadera', exMean: 'Templo montaña' },
                { kanji: '時', on: 'JI', kun: 'toki', hira: 'とき', mean: 'Tiempo/Hora', ex: '一時', exRomaji: 'ichiji', exMean: 'La una' },
                { kanji: '分', on: 'BUN', kun: 'wa(karu)', hira: 'ふん', mean: 'Minuto', ex: '五分', exRomaji: 'gofun', exMean: 'Cinco minutos' },
                { kanji: '半', on: 'HAN', kun: 'naka(ba)', hira: 'はん', mean: 'Mitad', ex: '三時半', exRomaji: 'sanjihan', exMean: '3 y media' },
                { kanji: '刀', on: 'TOU', kun: 'katana', hira: 'かたな', mean: 'Espada', ex: '日本刀', exRomaji: 'nihontou', exMean: 'Espada japonesa' }
            ],
            2: [
                { kanji: '上', on: 'JOU', kun: 'ue', hira: 'うえ', mean: 'Arriba', ex: '上手', exRomaji: 'jouzu', exMean: 'Habilidoso' },
                { kanji: '下', on: 'KA', kun: 'shita', hira: 'した', mean: 'Abajo', ex: '地下鉄', exRomaji: 'chikatetsu', exMean: 'Metro' },
                { kanji: '中', on: 'CHUU', kun: 'naka', hira: 'なか', mean: 'Dentro', ex: '中国', exRomaji: 'chuugoku', exMean: 'China' },
                { kanji: '外', on: 'GAI', kun: 'soto', hira: 'そと', mean: 'Fuera', ex: '外国', exRomaji: 'gaikoku', exMean: 'País extranjero' },
                { kanji: '右', on: 'UU', kun: 'migi', hira: 'みぎ', mean: 'Derecha', ex: '右手', exRomaji: 'migite', exMean: 'Mano derecha' },
                { kanji: '左', on: 'SA', kun: 'hidari', hira: 'ひだり', mean: 'Izquierda', ex: '左手', exRomaji: 'hidarite', exMean: 'Mano izquierda' },
                { kanji: '前', on: 'ZEN', kun: 'mae', hira: 'まえ', mean: 'Antes', ex: '名前', exRomaji: 'namae', exMean: 'Nombre' },
                { kanji: '後', on: 'GOU', kun: 'ushiro', hira: 'うしろ', mean: 'Detrás', ex: '最後', exRomaji: 'saigo', exMean: 'Último' },
                { kanji: '午', on: 'GO', kun: 'sin kun', hira: 'ご', mean: 'Mediodía', ex: '午前', exRomaji: 'gozen', exMean: 'Mañana (AM)' },
                { kanji: '門', on: 'MON', kun: 'kado', hira: 'もん', mean: 'Puerta', ex: '専門', exRomaji: 'senmon', exMean: 'Especialidad' },
                { kanji: '間', on: 'KAN', kun: 'aida', hira: 'あいだ', mean: 'Intervalo', ex: '時間', exRomaji: 'jikan', exMean: 'Tiempo' },
                { kanji: '東', on: 'TOU', kun: 'higashi', hira: 'ひがし', mean: 'Este', ex: '東京', exRomaji: 'toukyou', exMean: 'Tokio' },
                { kanji: '西', on: 'SEI', kun: 'nishi', hira: 'にし', mean: 'Oeste', ex: '関西', exRomaji: 'kansai', exMean: 'Kansai' },
                { kanji: '南', on: 'NAN', kun: 'minami', hira: 'みなみ', mean: 'Sur', ex: '南口', exRomaji: 'minamiguchi', exMean: 'Salida sur' },
                { kanji: '北', on: 'HOKU', kun: 'kita', hira: 'きた', mean: 'Norte', ex: '北海道', exRomaji: 'hokkaidou', exMean: 'Hokkaido' },
                { kanji: '田', on: 'DEN', kun: 'ta', hira: 'た', mean: 'Arrozal', ex: '成田', exRomaji: 'narita', exMean: 'Narita' },
                { kanji: '力', on: 'RYOKU', kun: 'chikara', hira: 'ちから', mean: 'Fuerza', ex: '火力', exRomaji: 'karyoku', exMean: 'Potencia' },
                { kanji: '男', on: 'DAN', kun: 'otoko', hira: 'おとこ', mean: 'Hombre', ex: '男の子', exRomaji: 'otokonoko', exMean: 'Niño' },
                { kanji: '女', on: 'JO', kun: 'onna', hira: 'おんな', mean: 'Mujer', ex: '女の子', exRomaji: 'onnanoko', exMean: 'Niña' },
                { kanji: '子', on: 'SHI', kun: 'ko', hira: 'こ', mean: 'Niño', ex: '子供', exRomaji: 'kodomo', exMean: 'Niños' },
                { kanji: '学', on: 'GAKU', kun: 'mana(bu)', hira: 'まなぶ', mean: 'Estudiar', ex: '学校', exRomaji: 'gakkou', exMean: 'Escuela' },
                { kanji: '生', on: 'SEI', kun: 'i(kiru)', hira: 'いきる', mean: 'Vida', ex: '先生', exRomaji: 'sensei', exMean: 'Profesor' },
                { kanji: '先', on: 'SEN', kun: 'saki', hira: 'さき', mean: 'Anterior', ex: '先月', exRomaji: 'sengetsu', exMean: 'Mes pasado' },
                { kanji: '何', on: 'KA', kun: 'nani', hira: 'なに', mean: 'Qué', ex: '何時', exRomaji: 'nanji', exMean: '¿Qué hora?' },
                { kanji: '父', on: 'FU', kun: 'chichi', hira: 'ちち', mean: 'Padre', ex: 'お父さん', exRomaji: 'otousan', exMean: 'Papá' },
                { kanji: '母', on: 'BO', kun: 'haha', hira: 'はは', mean: 'Madre', ex: 'お母さん', exRomaji: 'okaasan', exMean: 'Mamá' },
                { kanji: '年', on: 'NEN', kun: 'toshi', hira: 'とし', mean: 'Año', ex: '来年', exRomaji: 'rainen', exMean: 'Próximo año' },
                { kanji: '去', on: 'KYO', kun: 'sa(ru)', hira: 'さる', mean: 'Irse', ex: '去年', exRomaji: 'kyonen', exMean: 'Año pasado' },
                { kanji: '毎', on: 'MAI', kun: 'sin kun', hira: 'まい', mean: 'Cada', ex: '毎日', exRomaji: 'mainichi', exMean: 'Cada día' },
                { kanji: '王', on: 'OU', kun: 'sin kun', hira: 'おう', mean: 'Rey', ex: '王子', exRomaji: 'ouji', exMean: 'Príncipe' }
            ],
            3: [
                { kanji: '山', on: 'SAN', kun: 'yama', hira: 'やま', mean: 'Montaña', ex: '富士山', exRomaji: 'fujisan', exMean: 'Monte Fuji' },
                { kanji: '川', on: 'SEN', kun: 'kawa', hira: 'かわ', mean: 'Río', ex: '小川', exRomaji: 'ogawa', exMean: 'Riachuelo' },
                { kanji: '林', on: 'RIN', kun: 'hayashi', hira: 'はやし', mean: 'Arboleda', ex: '山林', exRomaji: 'sanrin', exMean: 'Bosque de montaña' },
                { kanji: '森', on: 'SHIN', kun: 'mori', hira: 'もり', mean: 'Bosque', ex: '森林', exRomaji: 'shinrin', exMean: 'Selva/Bosque' },
                { kanji: '空', on: 'KUU', kun: 'sora', hira: 'そら', mean: 'Cielo/Vacío', ex: '空気', exRomaji: 'kuuki', exMean: 'Aire' },
                { kanji: '海', on: 'KAI', kun: 'umi', hira: 'うみ', mean: 'Mar', ex: '海外', exRomaji: 'kaigai', exMean: 'Ultramar' },
                { kanji: '化', on: 'KA', kun: 'ba(keru)', hira: 'ばける', mean: 'Cambiar', ex: '文化', exRomaji: 'bunka', exMean: 'Cultura' },
                { kanji: '花', on: 'KA', kun: 'hana', hira: 'はな', mean: 'Flor', ex: '花見', exRomaji: 'hanami', exMean: 'Ver flores' },
                { kanji: '天', on: 'TEN', kun: 'ama', hira: 'てん', mean: 'Cielo/Clima', ex: '天気', exRomaji: 'tenki', exMean: 'Clima' },
                { kanji: '赤', on: 'SEKI', kun: 'aka', hira: 'あか', mean: 'Rojo', ex: '赤ちゃん', exRomaji: 'akachan', exMean: 'Bebé' },
                { kanji: '青', on: 'SEI', kun: 'ao', hira: 'あお', mean: 'Azul', ex: '青空', exRomaji: 'aozora', exMean: 'Cielo azul' },
                { kanji: '白', on: 'HAKU', kun: 'shiro', hira: 'しろ', mean: 'Blanco', ex: '白鳥', exRomaji: 'hakuchou', exMean: 'Cisne' },
                { kanji: '黒', on: 'KOKU', kun: 'kuro', hira: 'くろ', mean: 'Negro', ex: '黒板', exRomaji: 'kokuban', exMean: 'Pizarra' },
                { kanji: '安', on: 'AN', kun: 'yasu(i)', hira: 'やすい', mean: 'Barato/Paz', ex: '安心', exRomaji: 'anshin', exMean: 'Tranquilidad' },
                { kanji: '高', on: 'KOU', kun: 'taka(i)', hira: 'たかい', mean: 'Alto/Caro', ex: '高校', exRomaji: 'koukou', exMean: 'Preparatoria' },
                { kanji: '小', on: 'SHOU', kun: 'chii(sai)', hira: 'ちいさい', mean: 'Pequeño', ex: '小学校', exRomaji: 'shougakkou', exMean: 'Primaria' },
                { kanji: '少', on: 'SHOU', kun: 'suku(nai)', hira: 'すくない', mean: 'Poco', ex: '少し', exRomaji: 'sukoshi', exMean: 'Un poco' },
                { kanji: '多', on: 'TA', kun: 'oo(i)', hira: 'おおい', mean: 'Mucho', ex: '多分', exRomaji: 'tabun', exMean: 'Tal vez' },
                { kanji: '大', on: 'DAI', kun: 'oo(kii)', hira: 'おおきい', mean: 'Grande', ex: '大学', exRomaji: 'daigaku', exMean: 'Universidad' },
                { kanji: '長', on: 'CHOU', kun: 'naga(i)', hira: 'ながい', mean: 'Largo/Líder', ex: '社長', exRomaji: 'shachou', exMean: 'Presidente' },
                { kanji: '万', on: 'MAN', kun: 'yorozu', hira: 'まん', mean: '10,000', ex: '一万', exRomaji: 'ichiman', exMean: 'Diez mil' },
                { kanji: '国', on: 'KOKU', kun: 'kuni', hira: 'くに', mean: 'País', ex: '中国', exRomaji: 'chuugoku', exMean: 'China' },
                { kanji: '正', on: 'SEI', kun: 'tada(shii)', hira: 'ただしい', mean: 'Correcto', ex: '正月', exRomaji: 'shougatsu', exMean: 'Año nuevo' },
                { kanji: '入', on: 'NYUU', kun: 'hai(ru)', hira: 'はいる', mean: 'Entrar', ex: '入口', exRomaji: 'iriguchi', exMean: 'Entrada' },
                { kanji: '出', on: 'SHUTSU', kun: 'de(ru)', hira: 'でる', mean: 'Salir', ex: '出口', exRomaji: 'deguchi', exMean: 'Salida' },
                { kanji: '立', on: 'RITSU', kun: 'ta(tsu)', hira: 'たつ', mean: 'Estar de pie', ex: '国立', exRomaji: 'kokuritsu', exMean: 'Nacional' },
                { kanji: '休', on: 'KYUU', kun: 'yasu(mu)', hira: 'やすむ', mean: 'Descanso', ex: '休日', exRomaji: 'kyuujitsu', exMean: 'Día libre' },
                { kanji: '先', on: 'SEN', kun: 'saki', hira: 'さき', mean: 'Antes', ex: '先生', exRomaji: 'sensei', exMean: 'Maestro' },
                { kanji: '早', on: 'SOU', kun: 'haya(i)', hira: 'はやい', mean: 'Temprano', ex: '早速', exRomaji: 'sassoku', exMean: 'Inmediatamente' },
                { kanji: '見', on: 'KEN', kun: 'mi(ru)', hira: 'みる', mean: 'Ver', ex: '見物', exRomaji: 'kenbutsu', exMean: 'Turismo' }
            ],
            4: [
                { kanji: '行', on: 'KOU', kun: 'i(ku)', hira: 'いく', mean: 'Ir', ex: '銀行', exRomaji: 'ginkou', exMean: 'Banco' },
                { kanji: '来', on: 'RAI', kun: 'ku(ru)', hira: 'くる', mean: 'Venir', ex: '来月', exRomaji: 'raigetsu', exMean: 'Próximo mes' },
                { kanji: '帰', on: 'KI', kun: 'kae(ru)', hira: 'かえる', mean: 'Volver', ex: '帰国', exRomaji: 'kikoku', exMean: 'Volver al país' },
                { kanji: '食', on: 'SHOKU', kun: 'ta(beru)', hira: 'たべる', mean: 'Comer', ex: '食事', exRomaji: 'shokuji', exMean: 'Comida' },
                { kanji: '飲', on: 'IN', kun: 'no(mu)', hira: 'のむ', mean: 'Beber', ex: '飲料', exRomaji: 'inryou', exMean: 'Bebida' },
                { kanji: '買', on: 'BAI', kun: 'ka(u)', hira: 'かう', mean: 'Comprar', ex: '買い物', exRomaji: 'kaimono', exMean: 'Compras' },
                { kanji: '売', on: 'BAI', kun: 'u(ru)', hira: 'うる', mean: 'Vender', ex: '売店', exRomaji: 'baiten', exMean: 'Tienda' },
                { kanji: '読', on: 'DOKU', kun: 'yo(mu)', hira: 'よむ', mean: 'Leer', ex: '読書', exRomaji: 'dokusho', exMean: 'Lectura' },
                { kanji: '書', on: 'SHO', kun: 'ka(ku)', hira: 'かく', mean: 'Escribir', ex: '辞書', exRomaji: 'jisho', exMean: 'Diccionario' },
                { kanji: '言', on: 'GEN', kun: 'i(u)', hira: 'いう', mean: 'Decir', ex: '言葉', exRomaji: 'kotoba', exMean: 'Palabra' },
                { kanji: '話', on: 'WA', kun: 'hana(su)', hira: 'はなす', mean: 'Hablar', ex: '電話', exRomaji: 'denwa', exMean: 'Teléfono' },
                { kanji: '語', on: 'GO', kun: 'kata(ru)', hira: 'ご', mean: 'Idioma', ex: '日本語', exRomaji: 'nihongo', exMean: 'Japonés' },
                { kanji: '名', on: 'MEI', kun: 'na', hira: 'な', mean: 'Nombre', ex: '有名', exRomaji: 'yuumei', exMean: 'Famoso' },
                { kanji: '前', on: 'ZEN', kun: 'mae', hira: 'まえ', mean: 'Antes', ex: '名前', exRomaji: 'namae', exMean: 'Nombre' },
                { kanji: '後', on: 'GO', kun: 'ato', hira: 'ato', mean: 'Después', ex: '午後', exRomaji: 'gogo', exMean: 'Tarde (PM)' },
                { kanji: '朝', on: 'CHOU', kun: 'asa', hira: 'あさ', mean: 'Mañana', ex: '朝食', exRomaji: 'choushoku', exMean: 'Desayuno' },
                { kanji: '昼', on: 'CHUU', kun: 'hiru', hira: 'ひる', mean: 'Mediodía', ex: '昼休み', exRomaji: 'hiruyasumi', exMean: 'Descanso almuerzo' },
                { kanji: '夜', on: 'YA', kun: 'yoru', hira: 'よる', mean: 'Noche', ex: '今夜', exRomaji: 'konya', exMean: 'Esta noche' },
                { kanji: '晩', on: 'BAN', kun: 'sin kun', hira: 'ばん', mean: 'Tarde/Noche', ex: '今晩', exRomaji: 'konban', exMean: 'Esta tarde' },
                { kanji: '夕', on: 'SEKI', kun: 'yuu', hira: 'ゆう', mean: 'Atardecer', ex: '夕方', exRomaji: 'yuugata', exMean: 'Tarde' },
                { kanji: '方', on: 'HOU', kun: 'kata', hira: 'かた', mean: 'Dirección/Persona', ex: '方法', exRomaji: 'houhou', exMean: 'Método' },
                { kanji: '友', on: 'YUU', kun: 'tomo', hira: 'とも', mean: 'Amigo', ex: '友人', exRomaji: 'yuujin', exMean: 'Amigo (formal)' },
                { kanji: '何', on: 'KA', kun: 'nani', hira: 'なに', mean: 'Qué', ex: '何時', exRomaji: 'nanji', exMean: '¿Qué hora?' },
                { kanji: '左', on: 'SA', kun: 'hidari', hira: 'ひだり', mean: 'Izquierda', ex: '左折', exRomaji: 'sasetsu', exMean: 'Giro izquierda' },
                { kanji: '右', on: 'UU', kun: 'migi', hira: 'migi', mean: 'Derecha', ex: '右折', exRomaji: 'usetsu', exMean: 'Giro derecha' },
                { kanji: '外', on: 'GAI', kun: 'soto', hira: 'そと', mean: 'Fuera', ex: '外国', exRomaji: 'gaikoku', exMean: 'Extranjero' },
                { kanji: '内', on: 'NAI', kun: 'uchi', hira: 'うち', mean: 'Dentro', ex: '案内', exRomaji: 'annai', exMean: 'Guía' },
                { kanji: '東', on: 'TOU', kun: 'higashi', hira: 'ひがし', mean: 'Este', ex: '東口', exRomaji: 'higashiguchi', exMean: 'Salida este' },
                { kanji: '西', on: 'SEI', kun: 'nishi', hira: 'にし', mean: 'Oeste', ex: '西口', exRomaji: 'nishiguchi', exMean: 'Salida oeste' },
                { kanji: '南', on: 'NAN', kun: 'minami', hira: 'みなみ', mean: 'Sur', ex: '南口', exRomaji: 'minamiguchi', exMean: 'Salida sur' }
            ],
            5: [
                { kanji: '北', on: 'HOKU', kun: 'kita', hira: 'きた', mean: 'Norte', ex: '北口', exRomaji: 'kitaguchi', exMean: 'Salida norte' },
                { kanji: '店', on: 'TEN', kun: 'mise', hira: 'みせ', mean: 'Tienda', ex: '喫茶店', exRomaji: 'kissaten', exMean: 'Cafetería' },
                { kanji: '茶', on: 'CHA', kun: 'sin kun', hira: 'ちゃ', mean: 'Té', ex: 'お茶', exRomaji: 'ocha', exMean: 'Té verde' },
                { kanji: '肉', on: 'NIKU', kun: 'sin kun', hira: 'にく', mean: 'Carne', ex: '牛肉', exRomaji: 'gyuuniku', exMean: 'Carne de res' },
                { kanji: '牛', on: 'GYUU', kun: 'ushi', hira: 'うし', mean: 'Vaca', ex: '牛乳', exRomaji: 'gyuunyuu', exMean: 'Leche' },
                { kanji: '魚', on: 'GYO', kun: 'sakana', hira: 'さかな', mean: 'Pescado', ex: '金魚', exRomaji: 'kingyo', exMean: 'Pez dorado' },
                { kanji: '鳥', on: 'CHOU', kun: 'tori', hira: 'とり', mean: 'Pájaro', ex: '白鳥', exRomaji: 'hakuchou', exMean: 'Cisne' },
                { kanji: '馬', on: 'BA', kun: 'uma', hira: 'うま', mean: 'Caballo', ex: '馬車', exRomaji: 'basha', exMean: 'Carruaje' },
                { kanji: '車', on: 'SHA', kun: 'kuruma', hira: 'くるま', mean: 'Auto', ex: '電車', exRomaji: 'densha', exMean: 'Tren' },
                { kanji: '門', on: 'MON', kun: 'kado', hira: 'もん', mean: 'Puerta', ex: '校門', exRomaji: 'koumon', exMean: 'Puerta escolar' },
                { kanji: '間', on: 'KAN', kun: 'aida', hira: 'あいだ', mean: 'Intervalo', ex: '時間', exRomaji: 'jikan', exMean: 'Tiempo' },
                { kanji: '雨', on: 'U', kun: 'ame', hira: 'あめ', mean: 'Lluvia', ex: '大雨', exRomaji: 'ooame', exMean: 'Lluvia fuerte' },
                { kanji: '雪', on: 'SETSU', kun: 'yuki', hira: 'ゆき', mean: 'Nieve', ex: '新雪', exRomaji: 'shinsetsu', exMean: 'Nieve nueva' },
                { kanji: '風', on: 'FUU', kun: 'kaze', hira: 'かぜ', mean: 'Viento', ex: '台風', exRomaji: 'taifuun', exMean: 'Tifón' },
                { kanji: '空', on: 'KUU', kun: 'sora', hira: 'そら', mean: 'Cielo', ex: '空港', exRomaji: 'kuukou', exMean: 'Aeropuerto' },
                { kanji: '足', on: 'SOKU', kun: 'ashi', hira: 'あし', mean: 'Pie/Pata', ex: '一足', exRomaji: 'issoku', exMean: 'Un par de zapatos' },
                { kanji: '手', on: 'SHU', kun: 'te', hira: 'て', mean: 'Mano', ex: '上手', exRomaji: 'jouzu', exMean: 'Habilidoso' },
                { kanji: '目', on: 'MOKU', kun: 'me', hira: 'め', mean: 'Ojo', ex: '目的', exRomaji: 'mokuteki', exMean: 'Objetivo' },
                { kanji: '耳', on: 'JI', kun: 'mimi', hira: 'みみ', mean: 'Oreja', ex: '耳鼻科', exRomaji: 'jibika', exMean: 'Otorrinolaringología' },
                { kanji: '口', on: 'KOU', kun: 'kuchi', hira: 'くち', mean: 'Boca', ex: '入口', exRomaji: 'iriguchi', exMean: 'Entrada' },
                { kanji: '心', on: 'SHIN', kun: 'kokoro', hira: 'こころ', mean: 'Corazón', ex: '安心', exRomaji: 'anshin', exMean: 'Tranquilidad' },
                { kanji: '身', on: 'SHIN', kun: 'mi', hira: 'み', mean: 'Cuerpo', ex: '出身', exRomaji: 'shusshin', exMean: 'Origen' },
                { kanji: '道', on: 'DOU', kun: 'michi', hira: 'みち', mean: 'Camino', ex: '柔道', exRomaji: 'juudou', exMean: 'Judo' },
                { kanji: '世', on: 'SE', kun: 'yo', hira: 'よ', mean: 'Mundo', ex: '世界', exRomaji: 'sekai', exMean: 'Mundo' },
                { kanji: '界', on: 'KAI', kun: 'sin kun', hira: 'かい', mean: 'Límite', ex: '視界', exRomaji: 'shikai', exMean: 'Visión' },
                { kanji: '地', on: 'CHI', kun: 'sin kun', hira: 'ち', mean: 'Tierra', ex: '地下鉄', exRomaji: 'chikatetsu', exMean: 'Metro' },
                { kanji: '図', on: 'ZU', kun: 'sin kun', hira: 'ず', mean: 'Dibujo', ex: '地図', exRomaji: 'chizu', exMean: 'Mapa' },
                { kanji: '社', on: 'SHA', kun: 'yashiro', hira: 'しゃ', mean: 'Compañía', ex: '会社', exRomaji: 'kaisha', exMean: 'Empresa' },
                { kanji: '会', on: 'KAI', kun: 'a(u)', hira: 'あう', mean: 'Reunirse', ex: '会社', exRomaji: 'kaisha', exMean: 'Empresa' },
                { kanji: '校', on: 'KOU', kun: 'sin kun', hira: 'こう', mean: 'Escuela', ex: '学校', exRomaji: 'gakkou', exMean: 'Escuela' }
            ],
            6: [
                { kanji: '工', on: 'KOU', kun: 'sin kun', hira: 'こう', mean: 'Construcción', ex: '工場', exRomaji: 'koujou', exMean: 'Fábrica' },
                { kanji: '場', on: 'JOU', kun: 'ba', hira: 'ば', mean: 'Lugar', ex: '場所', exRomaji: 'basho', exMean: 'Lugar' },
                { kanji: '所', on: 'SHO', kun: 'tokoro', hira: 'ところ', mean: 'Lugar', ex: '住所', exRomaji: 'juusho', exMean: 'Dirección' },
                { kanji: '家', on: 'KA', kun: 'ie', hira: 'いえ', mean: 'Casa', ex: '家族', exRomaji: 'kazoku', exMean: 'Familia' },
                { kanji: '族', on: 'ZOKU', kun: 'sin kun', hira: 'ぞく', mean: 'Tribu', ex: '水族館', exRomaji: 'suizokukan', exMean: 'Acuario' },
                { kanji: '親', on: 'SHIN', kun: 'oya', hira: 'おya', mean: 'Padres', ex: '両親', exRomaji: 'ryoushin', exMean: 'Ambos padres' },
                { kanji: '兄', on: 'KYOU', kun: 'ani', hira: 'あに', mean: 'Hermano mayor', ex: '兄弟', exRomaji: 'kyoudai', exMean: 'Hermanos' },
                { kanji: '姉', on: 'SHI', kun: 'ane', hira: 'あね', mean: 'Hermana mayor', ex: '姉妹', exRomaji: 'shimai', exMean: 'Hermanas' },
                { kanji: '弟', on: 'DAI', kun: 'otouto', hira: 'おとうと', mean: 'Hermano menor', ex: '弟子', exRomaji: 'deshi', exMean: 'Discípulo' },
                { kanji: '妹', on: 'MAI', kun: 'imouto', hira: 'いもうと', mean: 'Hermana menor', ex: '妹さん', exRomaji: 'imoutosan', exMean: 'Tu hermana' },
                { kanji: '私', on: 'SHI', kun: 'watashi', hira: 'わたし', mean: 'Yo', ex: '私立', exRomaji: 'shiritsu', exMean: 'Privado' },
                { kanji: '夫', on: 'FU', kun: 'otto', hira: 'おっと', mean: 'Esposo', ex: '夫人', exRomaji: 'fujin', exMean: 'Señora/Esposa' },
                { kanji: '妻', on: 'SAI', kun: 'tsuma', hira: 'つま', mean: 'Esposa', ex: '夫妻', exRomaji: 'fusai', exMean: 'Señor y Señora' },
                { kanji: '主', on: 'SHU', kun: 'nushi', hira: 'しゅ', mean: 'Dueño/Principal', ex: '主人', exRomaji: 'shujin', exMean: 'Marido' },
                { kanji: '住', on: 'JUU', kun: 'su(mu)', hira: 'すむ', mean: 'Vivir', ex: '住所', exRomaji: 'juusho', exMean: 'Dirección' },
                { kanji: '糸', on: 'SHI', kun: 'ito', hira: 'いと', mean: 'Hilo', ex: '毛糸', exRomaji: 'keito', exMean: 'Lana' },
                { kanji: '氏', on: 'SHI', kun: 'uji', hira: 'し', mean: 'Apellido', ex: '氏名', exRomaji: 'shimei', exMean: 'Nombre completo' },
                { kanji: '紙', on: 'SHI', kun: 'kami', hira: 'かみ', mean: 'Papel', ex: '手紙', exRomaji: 'tegami', exMean: 'Carta' },
                { kanji: '教', on: 'KYOU', kun: 'oshi(eru)', hira: 'おしえる', mean: 'Enseñar', ex: '教室', exRomaji: 'kyoushitsu', exMean: 'Aula' },
                { kanji: '室', on: 'SHITSU', kun: 'muro', hira: 'しつ', mean: 'Habitación', ex: '室温', exRomaji: 'shitsuon', exMean: 'Temperatura ambiente' },
                { kanji: '羽', on: 'U', kun: 'hane', hira: 'はね', mean: 'Ala', ex: '羽毛', exRomaji: 'umou', exMean: 'Pluma/Duvet' },
                { kanji: '習', on: 'SHUU', kun: 'nara(u)', hira: 'ならう', mean: 'Aprender', ex: '自習', exRomaji: 'jishuu', exMean: 'Auto-estudio' },
                { kanji: '勉', on: 'BEN', kun: 'sin kun', hira: 'べん', mean: 'Esfuerzo', ex: '勉強', exRomaji: 'benkyou', exMean: 'Estudio' },
                { kanji: '強', on: 'KYOU', kun: 'tsuyo(i)', hira: 'つよい', mean: 'Fuerte', ex: '強風', exRomaji: 'kyoufuu', exMean: 'Viento fuerte' },
                { kanji: '考', on: 'KOU', kun: 'kanga(eru)', hira: 'かんがえる', mean: 'Pensar', ex: '思考', exRomaji: 'shikou', exMean: 'Pensamiento' },
                { kanji: '研', on: 'KEN', kun: 'to(gu)', hira: 'けん', mean: 'Investigar', ex: '研究', exRomaji: 'kenkyuu', exMean: 'Investigación' },
                { kanji: '究', on: 'KYUU', kun: 'kiwa(meru)', hira: 'きゅう', mean: 'Agotar', ex: '究極', exRomaji: 'kyuukyoku', exMean: 'Último/Final' },
                { kanji: '問', on: 'MON', kun: 'to(u)', hira: 'もん', mean: 'Pregunta', ex: '問題', exRomaji: 'mondai', exMean: 'Problema' },
                { kanji: '題', on: 'DAI', kun: 'sin kun', hira: 'だい', mean: 'Tema', ex: '宿題', exRomaji: 'shukudai', exMean: 'Tarea' },
                { kanji: '答', on: 'TOU', kun: 'kota(eru)', hira: 'こたえ', mean: 'Respuesta', ex: '回答', exRomaji: 'kaitou', exMean: 'Respuesta' }
            ],
            7: [
                { kanji: '知', on: 'CHI', kun: 'shi(ru)', hira: 'しる', mean: 'Saber', ex: '知人', exRomaji: 'chijin', exMean: 'Conocido' },
                { kanji: '理', on: 'RI', kun: 'sin kun', hira: 'り', mean: 'Razón/Lógica', ex: '料理', exRomaji: 'ryouri', exMean: 'Cocina' },
                { kanji: '物', on: 'BUTSU', kun: 'mono', hira: 'もの', mean: 'Cosa', ex: '食べ物', exRomaji: 'tabemono', exMean: 'Comida' },
                { kanji: '使', on: 'SHI', kun: 'tsuka(u)', hira: 'つかう', mean: 'Usar', ex: '大使館', exRomaji: 'taishikan', exMean: 'Embajada' },
                { kanji: '始', on: 'SHI', kun: 'haji(meru)', hira: 'はじめる', mean: 'Comenzar', ex: '開始', exRomaji: 'kaishi', exMean: 'Inicio' },
                { kanji: '終', on: 'SHUU', kun: 'o(waru)', hira: 'おわる', mean: 'Terminar', ex: '終了', exRomaji: 'shuuryou', exMean: 'Fin' },
                { kanji: '午', on: 'GO', kun: 'sin kun', hira: 'ご', mean: 'Mediodía', ex: '午前', exRomaji: 'gozen', exMean: 'Mañana (AM)' },
                { kanji: '正', on: 'SEI', kun: 'tada(shii)', hira: 'ただしい', mean: 'Correcto', ex: '正確', exRomaji: 'seikaku', exMean: 'Preciso' },
                { kanji: '歩', on: 'HO', kun: 'aru(ku)', hira: 'あるく', mean: 'Caminar', ex: '歩道', exRomaji: 'hodou', exMean: 'Vereda' },
                { kanji: '走', on: 'SOU', kun: 'hashi(ru)', hira: 'はしる', mean: 'Correr', ex: '走行', exRomaji: 'soukou', exMean: 'Carrera' },
                { kanji: '乗', on: 'JOU', kun: 'no(ru)', hira: 'のる', mean: 'Subir (transporte)', ex: '乗車', exRomaji: 'jousha', exMean: 'Subir al tren' },
                { kanji: '降', on: 'KOU', kun: 'fu(ru)', hira: 'ふる', mean: 'Bajar/Caer', ex: '降雪', exRomaji: 'kousetsu', exMean: 'Nevada' },
                { kanji: '待', on: 'TAI', kun: 'ma(tsu)', hira: 'まつ', mean: 'Esperar', ex: '待機', exRomaji: 'taiki', exMean: 'Espera' },
                { kanji: '持', on: 'JI', kun: 'mo(tsu)', hira: 'もつ', mean: 'Tener/Sostener', ex: '持参', exRomaji: 'jisan', exMean: 'Traer consigo' },
                { kanji: '送', on: 'SOU', kun: 'oku(ru)', hira: 'おくる', mean: 'Enviar', ex: '送信', exRomaji: 'soushin', exMean: 'Envío' },
                { kanji: '洗', on: 'SEN', kun: 'ara(u)', hira: 'あらう', mean: 'Lavar', ex: '洗濯', exRomaji: 'sentaku', exMean: 'Lavandería' },
                { kanji: '急', on: 'KYUU', kun: 'iso(gu)', hira: 'いそぐ', mean: 'Prisa', ex: '急行', exRomaji: 'kyuukou', exMean: 'Tren expreso' },
                { kanji: '開', on: 'KAI', kun: 'a(keru)', hira: 'あける', mean: 'Abrir', ex: '開店', exRomaji: 'kaiten', exMean: 'Abrir tienda' },
                { kanji: '閉', on: 'HEI', kun: 'shi(meru)', hira: 'しめる', mean: 'Cerrar', ex: '閉店', exRomaji: 'heiten', exMean: 'Cerrar tienda' },
                { kanji: '用', on: 'YOU', kun: 'mochi(iru)', hira: 'よう', mean: 'Uso/Tarea', ex: '用意', exRomaji: 'youi', exMean: 'Preparación' },
                { kanji: '事', on: 'JI', kun: 'koto', hira: 'こと', mean: 'Asunto/Hecho', ex: '食事', exRomaji: 'shokuji', exMean: 'Comida' },
                { kanji: '図', on: 'ZU', kun: 'sin kun', hira: 'ず', mean: 'Mapa/Esquema', ex: '図書館', exRomaji: 'toshokan', exMean: 'Biblioteca' },
                { kanji: '館', on: 'KAN', kun: 'sin kun', hira: 'かん', mean: 'Edificio', ex: '映画館', exRomaji: 'eigakan', exMean: 'Cine' },
                { kanji: '銀', on: 'GIN', kun: 'sin kun', hira: 'ぎん', mean: 'Plata', ex: '銀行', exRomaji: 'ginkou', exMean: 'Banco' },
                { kanji: '町', on: 'CHOU', kun: 'machi', hira: 'まち', mean: 'Pueblo', ex: '町長', exRomaji: 'chouchou', exMean: 'Alcalde' },
                { kanji: '都', on: 'TO', kun: 'miyako', hira: 'と', mean: 'Capital/Metrópolis', ex: '東京都', exRomaji: 'toukyouto', exMean: 'Metrópolis de Tokio' },
                { kanji: '道', on: 'DOU', kun: 'michi', hira: 'みち', mean: 'Camino', ex: '道路', exRomaji: 'douro', exMean: 'Carretera' },
                { kanji: '府', on: 'FU', kun: 'sin kun', hira: 'ふ', mean: 'Prefectura', ex: '大阪府', exRomaji: 'oosakafu', exMean: 'Prefectura de Osaka' },
                { kanji: '県', on: 'KEN', kun: 'sin kun', hira: 'けん', mean: 'Prefectura', ex: '県庁', exRomaji: 'kenchou', exMean: 'Oficina prefectural' },
                { kanji: '市', on: 'SHI', kun: 'ichi', hira: 'し', mean: 'Ciudad/Mercado', ex: '市長', exRomaji: 'shichou', exMean: 'Alcalde' }
            ],
            8: [
                { kanji: '区', on: 'KU', kun: 'sin kun', hira: 'く', mean: 'Distrito', ex: '区役所', exRomaji: 'kuyakusho', exMean: 'Oficina de distrito' },
                { kanji: '村', on: 'SON', kun: 'mura', hira: 'むら', mean: 'Aldea', ex: '村人', exRomaji: 'murabito', exMean: 'Aldeano' },
                { kanji: '病', on: 'BYOU', kun: 'yamai', hira: 'びょう', mean: 'Enfermedad', ex: '病院', exRomaji: 'byouin', exMean: 'Hospital' },
                { kanji: '院', on: 'IN', kun: 'sin kun', hira: 'いん', mean: 'Institución', ex: '入院', exRomaji: 'nyuuin', exMean: 'Hospitalización' },
                { kanji: '医', on: 'I', kun: 'sin kun', hira: 'い', mean: 'Medicina', ex: '医者', exRomaji: 'isha', exMean: 'Doctor' },
                { kanji: '者', on: 'SHA', kun: 'mono', hira: 'しゃ', mean: 'Persona (profesión)', ex: '学者', exRomaji: 'gakusha', exMean: 'Estudioso' },
                { kanji: '度', on: 'DO', kun: 'tabi', hira: 'ど', mean: 'Grados/Veces', ex: '一度', exRomaji: 'ichido', exMean: 'Una vez' },
                { kanji: '光', on: 'KOU', kun: 'hikari', hira: 'ひかり', mean: 'Luz', ex: '観光', exRomaji: 'kankou', exMean: 'Turismo' },
                { kanji: '池', on: 'CHI', kun: 'ike', hira: 'いけ', mean: 'Estanque', ex: '電池', exRomaji: 'denchi', exMean: 'Batería' },
                { kanji: '地', on: 'CHI', kun: 'sin kun', hira: 'ち', mean: 'Tierra/Suelo', ex: '地下', exRomaji: 'chika', exMean: 'Sótano' },
                { kanji: '図', on: 'ZU', kun: 'sin kun', hira: 'ず', mean: 'Gráfico', ex: '地図', exRomaji: 'chizu', exMean: 'Mapa' },
                { kanji: '色', on: 'SHOKU', kun: 'iro', hira: 'いろ', mean: 'Color', ex: '景色', exRomaji: 'keshiki', exMean: 'Paisaje' },
                { kanji: '声', on: 'SEI', kun: 'koe', hira: 'こえ', mean: 'Voz', ex: '発声', exRomaji: 'hassei', exMean: 'Vocalización' },
                { kanji: '心', on: 'SHIN', kun: 'kokoro', hira: 'こころ', mean: 'Corazón', ex: '心配', exRomaji: 'shinpai', exMean: 'Preocupación' },
                { kanji: '配', on: 'HAI', kun: 'kuba(ru)', hira: 'くばる', mean: 'Distribuir', ex: '配達', exRomaji: 'haitatsu', exMean: 'Entrega' },
                { kanji: '当', on: 'TOU', kun: 'a(taru)', hira: 'あたる', mean: 'Acertar', ex: '弁当', exRomaji: 'bentou', exMean: 'Caja de almuerzo' },
                { kanji: '切', on: 'SETSU', kun: 'ki(ru)', hira: 'きる', mean: 'Cortar', ex: '大切', exRomaji: 'taisetsu', exMean: 'Importante' },
                { kanji: '引', on: 'IN', kun: 'hi(ku)', hira: 'ひく', mean: 'Tirar/Jalar', ex: '引用', exRomaji: 'inyou', exMean: 'Cita' },
                { kanji: '近', on: 'KIN', kun: 'chika(i)', hira: 'ちかい', mean: 'Cerca', ex: '近所', exRomaji: 'kinjo', exMean: 'Vecindario' },
                { kanji: '遠', on: 'EN', kun: 'too(i)', hira: 'とおい', mean: 'Lejos', ex: '遠足', exRomaji: 'ensoku', exMean: 'Excursión' },
                { kanji: '弱', on: 'JAKU', kun: 'yowa(i)', hira: 'よわい', mean: 'Débil', ex: '弱点', exRomaji: 'jakuten', exMean: 'Punto débil' },
                { kanji: '暗', on: 'AN', kun: 'kura(i)', hira: 'くらい', mean: 'Oscuro', ex: '暗号', exRomaji: 'angou', exMean: 'Código/Clave' },
                { kanji: '明', on: 'MEI', kun: 'aka(rui)', hira: 'あかるい', mean: 'Luz/Claro', ex: '明日', exRomaji: 'ashita', exMean: 'Mañana' },
                { kanji: '悪', on: 'AKU', kun: 'waru(i)', hira: 'わるい', mean: 'Malo', ex: '悪口', exRomaji: 'waruguchi', exMean: 'Insulto' },
                { kanji: '重', on: 'JUU', kun: 'omo(i)', hira: 'おもい', mean: 'Pesado', ex: '体重', exRomaji: 'taijuu', exMean: 'Peso corporal' },
                { kanji: '軽', on: 'KEI', kun: 'karu(i)', hira: 'かるい', mean: 'Ligero', ex: '軽食', exRomaji: 'keishoku', exMean: 'Snack/Comida ligera' },
                { kanji: '太', on: 'TA', kun: 'futo(i)', hira: 'ふとい', mean: 'Gordo', ex: '太陽', exRomaji: 'taiyou', exMean: 'Sol' },
                { kanji: '細', on: 'SAI', kun: 'hoso(i)', hira: 'ほそい', mean: 'Delgado', ex: '細部', exRomaji: 'saibu', exMean: 'Detalle' },
                { kanji: '広', on: 'KOU', kun: 'hiro(i)', hira: 'ひろい', mean: 'Ancho', ex: '広告', exRomaji: 'koukoku', exMean: 'Anuncio' },
                { kanji: '元', on: 'GEN', kun: 'moto', hira: 'もと', mean: 'Origen', ex: '元気', exRomaji: 'genki', exMean: 'Salud/Ánimo' }
            ],
            9: [
                { kanji: '気', on: 'KI', kun: 'sin kun', hira: 'き', mean: 'Espíritu', ex: '天気', exRomaji: 'tenki', exMean: 'Clima' },
                { kanji: '天', on: 'TEN', kun: 'ama', hira: 'てん', mean: 'Cielo', ex: '天才', exRomaji: 'tensai', exMean: 'Genio' },
                { kanji: '私', on: 'SHI', kun: 'watashi', hira: 'わたし', mean: 'Yo', ex: '私立', exRomaji: 'shiritsu', exMean: 'Privado' },
                { kanji: '今', on: 'KON', kun: 'ima', hira: 'いま', mean: 'Ahora', ex: '今年', exRomaji: 'kotoshi', exMean: 'Este año' },
                { kanji: '田', on: 'DEN', kun: 'ta', hira: 'た', mean: 'Arrozal', ex: '山田', exRomaji: 'yamada', exMean: 'Apellido Yamada' },
                { kanji: '女', on: 'JO', kun: 'onna', hira: 'おんな', mean: 'Mujer', ex: '彼女', exRomaji: 'kanojo', exMean: 'Ella/Novia' },
                { kanji: '男', on: 'DAN', kun: 'otoko', hira: 'おとこ', mean: 'Hombre', ex: '長男', exRomaji: 'chounan', exMean: 'Hijo mayor' },
                { kanji: '見', on: 'KEN', kun: 'mi(ru)', hira: 'みる', mean: 'Mirar', ex: '見本', exRomaji: 'mihon', exMean: 'Muestra' },
                { kanji: '行', on: 'KOU', kun: 'i(ku)', hira: 'いく', mean: 'Ir', ex: '旅行', exRomaji: 'ryokou', exMean: 'Viaje' },
                { kanji: '食', on: 'SHOKU', kun: 'ta(beru)', hira: 'たべる', mean: 'Comer', ex: '食べ物', exRomaji: 'tabemono', exMean: 'Comida' },
                { kanji: '飲', on: 'IN', kun: 'no(mu)', hira: 'のむ', mean: 'Beber', ex: '飲み物', exRomaji: 'nomimono', exMean: 'Bebida' },
                { kanji: '山', on: 'SAN', kun: 'yama', hira: 'やま', mean: 'Montaña', ex: '山道', exRomaji: 'yamamichi', exMean: 'Sendero de montaña' },
                { kanji: '川', on: 'SEN', kun: 'kawa', hira: 'かわ', mean: 'Río', ex: '河川', exRomaji: 'kasen', exMean: 'Ríos' },
                { kanji: '大', on: 'DAI', kun: 'oo(kii)', hira: 'おおきい', mean: 'Grande', ex: '大切', exRomaji: 'taisetsu', exMean: 'Importante' },
                { kanji: '小', on: 'SHOU', kun: 'chii(sai)', hira: 'ちいさい', mean: 'Pequeño', ex: '小屋', exRomaji: 'koya', exMean: 'Choza' },
                { kanji: '高', on: 'KOU', kun: 'taka(i)', hira: 'たかい', mean: 'Alto', ex: '最高', exRomaji: 'saikou', exMean: 'El mejor' },
                { kanji: '安', on: 'AN', kun: 'yasu(i)', hira: 'やすい', mean: 'Barato', ex: '安売り', exRomaji: 'yasuuri', exMean: 'Rebajas' },
                { kanji: '新', on: 'SHIN', kun: 'atara(shii)', hira: 'あたらしい', mean: 'Nuevo', ex: '新聞', exRomaji: 'shinbun', exMean: 'Periódico' },
                { kanji: '古', on: 'KO', kun: 'furu(i)', hira: 'ふるい', mean: 'Viejo', ex: '中古', exRomaji: 'chuuko', exMean: 'De segunda mano' },
                { kanji: '多', on: 'TA', kun: 'oo(i)', hira: 'おおい', mean: 'Muchos', ex: '多数', exRomaji: 'tasuu', exMean: 'Gran número' },
                { kanji: '少', on: 'SHOU', kun: 'suku(nai)', hira: 'すくない', mean: 'Pocos', ex: '少年', exRomaji: 'shounen', exMean: 'Joven/Niño' },
                { kanji: '長', on: 'CHOU', kun: 'naga(i)', hira: 'ながい', mean: 'Largo', ex: '校長', exRomaji: 'kouchou', exMean: 'Director escolar' },
                { kanji: '円', on: 'EN', kun: 'maru', hira: 'えん', mean: 'Círculo', ex: '円満', exRomaji: 'enman', exMean: 'Armonía' },
                { kanji: '月', on: 'GETSU', kun: 'tsuki', hira: 'つき', mean: 'Luna', ex: '月曜日', exRomaji: 'getsuyoubi', exMean: 'Lunes' },
                { kanji: '火', on: 'KA', kun: 'hi', hira: 'ひ', mean: 'Fuego', ex: '火山', exRomaji: 'kazan', exMean: 'Volcán' },
                { kanji: '水', on: 'SUI', kun: 'mizu', hira: 'みず', mean: 'Agua', ex: '水道', exRomaji: 'suidou', exMean: 'Agua corriente' },
                { kanji: '木', on: 'MOKU', kun: 'ki', hira: 'き', mean: 'Madera', ex: '大木', exRomaji: 'taiboku', exMean: 'Árbol grande' },
                { kanji: '金', on: 'KIN', kun: 'kane', hira: 'かね', mean: 'Oro/Metal', ex: '金持ち', exRomaji: 'kanemochi', exMean: 'Persona rica' },
                { kanji: '土', on: 'DO', kun: 'tsuchi', hira: 'つち', mean: 'Tierra', ex: '土地', exRomaji: 'tochi', exMean: 'Terreno' },
                { kanji: '日', on: 'NICHI', kun: 'hi', hira: 'ひ', mean: 'Sol', ex: '日曜', exRomaji: 'nichiyou', exMean: 'Domingo' }
            ]
};


const Kanji: React.FC = () => {
  const [gameState, setGameState] = useState<'menu' | 'playing'>('menu');
  const [config, setConfig] = useState({ tanda: 1, pairs: 10, autoSpeak: true });
  const [cards, setCards] = useState<any[]>([]);
  const [flipped, setFlipped] = useState<string[]>([]);
  const [solved, setSolved] = useState<string[]>([]);
  const [lastMatch, setLastMatch] = useState<any>(null);
  const [jpVoice, setJpVoice] = useState<SpeechSynthesisVoice | null>(null);

  // --- MOTOR DE VOZ MEJORADO ---
  const loadVoices = useCallback(() => {
    const voices = window.speechSynthesis.getVoices();
    const japaneseVoices = voices.filter(v => v.lang.startsWith('ja'));
    // Intentar obtener una voz natural (índice 4 solía ser Nanami), si no, la primera disponible
    const selectedVoice = japaneseVoices[4] || japaneseVoices[0] || null;
    setJpVoice(selectedVoice);
  }, []);

  useEffect(() => {
    loadVoices();
    if (window.speechSynthesis.onvoiceschanged !== undefined) {
      window.speechSynthesis.onvoiceschanged = loadVoices;
    }
  }, [loadVoices]);

  const speak = (text: string) => {
    if (!text || text === 'sin kun') return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);

    if (jpVoice) {
      utterance.voice = jpVoice;
    }

    utterance.lang = 'ja-JP';
    utterance.rate = 0.8; // Velocidad un poco más lenta para claridad
    window.speechSynthesis.speak(utterance);
  };
  // ------------------------------

  const getLinguisticAnalysis = (item: any) => {
    if (!item) return { rule: "", why: "" };
    const hasHiragana = /[ぁ-ん]/.test(item.ex);
    const kanjiCount = (item.ex.match(/[\u4e00-\u9faf]/g) || []).length;
    if (kanjiCount >= 2 && !hasHiragana) {
      return { rule: "LECTURA ONYOMI (SINO-JAPONESA)", why: `En "${item.ex}", el kanji "${item.kanji}" está unido a otro kanji sin hiragana. Se usa la lectura china (${item.on}).` };
    } else if (hasHiragana) {
      return { rule: "LECTURA KUNYOMI (NATIVA)", why: `En "${item.ex}", el kanji "${item.kanji}" va acompañado de hiragana. Indica palabra nativa: lectura japonesa (${item.kun}).` };
    } else {
      return { rule: "LECTURA KUNYOMI (NATIVA)", why: `Aquí el kanji "${item.kanji}" aparece solo. Se lee con su nombre original japonés (${item.kun}).` };
    }
  };

  const startGame = () => {
    const data = KANJI_DATA[config.tanda] || KANJI_DATA[1];
    const selection = [...data].sort(() => 0.5 - Math.random()).slice(0, config.pairs);
    const gameCards = selection.flatMap((item, idx) => [
      { id: `k-${idx}`, content: item.kanji, type: 'kanji', matchId: idx, data: item },
      { id: `r-${idx}`, content: item.kun, type: 'romaji', matchId: idx, data: item }
    ]).sort(() => 0.5 - Math.random());
    setCards(gameCards);
    setSolved([]);
    setFlipped([]);
    setLastMatch(null);
    setGameState('playing');
  };

  if (gameState === 'menu') {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-slate-950 p-6 text-center">
        <h1 className="text-6xl md:text-8xl font-black text-teal-400 italic mb-2 tracking-tighter">KANJI SENSEI</h1>
        <p className="text-slate-500 font-bold text-[10px] uppercase tracking-[0.3em] mb-10">Lógica de Lectura y Audio Nativo</p>

        <div className="bg-slate-900 p-8 rounded-[40px] border border-slate-800 w-full max-w-sm space-y-6 shadow-2xl text-left">
          <div>
            <label className="text-[10px] font-black text-slate-500 uppercase ml-2 mb-2 block tracking-widest">Seleccionar Tanda</label>
            <select className="w-full bg-slate-800 p-4 rounded-2xl border border-slate-700 text-white outline-none cursor-pointer"
              value={config.tanda} onChange={(e) => setConfig({ ...config, tanda: parseInt(e.target.value) })}>
              {Object.keys(KANJI_DATA).map(n => <option key={n} value={n}>TANDA {n}</option>)}
            </select>
          </div>

          <div>
            <label className="text-[10px] font-black text-slate-500 uppercase ml-2 mb-2 block tracking-widest">Número de Pares</label>
            <select className="w-full bg-slate-800 p-4 rounded-2xl border border-slate-700 text-white outline-none cursor-pointer"
              value={config.pairs} onChange={(e) => setConfig({ ...config, pairs: parseInt(e.target.value) })}>
              <option value={8}>8 Pares</option>
              <option value={10}>10 Pares</option>
              <option value={15}>15 Pares</option>
              <option value={20}>20 Pares</option>
            </select>
          </div>

          <div className="flex items-center justify-between p-4 bg-slate-800/50 rounded-2xl border border-slate-700">
            <span className="text-xs font-bold text-slate-300">Voz al girar</span>
            <input type="checkbox" className="w-6 h-6 accent-teal-500 cursor-pointer"
              checked={config.autoSpeak} onChange={() => setConfig({ ...config, autoSpeak: !config.autoSpeak })} />
          </div>

          <button onClick={startGame} className="w-full bg-white text-slate-950 py-5 rounded-3xl font-black text-xl hover:bg-teal-400 transition-all active:scale-95 shadow-xl">
            EMPEZAR CLASE
          </button>

          <Link to="/" className="block text-center text-slate-500 text-[10px] font-bold uppercase tracking-widest hover:text-white transition-all pt-2">
            ← Volver al inicio
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="kanji-layout">
      <div className="game-board custom-scrollbar">
        <div className="flex justify-between items-center mb-10">
          <button onClick={() => setGameState('menu')} className="back-btn">MENÚ</button>
          <div className="score-badge">
            <span className="italic">{solved.length / 2} / {cards.length / 2}</span>
          </div>
          <div className="w-20 hidden md:block"></div>
        </div>

        <div className="cards-grid">
          {cards.map(card => (
            <div key={card.id} className="card-container" onClick={() => {
              if (flipped.length === 2 || solved.includes(card.id) || flipped.includes(card.id)) return;

              if (config.autoSpeak) speak(card.data.hira);

              const newFlipped = [...flipped, card.id];
              setFlipped(newFlipped);

              if (newFlipped.length === 2) {
                const c1 = cards.find(c => c.id === newFlipped[0]);
                const c2 = cards.find(c => c.id === newFlipped[1]);

                if (c1.matchId === c2.matchId) {
                  // RETRASO AÑADIDO: Espera 600ms para que el usuario vea las cartas 
                  // antes de marcarlas como resueltas y actualizar el sidebar
                  setTimeout(() => {
                    setSolved(prev => [...prev, c1.id, c2.id]);
                    setLastMatch(c1.data);
                    setFlipped([]);
                  }, 1000);
                } else {
                  // Si fallan, se ocultan tras 1 segundo (como antes)
                  setTimeout(() => setFlipped([]), 1000);
                }
              }
            }}>
              <div className={`flip-card-inner ${flipped.includes(card.id) || solved.includes(card.id) ? 'flipped' : ''}`}>
                <div className="card-face card-back">
                  {card.type === 'kanji' && <div className="absolute top-3 right-3 w-2 h-2 bg-emerald-500 rounded-full shadow-[0_0_8px_rgba(16,185,129,0.6)]"></div>}
                  <div className="w-1.5 h-1.5 bg-slate-700 rounded-full"></div>
                </div>
                <div className={`card-face card-front ${solved.includes(card.id) ? 'is-solved' : ''}`}>
                  {card.type === 'kanji' ? (
                    <div className="card-content">
                      <strong>{card.content}</strong>
                      <small>{card.data.hira}</small>
                    </div>
                  ) : (
                    <div className="card-content">
                      <span className="text-xl font-black italic">{card.content}</span>
                      <div className="w-6 h-[1px] bg-slate-200 mx-auto my-1"></div>
                      <span className="text-[10px] font-black text-pink-600 uppercase">{card.data.mean}</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="analysis-sidebar custom-scrollbar">
        {lastMatch ? (
          <div className="animate-in fade-in duration-500">
            <div className="text-center mb-8">
              <span className="big-kanji">{lastMatch.kanji}</span>
              <p className="hira-tag">{lastMatch.hira}</p>
              <div className="flex flex-col items-center gap-1">
                <p className="text-slate-200 font-bold italic">{lastMatch.kun}</p>
                <p className="mean-text">{lastMatch.mean}</p>
                <button onClick={() => speak(lastMatch.hira)}
                  className="mt-4 bg-teal-500/10 text-teal-400 px-6 py-2 rounded-xl text-[10px] font-black uppercase border border-teal-500/20 hover:bg-teal-500 hover:text-slate-950 transition-all">
                  REPETIR PRONUNCIACIÓN
                </button>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 mb-8">
              <div className="bg-slate-950 p-4 rounded-[20px] border border-slate-800 text-center">
                <p className="text-[8px] text-teal-500 font-black mb-1 uppercase tracking-widest">Lectura ON</p>
                <p className="text-xl font-black">{lastMatch.on}</p>
              </div>
              <div className="bg-slate-950 p-4 rounded-[20px] border border-slate-800 text-center">
                <p className="text-[8px] text-pink-500 font-black mb-1 uppercase tracking-widest">Lectura KUN</p>
                <p className="text-xl font-black">{lastMatch.kun}</p>
              </div>
            </div>

            <div className="bg-indigo-500/10 border border-indigo-500/20 p-6 rounded-[30px] mb-8">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-1.5 h-1.5 bg-indigo-500 rounded-full animate-pulse"></div>
                <p className="text-[9px] font-black text-indigo-400 uppercase tracking-widest">Lógica de lectura</p>
              </div>
              <p className="text-xs font-black text-white underline mb-2 uppercase underline-offset-4 decoration-indigo-500">{getLinguisticAnalysis(lastMatch).rule}</p>
              <p className="text-xs text-slate-300 italic leading-relaxed">{getLinguisticAnalysis(lastMatch).why}</p>
            </div>

            <div className="example-box">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <p className="text-[9px] text-slate-600 font-black uppercase tracking-widest mb-1">Contexto</p>
                  <p className="text-emerald-500 font-black italic text-sm">{lastMatch.exMean}</p>
                </div>
                <button onClick={() => speak(lastMatch.ex)} className="bg-emerald-500 p-3 rounded-xl shadow-lg hover:scale-110 active:scale-90 transition-all">
                  <svg className="w-5 h-5 text-slate-950" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.383 3.076A1 1 0 0110 4v12a1 1 0 01-1.707.707L4.586 13H2a1 1 0 01-1-1V8a1 1 0 011-1h2.586l3.707-3.707a1 1 0 011.09-.217z" />
                  </svg>
                </button>
              </div>
              <p className="ex-japanese">{lastMatch.ex}</p>
              <p className="text-slate-500 text-[10px] font-bold italic mt-1">Lectura: {lastMatch.exRomaji}</p>
            </div>
          </div>
        ) : (
          <div className="empty-state">Selecciona un par para analizar</div>
        )}
      </div>
    </div>
  );
};

export default Kanji;