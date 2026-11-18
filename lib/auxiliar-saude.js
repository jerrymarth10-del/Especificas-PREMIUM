const fs = require('node:fs');
const path = require('node:path');
const { scrypt, timingSafeEqual } = require('node:crypto');
const title = 'Auxiliar de Serviços de Saúde';
const area = 'auxiliarservicossaude';
const lessons = [
  ["Princípios do SUS", "PzVxQkNyqLs", "seriesus"],
  ["Lei 8.080/1990 • Lei Orgânica da Saúde", "MQ4MspYr5qg", "Aprova Concursos"],
  ["Lei 8.142/1990 • Revisão para concursos", "8H6dhR0lBS8", "Professor Alê"],
  ["Política Nacional de Atenção Básica", "G7idwHauTlQ", "ACS em Foco"],
  ["Educação em saúde", "Z4Scgzahr7s", "Gustavo Almeida Camargo"],
  ["Organização do Sistema Nacional de Vigilância Sanitária", "mHqEcokB2hI", "Hospital Moinhos de Vento"],
  ["Ética no serviço público e atendimento ao cidadão", "lJxXQb7t8PQ", "Concurseiro Digital"],
  ["Biossegurança • Precauções padrão e por via de transmissão", "iXiTiuGgodE", "Prof Fernanda Franca"],
  ["Esterilização de materiais • Exemplo em odontologia", "2jjPNKrfQ0I", "Instituto de Vigilância Sanitária - IVISA-Rio"],
  ["Gerenciamento de resíduos de serviços de saúde", "txWcHKTAkl0", "OPÇÃO ENFERMAGEM - Enfermeira Silvania Pimenta"],
  ["Noções básicas de primeiros socorros", "1MtKw-uP1NM", "PortalEducacao"],
  ["Lei 8.080/1990 • Questões comentadas", "dENfmLWT0iY", "Professor Alê"],
  ["Atenção básica • Questões sobre a PNAB", "lv3O6FVonYQ", "ACS em Foco"],
  ["Qualidade no atendimento ao público", "LsrdGPCl_eU", "Robson Dias"],
  ["Atendimento ao público • Questões de concursos", "IdkvBSyUFcg", "Prof Greicy Francieli"],
  ["Acolhimento no SUS • Diferentes práticas, parte 1", "vatQtrCk_aU", "Núcleo de Comunicação SUS Campinas"],
  ["Limpeza hospitalar • Áreas críticas, semicríticas e não críticas", "fq99mnMP4lo", "Curso Ricardo Dias"],
  ["Desinfecção hospitalar • Limpeza concorrente e terminal", "J5ltYOY0qjM", "Hygibras Produtos de Higiene e Limpeza"],
  ["Técnica de higienização simples das mãos", "BzjT60r65ds", "MELHOR DA ENFERMAGEM"],
  ["Os cinco momentos para higienizar as mãos", "0bgt4DR7OUo", "Hospital Nossa Senhora das Graças"],
  ["Gestão da higiene hospitalar e dos resíduos", "WF1y56gOayk", "Instituto CCIH +"],
  ["Resíduos de serviços de saúde • RDC 222/2018", "zal7omTcVP0", "Farmatop Concursos"],
  ["Descarte de perfurocortantes", "7pz9ZUjyeYA", "Canal Profissional (SMS-SP)"],
  ["NR-32 • Segurança e saúde no trabalho em serviços de saúde", "iC4X_ZBXPck", "Marcio Guadalupe - Segurança do Trabalho"],
  ["EPIs • Paramentação e desparamentação", "n79i70plEY8", "IMEPAC Centro Universitário"],
  ["Primeiros socorros em caso de convulsão", "tyqDX7hkxt0", "CISSUL SAMU"],
  ["Lei 8.080/1990 • Competências de cada esfera de governo", "nWZ-wvLt7EY", "Aprova Concursos"],
  ["SUS • Atribuições comuns da União, estados e municípios", "CkQSo2_nxJE", "Professor Alê"],
  ["Introdução à vigilância em saúde", "JOZqBpPOtjY", "ImpulsoGov"],
  ["Promoção, prevenção e proteção em saúde", "Dh1ghttNWKw", "Educação em Saúde - Prof. Bruno Utzeri"]
];
const exams = [
  ['Agente de Saúde • Dores do Indaiá/MG, 2021', 'agente-de-saude-prefeitura-dores-do-indaia-mg-ibgp-2021', 'Gabarito definitivo'],
  ['Auxiliar de Saúde Bucal • São João del-Rei/MG, 2021', 'auxiliar-de-saude-bucal-prefeitura-sao-joao-del-rei-mg-ibgp-2021', 'Gabarito pós-recursos'],
  ['Auxiliar de Saúde Bucal • Andradas/MG, 2017', 'auxiliar-de-saude-bucal-prefeitura-andradas-mg-ibgp-2017', 'Gabarito'],
  ['Agente Comunitário de Saúde • Andradas/MG, 2017', 'agente-comunitario-de-saude-prefeitura-andradas-mg-ibgp-2017', 'Gabarito']
];
function contents() {
  const buttons = lessons.map(([name, video, channel], index) => {
    const watch = 'watch?v=' + video;
    return `<button class="lesson-item" type="button" data-area="${area}" data-title="${name}" data-note="${channel}" data-embed="https://www.youtube.com/embed/${video}" data-yt="https://www.youtube.com/${watch}"><span class="lesson-mark">${index + 1}</span><span class="lesson-text"><strong>${name}</strong><small>${channel}</small></span><span class="lesson-status" id="status-${area}-${index}">Livre</span></button>`;
  }).join('');
  const links = exams.map(([name, slug, key]) => `<a class="pdf-item" target="_blank" rel="noopener" href="https://www.pciconcursos.com.br/provas/download/${slug}"><span class="pdf-mark">PCI</span><span class="lesson-text"><strong>${name}</strong><small>Prova + ${key.toLowerCase()} • Abrir no PCI</small></span></a>`).join('');
  return `<div class="area-top"><div class="area-head"><div><span class="mini-tag">SEMUSA Porto Velho • IBGP • Cargo 240</span><h2>${title}</h2></div></div></div>
  <div class="area-grid"><div class="player-box"><div class="box-head"><strong>Videoaulas</strong></div>
  <div class="video-wrap"><iframe id="player-${area}" src="https://www.youtube.com/embed/${lessons[0][1]}" title="Videoaula de Auxiliar de Serviços de Saúde" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe></div>
  <div class="player-meta"><div><strong id="title-${area}">${lessons[0][0]}</strong><small id="note-${area}">${lessons[0][2]}</small></div><a class="yt-link" id="link-${area}" href="https://www.youtube.com/watch?v=${lessons[0][1]}" target="_blank" rel="noopener">Ver no YouTube</a></div>
  <div class="module-progress"><div class="progress-top"><strong>Progresso do bloco</strong><span id="progress-text-${area}"></span></div><div class="progress-bar"><div class="progress-fill" id="progress-fill-${area}"></div></div></div>
  <div class="continue-wrap"><button class="continue-btn" onclick="continueFromLast('${area}')">Continuar de onde parei</button></div></div>
  <div class="list-box"><div class="box-head"><strong>Aulas do cargo</strong><span>${lessons.length} aulas</span></div><div class="scroll-list">${buttons}</div></div>
  <div class="list-box"><div class="box-head"><strong>Provas anteriores IBGP</strong></div><p>Treino complementar com cargos relacionados. Na página de cada concurso, abra a prova e confira o gabarito correspondente.</p><div class="scroll-list">${links}</div></div></div>`;
}

