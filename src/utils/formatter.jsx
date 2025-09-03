// English number words
const enOnes = [
  'zero','one','two','three','four','five','six','seven','eight','nine',
  'ten','eleven','twelve','thirteen','fourteen','fifteen','sixteen','seventeen','eighteen','nineteen'
];
const enTens = ['', '', 'twenty','thirty','forty','fifty','sixty','seventy','eighty','ninety'];

// Ukrainian number words
const ukOnes = [
  'нуль','один','два','три','чотири','п’ять','шість','сiм','вiсiм','дев’ять',
  'десять','одинадцять','дванадцять','тринадцять','чотирнадцять','п’ятнадцять','шістнадцять','сімнадцять','вісімнадцять','дев’ятнадцять'
];
const ukTens = ['', '', 'двадцять','тридцять','сорок','п’ятдесят','шістдесят','сімдесят','вісімдесят','дев’яносто'];

export function numberToWords(num, lang = 'en') {
  if (lang === 'en') {
    if (num < 20) return enOnes[num];
    const tens = Math.floor(num / 10);
    const ones = num % 10;
    return ones === 0 ? enTens[tens] : `${enTens[tens]}-${enOnes[ones]}`;
  }
  if (lang === 'uk') {
    if (num < 20) return ukOnes[num];
    const tens = Math.floor(num / 10);
    const ones = num % 10;
    return ones === 0 ? ukTens[tens] : `${ukTens[tens]} ${ukOnes[ones]}`;
  }
  return String(num);
}

export function operationToWord(op, format = 'sign') {
  const map = {
    '+': { sign: '+', en: 'plus', uk: 'плюс' },
    '-': { sign: '−', en: 'minus', uk: 'мінус' }
  };
  return map[op][format] || map[op].sign;
}
