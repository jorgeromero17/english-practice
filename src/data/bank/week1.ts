import type { Question } from '../types';

// Semana 1 · 40 preguntas
export default [
  // NÚMEROS (9)
  {week:1, cat:'num', noAnd:true, type:'text', q:'Escribe el número en inglés', big:'13', a:['thirteen'], why:'13 = thir-TEEN (acento al final). No lo confundas con 30 = THIR-ty.'},
  {week:1, cat:'num', noAnd:true, type:'text', q:'Escribe el número en inglés', big:'40', a:['forty'], why:'Se escribe forty, sin "u" (no "fourty"), aunque four sí la lleva.'},
  {week:1, cat:'num', noAnd:true, type:'text', q:'Escribe el número en inglés', big:'47', a:['forty seven'], why:'Del 21 al 99 se usa guion: forty-seven.'},
  {week:1, cat:'num', noAnd:true, type:'text', q:'Escribe el número en inglés', big:'118', a:['one hundred eighteen','a hundred eighteen'], why:'one hundred (and) eighteen. "Hundred" no lleva "s".'},
  {week:1, cat:'num', noAnd:true, type:'text', q:'Escribe el número en inglés', big:'365', a:['three hundred sixty five'], why:'three hundred (and) sixty-five.'},
  {week:1, cat:'num', noAnd:true, type:'text', q:'Escribe el número en inglés', big:'1,500', a:['one thousand five hundred','fifteen hundred','a thousand five hundred'], why:'one thousand five hundred, o también fifteen hundred.'},
  {week:1, cat:'num', noAnd:true, type:'text', q:'Escribe el número en inglés', big:'75,000', a:['seventy five thousand'], why:'seventy-five thousand. "Thousand" no lleva "s".'},
  {week:1, cat:'num', noAnd:true, type:'text', q:'Escribe el número en inglés', big:'300,000', a:['three hundred thousand'], why:'three hundred thousand.'},
  {week:1, cat:'num', noAnd:true, type:'text', q:'Escribe el número en inglés', big:'4,000,000', a:['four million'], why:'four million — sin "s" (no "four millions").'},

  // LUGARES (8)
  {week:1, cat:'place', type:'text', q:'¿Cómo se dice en inglés?', big:'Museo', a:['museum','a museum','the museum'], why:'Museum (miu-SÍ-om).'},
  {week:1, cat:'place', type:'text', q:'¿Cómo se dice en inglés?', big:'Alcaldía', a:['city hall','town hall'], why:'City Hall.'},
  {week:1, cat:'place', type:'text', q:'¿Cómo se dice en inglés?', big:'Embajada', a:['embassy','an embassy','the embassy'], why:'Embassy — con doble S.'},
  {week:1, cat:'place', type:'text', q:'¿Cómo se dice en inglés?', big:'Fábrica', a:['factory','a factory','the factory'], why:'Factory.'},
  {week:1, cat:'place', type:'text', q:'¿Cómo se dice en inglés?', big:'Puente', a:['bridge','a bridge','the bridge'], why:'Bridge.'},
  {week:1, cat:'place', type:'text', q:'¿Cómo se dice en inglés?', big:'Parque de diversiones', a:['amusement park','an amusement park','the amusement park'], why:'Amusement park.'},
  {week:1, cat:'place', type:'text', q:'¿Cómo se dice en inglés?', big:'Isla', a:['island','an island','the island'], why:'Island — la "s" no se pronuncia: ÁI-land.'},
  {week:1, cat:'place', type:'text', q:'¿Cómo se dice en inglés?', big:'Bosque', a:['forest','a forest','the forest'], why:'Forest.'},

  // PUNTUACIÓN (10)
  {week:1, cat:'punct', type:'text', q:'¿Cómo se llama este signo en inglés?', big:'_', a:['underscore'], why:'_ = underscore (ánderskor).'},
  {week:1, cat:'punct', type:'text', q:'¿Cómo se llama este signo en inglés?', big:'-', a:['hyphen','dash'], why:'- = hyphen (jáifen). "Dash" es una raya más larga (—), pero se acepta.'},
  {week:1, cat:'punct', type:'text', q:'¿Cómo se llama este signo en inglés?', big:';', a:['semicolon','semi colon'], why:'; = semicolon (sémi-cóulon).'},
  {week:1, cat:'punct', type:'text', q:'¿Cómo se llama este signo en inglés?', big:'@', a:['at','at sign'], why:'@ = at.'},
  {week:1, cat:'punct', type:'text', q:'¿Cómo se llama este signo en inglés?', big:'?', a:['question mark'], why:'? = question mark (kuéschon mark).'},
  {week:1, cat:'punct', type:'mc', q:'¿Cuál signo es un "colon"?', opts:[':',';',',','.'], a:':', why:'Colon = dos puntos ( : ). Semicolon = punto y coma ( ; ).'},
  {week:1, cat:'punct', type:'mc', q:'¿Cuál signo es una "comma"?', opts:[',','.',';','\''], a:',', why:'Comma = coma ( , ).'},
  {week:1, cat:'punct', type:'mc', q:'En el correo jorge.romero@mail.com, ¿cómo se lee el "."?', opts:['dot','point','period','full stop'], a:'dot', why:'En correos y páginas web el punto se lee "dot".'},
  {week:1, cat:'punct', type:'mc', q:'3.5 se lee "three ___ five"', opts:['point','dot','period','comma'], a:'point', why:'En decimales el punto se lee "point".'},
  {week:1, cat:'punct', type:'mc', q:'¿Qué significan "parentheses"?', opts:['( )','" "','/ /','# #'], a:'( )', why:'Parentheses = paréntesis ( ). " " = quotation marks.'},

  // DELETREO Y VOCALES (13)
  {week:1, cat:'spell', type:'mc', q:'¿Qué letra se pronuncia "ái"?', opts:['I','E','A','Y'], a:'I', why:'I = /aɪ/ "ái". Ojo: Y = "uái".'},
  {week:1, cat:'spell', type:'mc', q:'¿Qué letra se pronuncia "i"?', opts:['E','I','Y','A'], a:'E', why:'E = /iː/ "i". Es la que más se confunde con nuestra I.'},
  {week:1, cat:'spell', type:'mc', q:'¿Qué letra se pronuncia "éi"?', opts:['A','E','I','H'], a:'A', why:'A = /eɪ/ "éi". H = "éich".'},
  {week:1, cat:'spell', type:'mc', q:'¿Qué letra se pronuncia "óu"?', opts:['O','U','W','A'], a:'O', why:'O = /oʊ/ "óu".'},
  {week:1, cat:'spell', type:'mc', q:'¿Qué letra se pronuncia "iú"?', opts:['U','Q','W','O'], a:'U', why:'U = /juː/ "iú". Q = "kiú", W = "dábel-iu".'},
  {week:1, cat:'spell', type:'mc', q:'¿Qué letra se pronuncia "yéi"?', opts:['J','G','Y','H'], a:'J', why:'J = "yéi", G = "yi". Son al revés que en español.'},
  {week:1, cat:'spell', type:'text', q:'Escribe la pronunciación aproximada de esta letra', big:'I', a:['ai','ay','aai'], why:'I se dice "ái" /aɪ/.', pron:true},
  {week:1, cat:'spell', type:'text', q:'Escribe la pronunciación aproximada de esta letra', big:'E', a:['i','ii','ee'], why:'E se dice "i" /iː/.', pron:true},
  {week:1, cat:'spell', type:'text', q:'Escribe la pronunciación aproximada de esta letra', big:'A', a:['ei','ey','eei'], why:'A se dice "éi" /eɪ/.', pron:true},
  {week:1, cat:'spell', type:'text', q:'Escribe la pronunciación aproximada de esta letra', big:'U', a:['iu','yu','you','iuu','yuu'], why:'U se dice "iú" /juː/.', pron:true},
  {week:1, cat:'spell', type:'listen', q:'Escucha (o lee) el deletreo y escribe la palabra', word:'BRIDGE', a:['bridge'], why:'bi · ar · ái · di · yi · i = BRIDGE (puente).'},
  {week:1, cat:'spell', type:'listen', q:'Escucha (o lee) el deletreo y escribe la palabra', word:'EMBASSY', a:['embassy'], why:'i · em · bi · éi · double es · uái = EMBASSY (embajada).'},
  {week:1, cat:'spell', type:'listen', q:'Escucha (o lee) el deletreo y escribe la palabra', word:'ISLAND', a:['island'], why:'ái · es · el · éi · en · di = ISLAND (isla).'},
] satisfies Question[];
