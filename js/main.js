/* ===== Accordion (FAQ + Flow Steps) ===== */
function toggleStep(el) {
  var body = el.nextElementSibling;
  var toggle = el.querySelector('.step-toggle');
  var isOpen = body.classList.contains('open');
  body.classList.toggle('open');
  if (toggle) {
    toggle.textContent = isOpen ? '+' : '-';
  }
}

function toggleFaq(el) {
  var answer = el.nextElementSibling;
  var toggle = el.querySelector('.faq-toggle');
  var isOpen = answer.classList.contains('open');
  answer.classList.toggle('open');
  if (toggle) {
    toggle.textContent = isOpen ? '+' : '-';
  }
}

/* ===== Mobile Menu ===== */
function toggleMenu() {
  var nav = document.querySelector('.site-nav');
  if (nav) {
    nav.classList.toggle('open');
  }
}

/* ===== Diagnosis Flow (Top page only) ===== */
var diagnosisData = {
  q1: {
    question: '何に使いたいですか？',
    options: [
      { label: 'ITツール・ソフト導入', result: 'it-hojo' },
      { label: '機械・ロボット・設備', next: 'q2' },
      { label: '社員の研修・教育', result: 'jinzai' },
      { label: '集客・広告・PR', result: 'shokibo' },
      { label: '新しい事業への挑戦', result: 'shinjigyo' },
      { label: '従業員の賃上げ', result: 'gyomu-kaizen' }
    ]
  },
  q2: {
    question: 'どちらに近いですか？',
    options: [
      { label: '人手不足を解消したい（省力化）', result: 'shoryokuka' },
      { label: '新しい製品やサービスを作りたい', result: 'monodukuri' }
    ]
  }
};

var resultData = {
  'it-hojo': {
    name: 'IT導入補助金',
    desc: '業務ソフトやクラウドサービスの導入費を国が負担してくれる制度です。',
    link: 'it-hojo.html'
  },
  'shoryokuka': {
    name: '省力化補助金',
    desc: '人手不足を解消するためのロボット・IoT機器の導入費を国が支援します。',
    link: 'shoryokuka.html'
  },
  'monodukuri': {
    name: 'ものづくり補助金',
    desc: '新しい製品やサービスを作るための設備投資を国が支援します。',
    link: 'monodukuri.html'
  },
  'jinzai': {
    name: '人材開発支援助成金',
    desc: '社員に研修を受けさせた場合の費用と研修中の給料を国が一部負担します。',
    link: 'jinzai.html'
  },
  'shokibo': {
    name: '小規模事業者持続化補助金',
    desc: '集客・広告・販路開拓にかかる費用を国が2/3負担します。',
    link: 'shokibo.html'
  },
  'shinjigyo': {
    name: '新事業進出補助金',
    desc: '新しい市場や業種に挑戦するための投資を国が支援します。',
    link: 'shinjigyo.html'
  },
  'gyomu-kaizen': {
    name: '業務改善助成金',
    desc: '従業員の賃上げとそのための設備投資をセットで国が支援します。',
    link: 'gyomu-kaizen.html'
  }
};

function startDiagnosis() {
  showQuestion('q1');
}

function showQuestion(qId) {
  var box = document.getElementById('diagnosis');
  if (!box) return;

  var q = diagnosisData[qId];
  var html = '<div class="diagnosis-question">' + q.question + '</div>';
  html += '<div class="diagnosis-options">';
  for (var i = 0; i < q.options.length; i++) {
    var opt = q.options[i];
    if (opt.result) {
      html += '<button onclick="showResult(\'' + opt.result + '\')">' + opt.label + '</button>';
    } else {
      html += '<button onclick="showQuestion(\'' + opt.next + '\')">' + opt.label + '</button>';
    }
  }
  html += '</div>';
  box.innerHTML = html;
}

function showResult(key) {
  var box = document.getElementById('diagnosis');
  if (!box) return;

  var r = resultData[key];
  var html = '<div class="diagnosis-result">';
  html += '<h3>あなたにおすすめ</h3>';
  html += '<p style="font-size:20px;font-weight:700;color:#111827;margin-bottom:8px">' + r.name + '</p>';
  html += '<p>' + r.desc + '</p>';
  html += '<a href="' + r.link + '">詳しく見る →</a>';
  html += '<br><button class="btn-reset" onclick="startDiagnosis()">もう一度やる</button>';
  html += '</div>';
  box.innerHTML = html;
}

/* ===== Page TOC scroll spy ===== */
function initTocSpy() {
  var toc = document.querySelector('.page-toc');
  if (!toc) return;

  var links = toc.querySelectorAll('a');
  if (links.length === 0) return;

  var sections = [];
  for (var i = 0; i < links.length; i++) {
    var href = links[i].getAttribute('href');
    if (href && href.startsWith('#')) {
      var section = document.getElementById(href.slice(1));
      if (section) {
        sections.push({ el: section, link: links[i] });
      }
    }
  }

  if (sections.length === 0) return;

  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        for (var i = 0; i < sections.length; i++) {
          sections[i].link.classList.remove('active');
          if (sections[i].el === entry.target) {
            sections[i].link.classList.add('active');
          }
        }
      }
    });
  }, { rootMargin: '-20% 0px -70% 0px' });

  sections.forEach(function (s) {
    observer.observe(s.el);
  });
}

/* ===== Init ===== */
document.addEventListener('DOMContentLoaded', function () {
  /* Init diagnosis if on top page */
  var diagBox = document.getElementById('diagnosis');
  if (diagBox) {
    startDiagnosis();
  }

  /* Init TOC spy */
  initTocSpy();
});
