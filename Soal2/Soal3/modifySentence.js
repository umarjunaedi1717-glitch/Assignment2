function modifySentence(sentence) {
  let words = sentence.split(" ");

  let result = [];

  for (let word of words) {
    word = word.toUpperCase();

    if (word.length > 4) {
      word = word + "!";
    }

    result.push(word);
  }

  return result;
}

console.log(modifySentence("javascript is awesome"));
