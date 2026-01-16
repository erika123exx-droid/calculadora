const money = v => v.toLocaleString("pt-BR");

function calcMuni(){
  const d=+descMuni.value;
  const f=fuzil.value*290;
  const s=sub.value*250;
  const p=pistola.value*150;
  tf.innerText=money(f);
  ts.innerText=money(s);
  tp.innerText=money(p);
  tm.innerText=money((f+s+p)*d);
  cobre.innerText=((f+s+p)/100).toFixed(2);
  aluminio.innerText=((f+s+p)/120).toFixed(2);
  polvora.innerText=((f+s+p)/80).toFixed(2);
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
