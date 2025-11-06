const { letterCount, areAnagrams } = require('./words');

describe('letterCount', () => {
  test('cat → {c:1,a:1,t:1}', () => {
    expect(letterCount('cat')).toEqual({ c: 1, a: 1, t: 1 });
  });

  test('better → {b:1,e:2,t:2,r:1}', () => {
    expect(letterCount('better')).toEqual({ b: 1, e: 2, t: 2, r: 1 });
  });

  test('ignorerer case og ikke-bogstaver', () => {
    expect(letterCount('C a-t!')).toEqual({ c: 1, a: 1, t: 1 });
  });

  test('tom streng → tomt objekt', () => {
    expect(letterCount('')).toEqual({});
  });

  test('virker med unicode-bogstaver (fx Å/å)', () => {
    expect(letterCount('Åå')).toEqual({ å: 2 });
  });
});

describe('areAnagrams', () => {
  test('god vs dog → true', () => {
    expect(areAnagrams('god', 'dog')).toBe(true);
  });

  test('car vs cat → false', () => {
    expect(areAnagrams('car', 'cat')).toBe(false);
  });

  test('ignorerer mellemrum/tegn og case', () => {
    expect(areAnagrams('Debit Card', 'Bad Credit!')).toBe(true);
  });

  test('virker med unicode (år vs rå) → true', () => {
    expect(areAnagrams('År', 'rå')).toBe(true);
  });

  test('kanttilfælde: tomme strenge', () => {
    expect(areAnagrams('', '')).toBe(true); // to tomme “matcher”
  });
});
