document.addEventListener('DOMContentLoaded', () => {
  const tipoLoteriaSelect = document.getElementById('tipo-loteria');
  const qtdSimplesInput = document.getElementById('quantidade-numeros-simples');
  const qtdPorJogoInput = document.getElementById('quantidade-por-jogo');
  const qtdJogosInput = document.getElementById('quantidade-jogos');
  const btnGerarSimples = document.getElementById('btn-gerar-simples');
  const btnGerarBolao = document.getElementById('btn-gerar-bolao');
  const btnAlternar = document.getElementById('btn-alternar-modo-aposta');
  const btnCopiar = document.getElementById('btn-copiar');
  const btnSurpresinha = document.getElementById('btn-surpresinha');
  const opcoesBolaoWrap = document.getElementById('qtd-bolao-wrap');
  const numerosSorteadosDiv = document.getElementById('numeros-sorteados');
  const timemaniaControl = document.getElementById('timemania-control');
  const timemaniaTimeSelect = document.getElementById('timemania-time');
  const diadesorteControl = document.getElementById('diadesorte-control');
  const diadesorteMesSelect = document.getElementById('diadesorte-mes');
  const infoFixo = document.getElementById('info-fixo');
  let modoBolao=false, ultimoResultado='';

  const loterias={
    megasena:{min:6,max:15,limite:60,nome:'Mega-Sena',tipo:'normal'},
    quina:{min:5,max:15,limite:80,nome:'Quina',tipo:'normal'},
    lotofacil:{min:15,max:20,limite:25,nome:'Lotofácil',tipo:'normal'},
    milionaria:{min:6,max:6,limite:50,nome:'+Milionária',tipo:'milionaria'},
    duplasena:{min:6,max:15,limite:50,nome:'Dupla Sena',tipo:'normal'},
    lotomania:{min:50,max:50,limite:100,nome:'Lotomania',tipo:'fixo'},
    timemania:{min:10,max:10,limite:80,nome:'Timemania',tipo:'timemania'},
    diadesorte:{min:7,max:15,limite:31,nome:'Dia de Sorte',tipo:'diadesorte'},
    supersete:{min:7,max:7,limite:10,nome:'Super Sete',tipo:'supersete'},
    loteca:{min:14,max:14,limite:3,nome:'Loteca',tipo:'loteca'}
  };

  const timemaniaTimes=[
    "ABC","Altos","América MG","América RN","Aparecidense","Athletico-PR","Atlético AC","Atlético CE",
    "Atlético GO","Atlético-MG","Avaí","Bahia","Boa Esporte","Boavista","Botafogo PB","Botafogo RJ",
    "Botafogo SP","Bragantino","Brasil de Pelotas","Brasiliense","Brusque","Campinense","Caxias","Ceará",
    "Chapecoense","Cianorte","Confiança","Corinthians","Coritiba","CRB","Criciúma","Cruzeiro","CSA","Cuiabá",
    "Ferroviária","Ferroviário","Figueirense","Flamengo","Floresta","Fluminense","Fortaleza","Goiás","Grêmio",
    "Guarani","Imperatriz","Internacional","Ituano","Jacuipense","Joinville","Juazeirense","Juventude","Londrina",
    "Luverdense","Manaus","Mirassol","Moto Club","Náutico","Novorizontino","Oeste","Operário","Palmeiras",
    "Paraná","Paysandu","Ponte Preta","Remo","Sampaio Corrêa","Santa Cruz","Santos","São Bento","São José",
    "São Paulo","São Raimundo","Sport Recife","Tombense","Treze","Vasco","Vila Nova","Vitória","Volta Redonda",
    "Ypiranga"
  ];

  function popularTimes(){
    timemaniaTimeSelect.innerHTML='<option value="">Aleatório</option>';
    timemaniaTimes.forEach(t=>{
      const opt=document.createElement('option'); opt.value=t; opt.textContent=t;
      timemaniaTimeSelect.appendChild(opt);
    });
  }
  popularTimes();

  function gerarNumeros(qtd,min,max){
    const set=new Set();
    while(set.size<qtd)set.add(Math.floor(Math.random()*(max-min+1))+min);
    return Array.from(set).sort((a,b)=>a-b);
  }
  function gerarMesDaSorteAleatorio(){return ["Janeiro","Fevereiro","Março","Abril","Maio","Junho","Julho","Agosto","Setembro","Outubro","Novembro","Dezembro"][Math.floor(Math.random()*12)];}
  function gerarTimeAleatorio(){return timemaniaTimes[Math.floor(Math.random()*timemaniaTimes.length)];}

  function atualizarControles(){
    const tipo=tipoLoteriaSelect.value,l=loterias[tipo];if(!l)return;
    timemaniaControl.style.display='none'; diadesorteControl.style.display='none'; infoFixo.style.display='none';
    if(modoBolao){opcoesBolaoWrap.style.display='block';btnGerarBolao.style.display='inline-block';btnGerarSimples.style.display='none';}
    else{opcoesBolaoWrap.style.display='none';btnGerarBolao.style.display='none';btnGerarSimples.style.display='inline-block';}

    switch(l.tipo){
      case'fixo':qtdSimplesInput.value=l.min;qtdPorJogoInput.value=l.min;qtdSimplesInput.disabled=true;qtdPorJogoInput.disabled=true;
        infoFixo.style.display='block';infoFixo.textContent=`${l.nome} exige seleção fixa de ${l.min} dezenas (1–${l.limite})`;break;
      case'timemania':qtdSimplesInput.value=l.min;qtdPorJogoInput.value=l.min;qtdSimplesInput.disabled=true;qtdPorJogoInput.disabled=true;timemaniaControl.style.display='block';
        infoFixo.style.display='block';infoFixo.textContent='Timemania: escolha 10 números (1–80) e selecione um Time do Coração (ou deixe Aleatório)';break;
      case'supersete':qtdSimplesInput.value=7;qtdPorJogoInput.value=7;qtdSimplesInput.disabled=true;qtdPorJogoInput.disabled=true;
        infoFixo.style.display='block';infoFixo.textContent='Super Sete: 7 colunas independentes (0 a 9)';break;
      case'loteca':qtdSimplesInput.value=14;qtdPorJogoInput.value=14;qtdSimplesInput.disabled=true;qtdPorJogoInput.disabled=true;
        infoFixo.style.display='block';infoFixo.textContent='Loteca: 14 partidas — escolha palpites 1 / X / 2 (ou deixe aleatório)';break;
      case'diadesorte':qtdSimplesInput.disabled=false;qtdPorJogoInput.disabled=false;diadesorteControl.style.display='block';break;
      case'milionaria':qtdSimplesInput.value=6;qtdPorJogoInput.value=6;qtdSimplesInput.disabled=true;qtdPorJogoInput.disabled=true;
        infoFixo.style.display='block';infoFixo.textContent='+Milionária: 6 dezenas (1–50) + 2 trevos';break;
      default:qtdSimplesInput.disabled=false;qtdPorJogoInput.disabled=false;
    }
    qtdSimplesInput.min=l.min;qtdSimplesInput.max=l.max;qtdPorJogoInput.min=l.min;qtdPorJogoInput.max=l.max;
  }

  function exibirNumeros(lista,nome,tipo,lot){
    numerosSorteadosDiv.innerHTML='';const h3=document.createElement('h3');
    h3.textContent=tipo==='bolao'?`Bolão ${nome} (${lista.length} jogos)`:`${nome} — Aposta Simples`;numerosSorteadosDiv.appendChild(h3);
    let texto=''+h3.textContent+'\n';
    lista.forEach((jogo,idx)=>{
      const div=document.createElement('div');div.classList.add('jogo-loteria');
      if(tipo==='bolao'){const p=document.createElement('p');p.textContent=`Jogo ${idx+1}:`;div.appendChild(p);}
      if(lot==='supersete'){jogo.forEach((v,i)=>{const span=document.createElement('span');span.className='numero supersete';span.textContent=`C${i+1}:${v}`;div.appendChild(span);});texto+=`Jogo ${idx+1}: ${jogo.join('-')}\n`;}
      else if(lot==='loteca'){jogo.forEach(palpite=>{const span=document.createElement('span');span.className='numero loteca';span.textContent=palpite;div.appendChild(span);});texto+=`Jogo ${idx+1}: ${jogo.join(' ')}\n`;}
      else if(lot==='milionaria'&&jogo.dezenas){jogo.dezenas.forEach(n=>{const span=document.createElement('span');span.className='numero milionaria';span.textContent=n.toString().padStart(2,'0');div.appendChild(span);});
        if(jogo.trevos){const p=document.createElement('p');p.className='extra-info';p.innerHTML='<strong>Trevos:</strong> '+jogo.trevos.join(', ');div.appendChild(p);}
        texto+=`Jogo ${idx+1}: ${jogo.dezenas.join(', ')} Trevos: ${jogo.trevos.join(', ')}\n`;}
      else{jogo.forEach(n=>{const span=document.createElement('span');span.className='numero '+lot;span.textContent=(typeof n==='number')?n.toString().padStart(2,'0'):n;div.appendChild(span);});
        if(jogo.extra){const p=document.createElement('p');p.className='extra-info';p.innerHTML=(lot==='timemania'?'<strong>Time do Coração:</strong> ':'<strong>Mês da Sorte:</strong> ')+jogo.extra;div.appendChild(p);texto+=`Jogo ${idx+1}: ${jogo.join(', ')} — ${jogo.extra}\n`;}
        else texto+=`Jogo ${idx+1}: ${jogo.join(', ')}\n`;
      }
      numerosSorteadosDiv.appendChild(div);
    });
    ultimoResultado=texto.trim();btnCopiar.style.display='inline-block';btnCopiar.onclick=()=>{navigator.clipboard.writeText(ultimoResultado).then(()=>alert('Resultados copiados!')).catch(()=>alert('Não foi possível copiar.'));};
  }

  function gerarApostaSimples(tipo){
    const l=loterias[tipo];if(!l)return null;
    if(l.tipo==='supersete')return Array.from({length:7},()=>Math.floor(Math.random()*10));
    if(l.tipo==='loteca')return Array.from({length:14},()=>["1","X","2"][Math.floor(Math.random()*3)]);
    if(l.tipo==='fixo'&&tipo==='lotomania')return gerarNumeros(50,1,100);
    if(l.tipo==='timemania'){const dezenas=gerarNumeros(10,1,80);dezenas.extra=timemaniaTimeSelect.value||gerarTimeAleatorio();return dezenas;}
    if(l.tipo==='diadesorte'){let qtd=parseInt(qtdSimplesInput.value,10);if(isNaN(qtd)||qtd<l.min||qtd>l.max)qtd=l.min;const d=gerarNumeros(qtd,1,31);d.extra=diadesorteMesSelect.value||gerarMesDaSorteAleatorio();return d;}
    if(l.tipo==='milionaria'){const d=gerarNumeros(6,1,50);const t=new Set();while(t.size<2)t.add(Math.floor(Math.random()*6)+1);return{dezenas:d,trevos:Array.from(t)};}
    let qtd=parseInt(qtdSimplesInput.value,10);if(isNaN(qtd)||qtd<l.min||qtd>l.max)qtd=l.min;return gerarNumeros(qtd,1,l.limite);
  }

  function gerarBolao(tipo){
    const l=loterias[tipo];if(!l)return null;
    let qtdJ=parseInt(qtdJogosInput.value,10);if(isNaN(qtdJ)||qtdJ<2)qtdJ=2;
    const jogos=[];
    for(let i=0;i<qtdJ;i++){
      if(l.tipo==='supersete')jogos.push(Array.from({length:7},()=>Math.floor(Math.random()*10)));
      else if(l.tipo==='loteca')jogos.push(Array.from({length:14},()=>["1","X","2"][Math.floor(Math.random()*3)]));
      else if(l.tipo==='fixo'&&tipo==='lotomania')jogos.push(gerarNumeros(50,1,100));
      else if(l.tipo==='timemania'){const d=gerarNumeros(10,1,80);d.extra=timemaniaTimeSelect.value||gerarTimeAleatorio();jogos.push(d);}
      else if(l.tipo==='diadesorte'){let qtd=parseInt(qtdPorJogoInput.value,10);if(isNaN(qtd)||qtd<l.min||qtd>l.max)qtd=l.min;const d=gerarNumeros(qtd,1,31);d.extra=diadesorteMesSelect.value||gerarMesDaSorteAleatorio();jogos.push(d);}
      else if(l.tipo==='milionaria'){const d=gerarNumeros(6,1,50);const t=new Set();while(t.size<2)t.add(Math.floor(Math.random()*6)+1);jogos.push({dezenas:d,trevos:Array.from(t)});}
      else{let qtd=parseInt(qtdPorJogoInput.value,10);if(isNaN(qtd)||qtd<l.min||qtd>l.max)qtd=l.min;jogos.push(gerarNumeros(qtd,1,l.limite));}
    }
    return jogos;
  }

  tipoLoteriaSelect.addEventListener('change', atualizarControles);
  btnAlternar.addEventListener('click',()=>{modoBolao=!modoBolao;btnAlternar.textContent=modoBolao?'Alterar para Aposta Simples':'Alterar para Bolão';atualizarControles();});
  btnGerarSimples.addEventListener('click',()=>{const jogo=gerarApostaSimples(tipoLoteriaSelect.value);if(!jogo){numerosSorteadosDiv.innerHTML='<p>Erro ao gerar a aposta.</p>';return;}exibirNumeros([jogo],loterias[tipoLoteriaSelect.value].nome,'simples',tipoLoteriaSelect.value);});
  btnGerarBolao.addEventListener('click',()=>{const jogos=gerarBolao(tipoLoteriaSelect.value);if(!jogos){numerosSorteadosDiv.innerHTML='<p>Informe uma quantidade válida de jogos (>=2).</p>';return;}exibirNumeros(jogos,loterias[tipoLoteriaSelect.value].nome,'bolao',tipoLoteriaSelect.value);});
  btnSurpresinha.addEventListener('click',()=>{modoBolao?btnGerarBolao.click():btnGerarSimples.click();});
  atualizarControles();
});