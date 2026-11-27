const $=s=>document.querySelector(s),A=$("#app");
const UF={AC:"Rio Branco",AL:"Maceió",AP:"Macapá",AM:"Manaus",BA:"Salvador",CE:"Fortaleza",DF:"Brasília",ES:"Vitória",GO:"Goiânia",MA:"São Luís",MT:"Cuiabá",MS:"Campo Grande",MG:"Belo Horizonte",PA:"Belém",PB:"João Pessoa",PR:"Curitiba",PE:"Recife",PI:"Teresina",RJ:"Rio de Janeiro",RN:"Natal",RS:"Porto Alegre",RO:"Porto Velho",RR:"Boa Vista",SC:"Florianópolis",SP:"São Paulo",SE:"Aracaju",TO:"Palmas"};
const MODOS=[["obrig","Serviço Obrigatório","Você é incorporado como conscrito. Do alistamento ao desligamento, e a decisão de ficar ou ir embora."],["carr","Carreira","Anos de farda: cursos, promoções, transferências e a vida que corre lá fora enquanto você serve."],["real","Realidade","Monte o personagem com a sua situação (renda, família, dívidas). Sem desfazer: o que acontece, fica."],["dif","Vida Difícil","Sem pai, sem mãe, sem ninguém. O quartel é a única casa, não por gosto, mas por falta de escolha."]];
const NM={sa:"Saúde",fa:"Fadiga",mo:"Moral",es:"Estresse",pe:"Pelotão",ds:"Disciplina",fm:"Família",di:"Dinheiro"};
const INV=["fa","es"];
const CQ={prim:["Primeira semana","Você sobreviveu à primeira semana."],treino:["Recruta formado","Concluiu a instrução básica."],ano:["Um ano de farda","Completou 52 semanas."],uniao:["Pelotão unido","Chegou a 80 de laço com o pelotão."],apoio:["Pediu ajuda","Conversou com alguém quando precisou."],novo:["Outro caminho","Alcançou um final especial."],vet:["Veterano","Chegou a 10 anos de serviço."],ajuda:["Quem ajuda","Resistiu a ser duro e ajudou alguém."]};
let G=null,CUR=null,SLOT=1;
const H=s=>s.replace(/[&<>"']/g,c=>"&#"+c.charCodeAt(0)+";");
const clamp=v=>Math.max(0,Math.min(100,v));
const R=h=>{A.innerHTML=h;scrollTo(0,0)};
const save=()=>{if(G)localStorage.setItem("farda_"+SLOT,JSON.stringify(G))};
const cqs=()=>JSON.parse(localStorage.getItem("farda_cq")||"[]");
function unlock(k){const c=cqs();if(c.includes(k))return;c.push(k);localStorage.setItem("farda_cq",JSON.stringify(c));const t=$("#toast");t.textContent="Conquista: "+CQ[k][0];t.style.display="block";setTimeout(()=>t.style.display="none",2800)}
const yr=()=>G.w/52|0;
function rank(){const y=yr();if(y==0)return G.w<8?"Soldado Recruta":(G.w>40&&G.ds>=50?"Cabo":"Soldado");const r=["Cabo","3º Sargento","3º Sargento","2º Sargento","2º Sargento","1º Sargento","1º Sargento","Subtenente","Subtenente","Subtenente"];const i=Math.min(y-1,9);return G.ds<30&&i>0?r[i-1]:r[i]}
function data(){const d=new Date(2027,0,15);d.setDate(d.getDate()+G.w*7);return d.toLocaleDateString("pt-BR",{day:"2-digit",month:"long",year:"numeric"})}
function log(t){G.log.push(`[${data()}] ${t}`)}

// ---------- Ilustrações SVG ----------
const BG={n:["#050d16","#16405e"],d:["#4a7fb0","#b8c58a"],i:["#161a20","#2d333d"],a:["#2a2f4a","#c97b4a"],g:["#0c2410","#2a5a2a"],r:["#2b3a44","#4f6b75"],s:["#2a2118","#4a3a28"],c:["#5a3a1e","#d8a85a"],f:["#1a1210","#7a2a12"]};
const PR={
p:c=>`<circle cy="-32" r="7" fill="${c||"#0a0f0a"}"/><rect x="-8" y="-25" width="16" height="30" rx="4" fill="${c||"#0a0f0a"}"/><path d="M-8 -35a8 6 0 0 1 16 0z" fill="#2f3a22"/>`,
t:c=>`<rect x="-3" y="-20" width="6" height="20" fill="#3b2a14"/><polygon points="0,-70 -22,-14 22,-14" fill="${c||"#0a3a14"}"/>`,
f:()=>`<circle cy="-14" r="36" fill="#f2a33a" opacity=".2"/><polygon points="0,-34 -11,0 11,0" fill="#f2a33a"/><polygon points="0,-20 -5,0 5,0" fill="#f7e08a"/>`,
tn:c=>`<polygon points="0,-42 -36,0 36,0" fill="${c||"#4a5a2e"}"/><polygon points="0,-16 -9,0 9,0" fill="#0a0f0a"/>`,
fl:()=>`<rect x="-2" y="-100" width="4" height="100" fill="#ccc"/><rect x="2" y="-100" width="48" height="30" fill="#2f9e44"/><polygon points="26,-96 46,-85 26,-74 6,-85" fill="#f2c94c"/>`,
h:c=>`<rect x="-30" y="-36" width="60" height="36" fill="${c||"#7a5a3a"}"/><polygon points="-36,-36 0,-62 36,-36" fill="#4a2a1a"/><rect x="-6" y="-22" width="12" height="22" fill="#2a1a10"/><rect x="14" y="-28" width="10" height="10" fill="#f2d27a"/>`,
bs:c=>`<rect x="-45" y="-38" width="90" height="34" rx="5" fill="${c||"#c9a54a"}"/><rect x="-38" y="-32" width="16" height="12" fill="#cfe3ee"/><rect x="-14" y="-32" width="16" height="12" fill="#cfe3ee"/><rect x="10" y="-32" width="16" height="12" fill="#cfe3ee"/><circle cx="-26" cy="-4" r="7" fill="#111"/><circle cx="26" cy="-4" r="7" fill="#111"/>`,
bk:()=>`<rect x="-30" y="-16" width="60" height="5" fill="#6b4a2a"/><rect x="-26" y="-11" width="4" height="11" fill="#6b4a2a"/><rect x="22" y="-11" width="4" height="11" fill="#6b4a2a"/><rect x="-22" y="-24" width="20" height="8" fill="#e8dcc0"/><rect x="2" y="-24" width="20" height="8" fill="#d8cca8"/>`,
bl:()=>`<circle cy="-6" r="6" fill="#f4f4f4"/>`,
gp:()=>`<rect x="-3" y="-44" width="6" height="44" fill="#eee"/><rect x="-3" y="-44" width="30" height="4" fill="#eee"/><rect x="24" y="-44" width="4" height="44" fill="#eee"/>`,
bd:()=>`<rect x="-30" y="-34" width="60" height="5" fill="#8a8a7a"/><rect x="-30" y="-14" width="60" height="5" fill="#8a8a7a"/><rect x="-32" y="-40" width="4" height="40" fill="#555"/><rect x="28" y="-40" width="4" height="40" fill="#555"/>`,
bt:c=>`<path d="M-40 -10h80l-14 16h-52z" fill="${c||"#5a3a1e"}"/>`,
sk:()=>`<circle r="12" fill="#999" opacity=".6"/><circle cx="12" cy="-14" r="16" fill="#888" opacity=".5"/><circle cx="-6" cy="-30" r="20" fill="#777" opacity=".4"/>`,
tr:c=>`<rect x="-40" y="-40" width="52" height="38" fill="${c||"#4a5a2e"}"/><rect x="12" y="-30" width="26" height="28" fill="#3a4a22"/><rect x="18" y="-26" width="14" height="10" fill="#cfe3ee"/><circle cx="-22" cy="-2" r="8" fill="#111"/><circle cx="24" cy="-2" r="8" fill="#111"/>`,
tb:()=>`<rect x="-30" y="-14" width="60" height="5" fill="#6b4a2a"/><rect x="-26" y="-9" width="4" height="9" fill="#6b4a2a"/><rect x="22" y="-9" width="4" height="9" fill="#6b4a2a"/><circle cx="-14" cy="-17" r="5" fill="#ddd"/><circle cy="-17" r="5" fill="#ddd"/><circle cx="14" cy="-17" r="5" fill="#ddd"/>`,
en:()=>`<rect x="-20" y="-28" width="40" height="28" fill="#e8dcc0"/><path d="M-20 -28l20 16 20-16" stroke="#8a7a58" stroke-width="2" fill="none"/>`,
mt:()=>`<polygon points="-200,0 -110,-50 -40,0" fill="#3d4a30" opacity=".8"/><polygon points="-80,0 20,-70 120,0" fill="#4a5a38" opacity=".8"/><polygon points="60,0 150,-45 200,0" fill="#3d4a30" opacity=".8"/>`,
bu:()=>`<rect x="-45" y="-70" width="40" height="70" fill="#0e0e14"/><rect x="0" y="-100" width="44" height="100" fill="#151520"/><rect x="48" y="-55" width="40" height="55" fill="#0e0e14"/><rect x="10" y="-82" width="6" height="6" fill="#f2d27a"/><rect x="-30" y="-52" width="6" height="6" fill="#f2d27a"/><rect x="62" y="-38" width="6" height="6" fill="#f2d27a"/>`,
gt:()=>`<ellipse cy="-6" rx="9" ry="12" fill="#a0642a"/><rect x="-2" y="-46" width="4" height="34" fill="#4a2a10"/>`,
tg:()=>`<rect x="-2" y="-30" width="4" height="30" fill="#6b4a2a"/><circle cy="-40" r="22" fill="#eee"/><circle cy="-40" r="14" fill="#c33"/><circle cy="-40" r="5" fill="#eee"/>`,
rp:()=>`<rect x="-28" y="-80" width="56" height="80" fill="#5a4a30"/><rect x="-28" y="-80" width="56" height="6" fill="#3a2a18"/><path d="M0 -80V-10" stroke="#d8cca8" stroke-width="3"/>`,
cr:()=>`<rect x="-16" y="-32" width="32" height="32" fill="#eee"/><rect x="-4" y="-28" width="8" height="24" fill="#c33"/><rect x="-12" y="-20" width="24" height="8" fill="#c33"/>`,
ht:()=>`<path d="M0 -4C-20 -22 -8 -34 0 -22 8 -34 20 -22 0 -4z" fill="#c9524a"/>`,
bx:()=>`<rect x="-14" y="-24" width="28" height="24" fill="#8a6a3a"/><path d="M-14 -12h28M0 -24v24" stroke="#5a4020" stroke-width="2"/>`,
gtw:()=>`<rect x="-30" y="-50" width="5" height="50" fill="#777"/><rect x="25" y="-50" width="5" height="50" fill="#777"/><rect x="-30" y="-50" width="60" height="5" fill="#777"/>`,
ln:()=>`<circle r="30" fill="#f2d27a" opacity=".22"/><circle r="5" fill="#f2d27a"/>`,
br:()=>`<ellipse cy="-6" rx="12" ry="6" fill="#c98a3a"/>`,
m:()=>`<circle r="14" fill="#e8e4c8" opacity=".9"/>`,
sn:()=>`<circle r="16" fill="#f7e08a" opacity=".9"/>`};
function cena(id){const c=SC[id];if(!c)return"";const[a,b]=BG[c[0]];
let s=`<svg viewBox="0 0 400 180" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Cena: ${id}"><defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs><rect width="400" height="180" fill="url(#g)"/><rect y="130" width="400" height="50" fill="#000" opacity=".3"/>`;
for(const t of c[1].split(";")){const[n,x,y,sc,col,r]=t.split(",");const X=x===undefined?200:+x,Y=y===undefined?130:+y,S=sc===undefined?1:+sc;
if(n=="w"){s+=`<rect y="${X}" width="400" height="${180-X}" fill="#1b5a82" opacity=".82"/><path d="M0 ${X+2}q25-8 50 0t50 0 50 0 50 0 50 0 50 0 50 0 50 0" stroke="#7fb8d8" fill="none"/>`;continue}
if(n=="rn"){for(let i=0;i<26;i++)s+=`<path d="M${i*16} ${(i*41)%150} l-5 14" stroke="#9bc" opacity=".55"/>`;continue}
s+=`<g transform="translate(${X} ${Y}) rotate(${r||0}) scale(${S})">${PR[n](col||undefined)}</g>`}
return s+"</svg>"}
function svg(k,id){const c=id&&cena(id);if(c)return c;return svgBase(k)}
function svgBase(k){
const T={agua:["#050d16","#16405e"],marcha:["#3a2a14","#6b5a2e"],rancho:["#2a2118","#4a3a28"],aloj:["#10151c","#2a3340"],carta:["#1c1a14","#3b3626"],mata:["#0c2410","#2a5a2a"],guarda:["#04070d","#10213a"],rio:["#2b3a44","#4f6b75"],q:["#14201a","#2e4030"],tiro:["#2a3b52","#6b7f5a"],fronteira:["#0f2b1a","#3f7a3f"],cidade:["#1c1c24","#3a3a48"],parada:["#2b4a6e","#7a8f5a"]};
const N={agua:4,marcha:5,aloj:3,guarda:1,tiro:3,q:2,rio:3,fronteira:3,mata:3,cidade:2,rancho:4,parada:5};
const[a,b]=T[k]||T.q;
let s=`<svg viewBox="0 0 400 180" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Cena: ${k}"><defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs><rect width="400" height="180" fill="url(#g)"/>`;
if(["agua","guarda","aloj"].includes(k))s+='<circle cx="330" cy="35" r="14" fill="#e8e4c8" opacity=".85"/>';
if(k=="mata"||k=="fronteira")for(let i=0;i<8;i++){const x=25+i*50;s+=`<polygon points="${x},50 ${x-24},135 ${x+24},135" fill="#0a3a14"/>`}
if(k=="cidade")for(let i=0;i<6;i++)s+=`<rect x="${i*68+10}" y="${60+i%3*18}" width="50" height="100" fill="#0e0e14"/>`;
if(k=="carta")s+='<rect x="140" y="60" width="120" height="80" fill="#e8dcc0"/><path d="M140 60l60 45 60-45" stroke="#8a7a58" fill="none" stroke-width="3"/>';
if(k=="tiro")s+='<circle cx="320" cy="90" r="22" fill="#eee"/><circle cx="320" cy="90" r="13" fill="#c33"/><circle cx="320" cy="90" r="4" fill="#eee"/>';
if(k=="parada")s+='<rect x="195" y="25" width="4" height="95" fill="#ccc"/><rect x="199" y="25" width="48" height="30" fill="#2f9e44"/><polygon points="223,29 243,40 223,51 203,40" fill="#f2c94c"/>';
if(k=="rancho")s+='<rect x="50" y="110" width="300" height="10" fill="#6b4a2a"/>';
const n=N[k]||0,y=(k=="agua"||k=="rio")?100:112;
for(let i=0;i<n;i++){const x=60+i*(280/n);s+=`<circle cx="${x}" cy="${y}" r="8" fill="#0a0f0a"/><rect x="${x-9}" y="${y+8}" width="18" height="30" rx="4" fill="#0a0f0a"/>`}
if(k=="agua"||k=="rio")s+='<rect y="112" width="400" height="68" fill="#1b5a82" opacity=".82"/><path d="M0 114q25-8 50 0t50 0 50 0 50 0 50 0 50 0 50 0 50 0" stroke="#7fb8d8" fill="none"/>';
else s+='<rect y="150" width="400" height="30" fill="#000" opacity=".35"/>';
return s+"</svg>"}

// ---------- Telas ----------
function menu(){G=null;R(`<h1>FARDA</h1><p class="sub">Simulador de vida militar no Exército Brasileiro</p><div class="col"><button onclick="cont()">Continuar</button><button onclick="modos()">Novo jogo</button><button onclick="conq()">Conquistas</button><button onclick="cfg()">Salvar e importar</button><button onclick="cred()">Créditos</button></div><p class="sub" style="margin-top:34px;font-size:.85rem">Jogo de ficção inspirado na realidade. Não glorifica a guerra.</p>`)}
function cont(){let h="<h2>Continuar</h2><div class='col'>";for(let i=1;i<=3;i++){const s=localStorage.getItem("farda_"+i);if(s){const g=JSON.parse(s);h+=`<button onclick="load(${i})">Espaço ${i}: ${g.nome}, ${g.fim?"história encerrada":"semana "+g.w}</button>`}else h+=`<button disabled style="opacity:.5">Espaço ${i}: vazio</button>`}R(h+"<button onclick='menu()'>Voltar</button></div>")}
function load(i){SLOT=i;G=JSON.parse(localStorage.getItem("farda_"+i));G.fim?menu():painel()}
function modos(){R("<h2>Escolha o modo</h2><div class='col'>"+MODOS.map(m=>`<button onclick="criar('${m[0]}')"><b>${m[1]}</b><br><span class="mut">${m[2]}</span></button>`).join("")+"<button class='sm' onclick='menu()'>Voltar</button></div>")}
function criar(m){const dif=m=="dif",real=m=="real";
R(`<h2>${MODOS.find(x=>x[0]==m)[1]}: seu personagem</h2><label>Nome</label><input id="nome" maxlength="24" value="${dif?"Rafael":""}"><label>Estado onde serve</label><select id="uf">${Object.keys(UF).map(k=>`<option value="${k}">${UF[k]}, ${k}</option>`).join("")}</select><label>Traço</label><select id="tr"><option value="d">Disciplinado</option><option value="s">Sonhador</option><option value="r">Rebelde</option></select>`+
(real?`<label>Renda da família</label><select id="renda"><option value="b">Até 1 salário mínimo</option><option value="m">1 a 3 salários</option><option value="a">Mais de 3</option></select><label>Família</label><select id="fam"><option value="2">Pai e mãe</option><option value="1">Só mãe ou só pai</option><option value="0">Moro sozinho(a)</option></select><label>Dívida?</label><select id="div"><option value="0">Não</option><option value="1">Sim</option></select>`:"")+
(dif?`<div class="card"><b>Perfil</b><br>Cresceu em abrigo, sem pai, sem mãe, sem parente. O quartel é a única casa que você tem, não por gosto, mas por falta de escolha.</div>`:"")+
`<label>Espaço de save</label><select id="slot"><option>1</option><option>2</option><option>3</option></select><div class="col"><button onclick="iniciar('${m}')">Apresentar-se ao quartel</button><button class="sm" onclick="modos()">Voltar</button></div>`)}
function iniciar(m){const v=i=>$("#"+i)&&$("#"+i).value;SLOT=+v("slot");if(localStorage.getItem("farda_"+SLOT)&&!confirm("Esse espaço já tem um jogo. Sobrescrever?"))return;
G={m,nome:H(v("nome").trim()||"Soldado"),uf:v("uf"),w:0,sa:90,fa:10,mo:60,es:15,pe:30,ds:30,fm:50,di:100,log:[],vis:[],fl:{}};
const t=v("tr");if(t=="d")G.ds+=15;if(t=="s"){G.mo+=10;G.ds-=5}if(t=="r"){G.ds-=10;G.pe+=8}
if(m=="dif"){G.fm=0;G.mo=40;G.di=0;G.pe=20}
if(m=="real"){if(v("renda")=="b")G.di=30;if(v("renda")=="a")G.di=250;G.fm=[20,50,70][+v("fam")];if(v("div")=="1")G.fl.dv=1}
log("Apresentou-se ao quartel em "+UF[G.uf]);
const txt=m=="dif"?"Você sai do abrigo aos 18 anos com uma mochila e nenhum endereço. Alistar é a saída, e não um sonho. No quartel, o cabo te manda cortar o cabelo, devolver a roupa civil e escolher uma cama. Aqui você é só um número, e isso até alivia.":"Você passa na seleção geral e no exame médico. Meses depois chega a convocação. Na estação, o ônibus do quartel em "+UF[G.uf]+" te espera. Sua família ficou para trás.";
R(`<div class="scene">${svg("aloj")}</div><h2>Incorporação</h2><p>${txt}</p><button onclick="painel()">Entrar no quartel</button>`)}
function painel(){save();const bar=(k)=>`<div class="bar ${INV.includes(k)?"r":""}"><span>${NM[k]}</span><i><s style="width:${G[k]}%"></s></i><b>${G[k]}</b></div>`;
R(`<div class="top"><span>${rank()} ${G.nome}</span><span>${data()}</span><span>Quartel em ${UF[G.uf]}</span></div>${["sa","fa","mo","es","pe","ds"].map(bar).join("")}${G.m=="dif"?`<div class="bar"><span>Família</span><b>ninguém</b></div>`:bar("fm")}<p>Dinheiro: <b>R$ ${G.di}</b></p><div class="col"><button onclick="sem()">Avançar semana ${G.w+1}</button><button class="sm" onclick="diario()">Diário</button><button class="sm" onclick="menu()">Salvar e sair</button></div>`)}
function pick(){const w=G.w;let ph="r";
if(w<6)ph="t";else{const r=Math.random();if(w%13==12)ph="m";else if(r<.15)ph="f";else if(r<.3)ph="c";else if(yr()>0&&r<.45)ph="k"}
const ok=e=>!(e.p&&G.m!="dif")&&!(e.n&&G.m=="dif")&&(!e.cond||e.cond(G))&&(e.rep||!G.vis.includes(e.id));
let p=EV.filter(e=>e.f==ph&&ok(e));if(!p.length)p=EV.filter(e=>e.f=="r"&&ok(e));return p[Math.random()*p.length|0]}
function sem(){const e=pick();CUR=e;if(!e.rep)G.vis.push(e.id);
R(`<div class="scene">${svg(e.c,e.id)}</div><h2>${e.t}</h2><p>${e.x}</p><div class="col">${e.o.map((o,i)=>`<button onclick="esc(${i})">${o[0]}</button>`).join("")}</div>`)}
function esc(i){const o=CUR.o[i],fx=o[2];let d="";
for(const k in fx){if(k=="fl"){for(const f in fx.fl)G.fl[f]=(G.fl[f]||0)+fx.fl[f];if(fx.fl.ajuda)unlock("apoio");continue}const v=fx[k];G[k]=k=="di"?G[k]+v:clamp(G[k]+v);const bom=INV.includes(k)?v<0:v>0;d+=`<span class="d ${bom?"g":"b"}">${NM[k]} ${v>0?"+":""}${v}</span>`}
if(CUR.id=="agua"&&i==2)unlock("ajuda");
log(`${CUR.t}: ${o[0]}`);
R(`<h2>${CUR.t}</h2><p class="mut">Você escolheu: ${o[0]}</p><div class="res"><p>${o[1]}</p>${d}</div><button onclick="fimSem()">Continuar</button>`)}
function fimSem(){G.w++;G.fa=clamp(G.fa-6);G.es=clamp(G.es-3);
if(G.w<9){G.fa=clamp(G.fa+4);G.sa=clamp(G.sa-1)}
if(G.m=="dif"&&G.pe<50)G.mo=clamp(G.mo-2);
if(G.es>=70){G.mo=clamp(G.mo-4);G.sa=clamp(G.sa-2);log("A pressão não dá trégua.")}
if(G.mo<=15)G.es=clamp(G.es+4);
if(G.fa<40&&G.sa<90)G.sa=clamp(G.sa+1);
if(G.fa>=80){G.sa=clamp(G.sa-4);G.es=clamp(G.es+3);log("O corpo cobrou o cansaço acumulado.")}
if(G.w%4==0){G.di+=900-(G.fl.dv?400:0)-(G.m=="real"&&G.fm>0?150:0);log("Caiu o soldo do mês.")}
if(G.w==1)unlock("prim");if(G.w==6)unlock("treino");if(G.w==52)unlock("ano");if(G.pe>=80)unlock("uniao");if(G.w>=520)unlock("vet");
if(G.sa<=0)return fim("saude");if(G.es>=100)return fim("psi");if(G.fl.des)return fim("des");
if(G.w%52==0)return decisao();painel()}
const SAIDAS=[
[g=>g.pe>=70,"Dar baixa levando os amigos para a vida","amigos","Seu pelotão virou uma família de verdade."],
[g=>(g.fl.est||0)>=2,"Dar baixa e começar a faculdade","estudo","Você tem estudado nas horas vagas."],
[g=>g.m!="dif"&&g.fm>=65,"Voltar para casa e cuidar da família","familia","Sua família sente sua falta."],
[g=>(g.fl.bico||0)>=2&&g.di>=1500,"Dar baixa e abrir um negócio","negocio","Os bicos e a economia juntaram uma reserva."],
[g=>(g.fl.ajuda||0)>=1,"Dar baixa e cuidar de você","recomeco","Você aprendeu a pedir ajuda."],
[g=>(g.fl.espcex||0)>=1&&(g.fl.est||0)>=1&&g.ds>=65,"Prestar a EsPCEx e seguir para oficial","oficial","Você estudou e tem disciplina para a EsPCEx."],
[g=>(g.fl.mentor||0)>=1&&g.ds>=60&&g.pe>=55&&yr()>=2,"Seguir como instrutor de novos soldados","mentor","Os novatos te procuram para aprender."],
[g=>(g.fl.fr||0)>=1&&yr()>=2,"Pedir lotação definitiva na fronteira","fronteira","A fronteira te marcou, e você sente falta dela."]];
function decisao(){const y=yr(),fin=y>=10,ops=SAIDAS.filter(o=>o[0](G));
const t=G.m=="dif"?"Passou um ano. Lá fora, ninguém te espera. Aqui dentro, você tem uma cama, três refeições e um pelotão. Mas o que você quer?":"Passou "+(y==1?"um ano":y+" anos")+" de serviço. Chegou a hora de decidir.";
R(`<div class="scene">${svg("parada")}</div><h2>${fin?"Reserva":"Ficar ou partir?"}</h2><p>${t}</p>${ops.length?`<div class="card"><b>O que você construiu</b><br>${ops.map(o=>o[3]).join("<br>")}</div>`:""}<div class="col">${fin?`<button onclick="fim('reserva')">Passar para a reserva</button>`:`<button onclick="log('Engajou.');painel()">${y==1?"Engajar e seguir carreira":"Continuar servindo"}</button>`}${ops.map(o=>`<button onclick="fim('${o[2]}')">${o[1]}</button>`).join("")}<button onclick="fim('civil')">Dar baixa e voltar à vida civil</button></div>`)}
const FINS={
amigos:["Irmãos de farda",g=>g.m=="dif"?"Você sai do quartel com três telefones no bolso e um convite para jantar na casa de um deles. Pela primeira vez, a palavra 'casa' tem mais de um endereço.":"Vocês saem juntos pelo portão, com mochilas e histórias. A farda fica, mas a amizade não."],
estudo:["Banco da faculdade",g=>"Você dá baixa e se matricula. A disciplina que o quartel te deu vira hábito de estudo, e as noites do caderno finalmente têm destino. Será longo, mas o caminho é seu."],
familia:["De volta ao lar","Você chega em casa de mochila nas costas e encontra a mesa posta. Há mais a fazer do que cabe em um dia, mas você está onde precisa estar."],
negocio:["Negócio próprio","Com a economia dos bicos e a disciplina aprendida, você abre uma pequena banca. O começo é incerto, mas a porta é sua."],
recomeco:["Recomeço","Você dá baixa e continua o tratamento. Há dias bons e ruins, mas você sabe que pedir ajuda funciona. Se você ou alguém que conhece estiver passando por um momento difícil, o CVV atende no 188, gratuito, 24h."],
oficial:["Rumo à EsPCEx","Você presta o concurso da Escola Preparatória de Cadetes. O caminho para oficial é longo, mas os anos de preparo e estudo te levaram até aqui."],
mentor:["Instrutor de recrutas","Você segue na carreira para formar novos soldados. Ensina o que é aguentar e, principalmente, como não deixar ninguém aguentar sozinho."],
fronteira:["Guardião da fronteira","Você pede lotação em um Pelotão de Fronteira. Longe de tudo, perto do que importa, num lugar que quase ninguém conhece, e que passa a ser seu."],
civil:["Vida civil",g=>g.m=="dif"?"Você sai pelo portão com uma mochila e nenhuma carta esperando. Ninguém no ponto de ônibus. Mas pela primeira vez tem amigos para ligar e um certificado de reservista no bolso. É um começo.":"Você volta para casa de ônibus. A farda fica no armário, mas o peso de tudo que viveu segue com você."],
reserva:["Reserva","Depois de dez anos, você veste a farda pela última vez. O Exército foi seu lugar, com dor e com orgulho."],
saude:["Baixa por saúde","O corpo não aguentou. Uma junta médica te dá baixa por incapacidade. Você sai do quartel mancando, sem rumo."],
psi:["Baixa por esgotamento","A mente chegou ao limite. A junta te afasta do serviço e te encaminha para tratamento. Pedir ajuda não é fraqueza. Se você ou alguém que conhece está passando por isso, ligue para o CVV: 188 (gratuito, 24h)."],
des:["Desertor","Você assinou o termo de deserção. Um processo corre, e você perdeu o que tinha de mais estável. Fugir não apaga o que ficou para trás."]};
function fim(k){G.fim=1;if(!["civil","reserva","saude","psi","des"].includes(k))unlock("novo");const f=FINS[k],tx=typeof f[1]=="function"?f[1](G):f[1];log("Fim: "+f[0]);save();
R(`<h2>${f[0]}</h2><p>${tx}</p>${G.es>60&&k!="psi"?"<p class='mut'>Os pesadelos vieram junto com você.</p>":""}<div class="card"><b>${rank()} ${G.nome}</b><br>${G.w} semanas de serviço, ${(G.w/52).toFixed(1)} anos.<br>Moral ${G.mo}, Pelotão ${G.pe}, Disciplina ${G.ds}, Dinheiro R$ ${G.di}.</div><div class="col"><button onclick="diario(1)">Ler o diário</button><button onclick="menu()">Menu</button></div>`)}
function diario(f){R(`<h2>Diário</h2>${G.log.slice().reverse().map(l=>`<p class="card" style="margin:0 0 6px">${l}</p>`).join("")||"<p>Vazio.</p>"}<button onclick="${f?"menu()":"painel()"}">Voltar</button>`)}
function conq(){const c=cqs();R("<h2>Conquistas</h2>"+Object.keys(CQ).map(k=>`<div class="card" ${c.includes(k)?"":'style="opacity:.45"'}><b>${c.includes(k)?CQ[k][0]:"???"}</b><br>${CQ[k][1]}</div>`).join("")+"<button onclick='menu()'>Voltar</button>")}
function cfg(){R(`<h2>Salvar e importar</h2><p class="mut">O progresso fica só neste navegador. Para jogar em outro aparelho, exporte o código e importe lá.</p><div class="col"><button onclick="exp()">Exportar todos os saves</button></div><textarea id="cod" rows="5" placeholder="Código aqui"></textarea><div class="col"><button onclick="imp()">Importar este código</button><button onclick="if(confirm('Apagar todos os saves?')){[1,2,3].forEach(i=>localStorage.removeItem('farda_'+i));cfg()}">Apagar tudo</button><button class="sm" onclick="menu()">Voltar</button></div>`)}
function exp(){const o={};[1,2,3].forEach(i=>o[i]=localStorage.getItem("farda_"+i));$("#cod").value=btoa(unescape(encodeURIComponent(JSON.stringify(o))))}
function imp(){try{const o=JSON.parse(decodeURIComponent(escape(atob($("#cod").value.trim()))));[1,2,3].forEach(i=>o[i]&&localStorage.setItem("farda_"+i,o[i]));alert("Importado!")}catch(e){alert("Código inválido.")}}
function cred(){R(`<h2>Créditos</h2><div class="card">Idealização, design e desenvolvimento:<br><b>Gabriel Lúcio de Araújo</b><br>GitHub: <a href="https://github.com/gabrielaraujo-eng" target="_blank" rel="noopener">gabrielaraujo-eng</a></div><p class="mut">Obra de ficção inspirada na realidade do serviço militar brasileiro.</p><button onclick="menu()">Voltar</button>`)}
menu();
