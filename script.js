// Animação de entrada dos cartões ao abrir/rolar a página
const elementos = document.querySelectorAll("header, main a, footer");
elementos.forEach((el, i) => {
  el.classList.add("revelar");
  el.style.transitionDelay = Math.min(i * 70, 420) + "ms";
});
const observador = new IntersectionObserver((entradas) => {
  entradas.forEach((entrada) => {
    if (entrada.isIntersecting) {
      entrada.target.classList.add("visivel");
      observador.unobserve(entrada.target);
    }
  });
}, { threshold: 0.12 });
elementos.forEach((el) => observador.observe(el));


var firebaseConfig = {
  apiKey: "AIzaSyAN8jM6CJgV52SpJuzl1Pw-2EifgAu6-M8",
  authDomain: "minhas-vendas-668ae.firebaseapp.com",
  projectId: "minhas-vendas-668ae",
  storageBucket: "minhas-vendas-668ae.firebasestorage.app",
  messagingSenderId: "72175547279",
  appId: "1:72175547279:web:a1b1444e16da7769dad1fa",
  measurementId: "G-L1PGSH53KR"
};
firebase.initializeApp(firebaseConfig);
var dbLinks = firebase.firestore();
function cartaoLink(dados){
  var a=document.createElement('a');a.className='link-card';a.href=dados.link;a.target='_top';
  a.innerHTML='<span class="brand-tile"><img alt=""></span><span class="link-text"><span class="link-title"></span><span class="link-desc"></span></span>';
  a.querySelector('img').src=dados.logo||'';a.querySelector('img').alt='Logo da '+(dados.nome||'loja');
  a.querySelector('.link-title').textContent=dados.nome||'';
  a.querySelector('.link-desc').textContent=dados.descricao||'';
  return a;
}
dbLinks.collection('links_bio').orderBy('criadoEm').onSnapshot(function(snap){
  document.querySelectorAll('.link-painel').forEach(function(e){e.remove();});
  var lista=document.getElementById('lista-admin'); if(lista) lista.innerHTML='';
  snap.forEach(function(doc){
    var dados=doc.data(); var card=cartaoLink(dados); card.classList.add('link-painel');
    document.getElementById('lista-links').appendChild(card);
    if(lista){var item=document.createElement('div');item.className='item-admin';
      item.innerHTML='<span></span><button type="button" class="botao-admin">Remover</button>';
      item.querySelector('span').textContent=dados.nome;
      item.querySelector('button').onclick=function(){if(confirm('Remover '+dados.nome+'?'))dbLinks.collection('links_bio').doc(doc.id).delete();};
      lista.appendChild(item);}
  });
});
var painel=document.getElementById('painel-admin');
document.getElementById('botao-admin').onclick=function(){painel.hidden=!painel.hidden;};
firebase.auth().onAuthStateChanged(function(user){
  document.getElementById('login-admin').hidden=!!user;
  document.getElementById('form-admin').hidden=!user;
});
document.getElementById('botao-entrar').onclick=function(){
  firebase.auth().signInWithEmailAndPassword(document.getElementById('campo-email').value,document.getElementById('campo-senha').value)
  .catch(function(e){document.getElementById('erro-login').textContent='Não consegui entrar. Confira e-mail e senha.';});
};
document.getElementById('botao-sair').onclick=function(){firebase.auth().signOut();};
function lerLogo(callback){
  var arq=document.getElementById('campo-logo-arquivo').files[0];
  var url=document.getElementById('campo-logo-url').value.trim();
  if(!arq){callback(url);return;}
  var img=new Image(); var leitor=new FileReader();
  leitor.onload=function(){img.onload=function(){
    var escala=Math.min(1,600/Math.max(img.width,img.height));
    var cv=document.createElement('canvas');cv.width=img.width*escala;cv.height=img.height*escala;
    cv.getContext('2d').drawImage(img,0,0,cv.width,cv.height);
    callback(cv.toDataURL('image/jpeg',0.85));
  };img.src=leitor.result;};
  leitor.readAsDataURL(arq);
}
document.getElementById('botao-salvar').onclick=function(){
  var nome=document.getElementById('campo-nome').value.trim();
  var link=document.getElementById('campo-link').value.trim();
  var msg=document.getElementById('msg-admin');
  if(!nome||!link){msg.textContent='Preencha nome e link da loja.';return;}
  lerLogo(function(logo){
    dbLinks.collection('links_bio').add({nome:nome,descricao:document.getElementById('campo-descricao').value.trim(),link:link,logo:logo,criadoEm:firebase.firestore.FieldValue.serverTimestamp()})
    .then(function(){msg.textContent='Link salvo! Já aparece na página.';})
    .catch(function(){msg.textContent='Não consegui salvar. Confira o login e tente de novo.';});
  });
};
