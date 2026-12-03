/* 진료정보교류 의료기관 등록 폼 유효성 규칙 (등록폼_명세 v1, R1~R5) */
(function (root) {
  'use strict';

  var FIELDS = ['기관ID', '의료기관명', '주소', '우편번호', '등록일자'];

  var RULES = [
    { id: 'R1', field: '기관ID', desc: 'M + 숫자 4자리 (예: M0123)',
      test: function (v) { return /^M\d{4}$/.test(v); } },
    { id: 'R2', field: '의료기관명', desc: '비어 있지 않음',
      test: function (v) { return v.trim().length > 0; } },
    { id: 'R3', field: '주소', desc: '비어 있지 않음',
      test: function (v) { return v.trim().length > 0; } },
    { id: 'R4', field: '우편번호', desc: '숫자 5자리 (예: 30113)',
      test: function (v) { return /^\d{5}$/.test(v); } },
    { id: 'R5', field: '등록일자', desc: 'YYYY-MM-DD 형식의 실제 존재하는 날짜',
      test: function (v) {
        var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(v);
        if (!m) return false;
        var y = +m[1], mo = +m[2], d = +m[3];
        if (mo < 1 || mo > 12 || d < 1) return false;
        var dim = [31, (y % 4 === 0 && y % 100 !== 0) || y % 400 === 0 ? 29 : 28,
          31, 30, 31, 30, 31, 31, 30, 31, 30, 31][mo - 1];
        return d <= dim;
      } }
  ];

  /* record: {기관ID:..., ...} → {ok, results:[{id, field, desc, pass}], violated:[ids]} */
  function validate(record) {
    var results = RULES.map(function (r) {
      var v = record[r.field];
      v = v == null ? '' : String(v);
      return { id: r.id, field: r.field, desc: r.desc, pass: r.test(v) };
    });
    var violated = results.filter(function (x) { return !x.pass; })
      .map(function (x) { return x.id; });
    return { ok: violated.length === 0, results: results, violated: violated };
  }

  var api = { FIELDS: FIELDS, RULES: RULES, validate: validate };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.FormRules = api;
})(this);
