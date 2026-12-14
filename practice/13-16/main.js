// 練習問題セット：レクチャー13〜16（演算子・if文）
// 4つの関数を自分の手で書いて、`node main.js` で確認しよう。

// Q1 基本確認：価格×個数に消費税10%を加えた税込金額を返す
function totalWithTax(price, count) {
  // ここに書く
  const total = price * count
  return total * 1.1
}

// Q2 応用：点数から評価（A/B/C）を返す
function grade(score) {
  // ここに書く
  if (score >= 80) {
    return `A`
  } else if (score >= 60) {
    return `B`
  } else {
    return `C`
  }
}

// Q3 応用：18歳未満または会員なら true を返す
function canDiscount(age, isMember) {
  // ここに書く
  return age < 18 || isMember;
}

// Q4 バグ探し：パスワードが "1234" と一致したときだけ true を返すように直す
function checkPassword(input) {
  if (input === "1234") {
    return true;
  }
  return false;
}

// ---- ここから下はチェック用。書き換えないこと ----
let ngCount = 0;
function check(label, actual, expected) {
  const ok = JSON.stringify(actual) === JSON.stringify(expected);
  if (!ok) ngCount++;
  console.log(`${ok ? "OK" : "NG"} ${label}: ${JSON.stringify(actual)}（期待: ${JSON.stringify(expected)}）`);
}

check("Q1-1", totalWithTax(1000, 2), 2200);
check("Q1-2", totalWithTax(300, 4), 1320);
check("Q2-1", grade(85), "A");
check("Q2-2", grade(60), "B");
check("Q2-3", grade(59), "C");
check("Q3-1", canDiscount(15, false), true);
check("Q3-2", canDiscount(30, true), true);
check("Q3-3", canDiscount(30, false), false);
check("Q4-1", checkPassword("1234"), true);
check("Q4-2", checkPassword("9999"), false);

console.log(ngCount === 0 ? "\n全チェックOK！" : `\nNGが${ngCount}件あります`);