function register() {
  const id = 'auxiliarservicossaude';
  const config = { title: 'Auxiliar de Serviços de Saúde', sectionId: 'area-' + id, password: true, storageKey: 'jr_especifica_' + id };
  areaConfig[id] = config;
  const submit = window.submitGate;
  window.submitGate = async function () {
    if (currentArea !== id) return submit();
    const password = areaPassword.value.trim();
    try {
      const response = await fetch('/api/access?manual=' + id, {method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify({password})});
      if (!response.ok) throw new Error(response.status === 401 ? 'Senha incorreta.' : 'Não foi possível abrir o bloco. Tente novamente.');
      const data = await response.json();
      if (currentArea !== id || areaPassword.value.trim() !== password) return;
      document.getElementById(config.sectionId).innerHTML = data.content;
      refreshAreaProgress(id);
      config.password = password;
      try { submit(); } finally { config.password = true; }
    } catch (error) {
      if (currentArea !== id) return;
      gateError.textContent = error.message;
      gateError.style.display = 'block';
    }
  };
  if (new URLSearchParams(location.search).get('area') === id) openGate(id);
}

function appendAuxiliar(html) {
  const grid = html.indexOf('<div class="cards">');
  const end = html.indexOf('</section>', grid);
  const last = html.lastIndexOf('</article>', end);
  if (grid < 0 || last < grid) throw new Error('Grade de áreas não encontrada');
  const art = fs.readFileSync(path.join(__dirname, 'auxiliar-saude-card.jpg')).toString('base64');
  const card = `<article class="card jr-catalog-card jr-approved-art-card" data-jr-card="${area}"><img src="data:image/jpeg;base64,${art}" alt="${title} • SEMUSA Porto Velho" width="640" height="960" loading="lazy"><div class="card-body"><h3>${title}</h3><button type="button" class="card-btn" onclick="openGate('${area}')">Acessar</button></div></article>`;
  const position = last + '</article>'.length;
  return (html.slice(0, position) + card + html.slice(position))
    .replace('<footer class="footer">', `<section class="area" id="area-${area}"></section><footer class="footer">`)
    .replace('</body>', () => `<script>(${register.toString()})();</script></body>`);
}

async function unlockAuxiliar(req, res) {
  const candidate = req.body?.password;
  if (typeof candidate !== 'string' || !candidate || candidate.length > 128) return res.status(401).json({ok:false});
  const derived = await new Promise((resolve, reject) => scrypt(candidate, 'ebb8d3d56b15269f95d5657f3c03af24', 32, (error, key) => error ? reject(error) : resolve(key)));
  if (!timingSafeEqual(derived, Buffer.from('720a69fa19bd0c5ffbbaf3ab977eb220706938a22038f8ab50c0da89a48f5477', 'hex'))) return res.status(401).json({ok:false});
  return res.status(200).json({content:contents()});
}
module.exports = {appendAuxiliar, unlockAuxiliar};
