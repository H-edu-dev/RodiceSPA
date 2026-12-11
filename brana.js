/*
  Jednoduchá „brána“ s heslem, dokud web není veřejný.

  POZOR: Není to skutečné zabezpečení. Heslo i obsah stránek jsou vidět
  ve zdrojovém kódu (a na GitHubu). Brána jen zabrání tomu, aby si web
  náhodou přečetl někdo, kdo dostane odkaz.

  Změna hesla: přepište HESLO níže. Všem se tím web znovu zamkne.
  Zrušení brány (při spuštění webu): smažte tento soubor a ve všech
  HTML souborech řádek <script src="brana.js"></script>.
*/
(function () {
  var HESLO = 'prototyp';
  var KLIC = 'rodice-brana';

  try {
    if (localStorage.getItem(KLIC) === HESLO) return;
  } catch (e) {}

  var skryt = document.createElement('style');
  skryt.textContent =
    'body > *:not(#brana){display:none !important}' +
    '#brana{min-height:100vh;display:flex;align-items:center;justify-content:center;padding:20px;' +
    'background:var(--paper,#FAF9F4);color:var(--ink,#14302B);font-family:var(--body,sans-serif)}' +
    '#brana form{max-width:24rem;width:100%;display:flex;flex-direction:column;gap:.9rem}' +
    '#brana h1{font-family:var(--display,serif);font-weight:500;font-size:1.6rem;margin:0}' +
    '#brana p{margin:0}' +
    '#brana .rada{display:flex;gap:.5rem}' +
    '#brana input{flex:1;padding:.7rem;border:1.5px solid var(--ink,#14302B);border-radius:4px;font:inherit}' +
    '#brana button{padding:.7rem 1.1rem;border:0;border-radius:4px;background:var(--ink,#14302B);color:#fff;font:inherit;font-weight:700;cursor:pointer}' +
    '#brana .chyba{color:#A4361E;font-weight:600;min-height:1.6em}';
  document.head.appendChild(skryt);

  document.addEventListener('DOMContentLoaded', function () {
    var brana = document.createElement('div');
    brana.id = 'brana';
    brana.innerHTML =
      '<form>' +
      '<h1>Na webu se ještě pracuje</h1>' +
      '<p>Stránka zatím není veřejná. Pro náhled zadejte heslo.</p>' +
      '<div class="rada"><input type="password" aria-label="Heslo" placeholder="Heslo" autocomplete="off" autofocus>' +
      '<button type="submit">Vstoupit</button></div>' +
      '<p class="chyba" role="alert"></p>' +
      '</form>';
    document.body.appendChild(brana);

    var input = brana.querySelector('input');
    brana.querySelector('form').addEventListener('submit', function (e) {
      e.preventDefault();
      if (input.value.trim() === HESLO) {
        try { localStorage.setItem(KLIC, HESLO); } catch (err) {}
        brana.remove();
        skryt.remove();
      } else {
        brana.querySelector('.chyba').textContent = 'Heslo nesedí, zkuste to znovu.';
        input.select();
      }
    });
    input.focus();
  });
})();
