// 練習問題セット：レクチャー17〜18（for文・switch文）
// 4つの関数を自分の手で書いて、`node main.js` で確認しよう。

// Q1 基本確認：for-of文で配列の合計を返す
function sumArray(numbers) {
  // ここに書く
  let sum = 0;
  for (const number of numbers) {
    sum += number
  }
  return sum
}

// Q2 応用：for文で1からnまでの合計を返す
function sumTo(n) {
  // ここに書く
  let sum = 0;
  for (let i = 0; i < n; i++) {
    sum += i + 1
  }
  return sum
}

// Q3 応用：switch文で信号の色から行動を返す
function trafficAction(color) {
  // ここに書く
  switch (color) {
    case 'red':
    return '止まる';

    case 'yellow':
    return '注意する'

    case 'green':
    return '進む';

    default:
      return '不明'
  }
}

// Q4 過去範囲：文字数が3以上の文字列だけを集めて返す
function longWords(words) {
  // ここに書く
  const ary_longWord = [];
  for (const word of words) {
    if (word.length >= 3) {
      ary_longWord.push(word);
    };
  };
  return ary_longWord
};

// ---- ここから下はチェック用。書き換えないこと ----
let ngCount = 0;
function check(label, actual, expected) {
  const ok = JSON.stringify(actual) === JSON.stringify(expected);
  if (!ok) ngCount++;
  console.log(`${ok ? "OK" : "NG"} ${label}: ${JSON.stringify(actual)}（期待: ${JSON.stringify(expected)}）`);
}

check("Q1-1", sumArray([1, 2, 3]), 6);
check("Q1-2", sumArray([10, 20, 30]), 60);
check("Q2-1", sumTo(5), 15);
check("Q2-2", sumTo(10), 55);
check("Q3-1", trafficAction("red"), "止まる");
check("Q3-2", trafficAction("yellow"), "注意する");
check("Q3-3", trafficAction("green"), "進む");
check("Q3-4", trafficAction("blue"), "不明");
check("Q4-1", longWords(["a", "abc", "de", "fghi"]), ["abc", "fghi"]);
check("Q4-2", longWords(["js", "java", "go"]), ["java"]);

console.log(ngCount === 0 ? "\n全チェックOK！" : `\nNGが${ngCount}件あります`);
