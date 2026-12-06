// 평수 계산 — 확인일 2026-12-06
// 1평 = 6자 × 6자, 1자 = 10/33 m (척관법) → 1평 = (60/33)² = 400/121 ㎡ ≈ 3.305785㎡
// 법정 단위는 ㎡(계량에 관한 법률). 평은 관행 단위라 계약서·등기부·건축물대장은 ㎡로 적는다.
var PY = 400 / 121;
function r2(x) { return Math.round(x * 100 + 1e-9) / 100; }
function m2ToPy(m2) { return r2(m2 / PY); }
function pyToM2(py) { return r2(py * PY); }
// 전용률(%) = 전용 ÷ 공급 × 100. 아파트는 보통 70~80%대 (가정, 단지마다 다름)
function fromExclusive(exM2, ratio) { var s = exM2 / (ratio / 100); return { supplyM2: r2(s), supplyPy: m2ToPy(s), exPy: m2ToPy(exM2) }; }
function fromSupplyPy(py, ratio) { var s = py * PY, e = s * ratio / 100; return { supplyM2: r2(s), exM2: r2(e), exPy: m2ToPy(e) }; }

if (typeof module !== 'undefined') module.exports = { m2ToPy: m2ToPy, pyToM2: pyToM2, fromExclusive: fromExclusive, fromSupplyPy: fromSupplyPy };

// 검증: node pyeong.js
if (typeof require !== 'undefined' && require.main === module) {
  var a = require('assert');
  a.strictEqual(pyToM2(1), 3.31);           // 400/121 = 3.3057…
  a.strictEqual(m2ToPy(84), 25.41);         // 84 × 121/400 = 25.41 (전용 84㎡ = 약 25평)
  a.strictEqual(m2ToPy(59), 17.85);         // 59 × 0.3025 = 17.8475
  a.strictEqual(m2ToPy(85), 25.71);         // 국민주택규모 85㎡ (주택법 2조6호)
  a.strictEqual(pyToM2(34), 112.4);         // 34 × 400/121 = 112.396…
  a.strictEqual(m2ToPy(pyToM2(30)), 30);    // 왕복
  // 3.3 어림 오차: 30평을 3.3으로 곱하면 99㎡, 정확값 99.17㎡ → 0.17㎡ 차이
  a.strictEqual(r2(pyToM2(30) - 30 * 3.3), 0.17);
  // 전용 84㎡·전용률 75% → 공급 112㎡ = 33.88평 ("34평형")
  var f = fromExclusive(84, 75); a.strictEqual(f.supplyM2, 112); a.strictEqual(f.supplyPy, 33.88);
  // 34평형·전용률 75% → 공급 112.4㎡, 전용 84.3㎡ = 25.5평
  var g = fromSupplyPy(34, 75); a.strictEqual(g.supplyM2, 112.4); a.strictEqual(g.exM2, 84.3); a.strictEqual(g.exPy, 25.5);
  console.log('ok 평수 검증 통과');
}
