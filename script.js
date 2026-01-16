const money = v => v.toLocaleString("pt-BR");

const money = v => v.toLocaleString("pt-BR");

function calcMuni(){
  const d = +descMuni.value;

  const qF = +fuzil.value || 0;
  const qS = +sub.value || 0;
  const qP = +pistola.value || 0;

  // VALORES EM DINHEIRO
  const f = qF * 290;
  const s = qS * 250;
  const p = qP * 150;

  tf.innerText = money(f);
  ts.innerText = money(s);
  tp.innerText = money(p);
  tm.innerText = money((f + s + p) * d);

  // RECURSOS (SEM DESCONTO)
  const totalCobre =
    (qF * 30) +
    (qS * 15) +
    (qP * 15);

  const totalAluminio =
    (qF * 30) +
    (qS * 15);

  const totalPolvora =
    (qF * 8) +
    (qS * 5) +
    (qP * 3);

  cobre.innerText = totalCobre;
  aluminio.innerText = totalAluminio;
  polvora.innerText = totalPolvora;
}


function calcTec(){
  const q=tec9.value*105000*(+descTec.value);
  tt.innerText=money(q);
  tcobre.innerText=tec9.value*10;
  taluminio.innerText=tec9.value*8;
  tplastico.innerText=tec9.value*6;
  tvidro.innerText=tec9.value*5;
  tborracha.innerText=tec9.value*4;
  teng.innerText=tec9.value*3;
  tpeca.innerText=tec9.value*2;
  tcorpo.innerText=tec9.value*1;
}

function calcProd(){
  const d=+descProd.value;
  const m=meta.value*350;
  const c=coca.value*350;
  const pc=pcoca.value*390;
  const pca=pcann.value*455;
  const s=seringa.value*1500;
  tm1.innerText=money(m);
  tc1.innerText=money(c);
  tp1.innerText=money(pc);
  tpc1.innerText=money(pca);
  ts1.innerText=money(s);
  tprod.innerText=money((m+c+pc+pca+s)*d);
}

function reset(){location.reload()}
