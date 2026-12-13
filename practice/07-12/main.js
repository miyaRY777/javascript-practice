// 練習問題セット：レクチャー7〜12（変数・配列・オブジェクト）
// 4つの関数を自分の手で書いて、`node main.js` で確認しよう。

// Q1 基本確認：名前と年齢から「○○さんは△△歳です」を返す
function introduce(name, age) {
  // ここに書く
  return `${name}さんは${age}歳です`;
}

// Q2 基本確認：配列の先頭と末尾を並べた新しい配列を返す
function firstAndLast(array) {
  // ここに書く
  return [array[0], array[array.length - 1]];
}

// Q3 応用：ユーザーオブジェクトから「名前（年齢歳）」を返す
function formatUser(user) {
  // ここに書く
  return `${user.name}（${user.age}歳）`
}

// Q4 バグ探し：2番目の商品名を返すように直す
function secondItemName(items) {
  return items[1].name;
}

// ---- ここから下はチェック用。書き換えないこと ----
let ngCount = 0;
function check(label, actual, expected) {
  const ok = JSON.stringify(actual) === JSON.stringify(expected);
  if (!ok) ngCount++;
  console.log(`${ok ? "OK" : "NG"} ${label}: ${JSON.stringify(actual)}（期待: ${JSON.stringify(expected)}）`);
}

check("Q1-1", introduce("宮本", 29), "宮本さんは29歳です");
check("Q1-2", introduce("佐藤", 35), "佐藤さんは35歳です");
check("Q2-1", firstAndLast([10, 20, 30]), [10, 30]);
check("Q2-2", firstAndLast(["a", "b", "c", "d"]), ["a", "d"]);
check("Q3-1", formatUser({ name: "宮本", age: 29 }), "宮本（29歳）");
check("Q3-2", formatUser({ name: "佐藤", age: 35 }), "佐藤（35歳）");

const items = [
  { name: "りんご", price: 150 },
  { name: "みかん", price: 80 },
  { name: "バナナ", price: 120 },
];
check("Q4", secondItemName(items), "みかん");

console.log(ngCount === 0 ? "\n全チェックOK！" : `\nNGが${ngCount}件あります`);
