(function () {
  "use strict";
  var C = window.CONFIG, D = window.DATA;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var money = function (n) { return "R$ " + n.toLocaleString("pt-BR"); };
  var esc = function (s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  };

  /* Marca */
  $("#brand").textContent = C.brand;
  $("#foot-brand").textContent = C.brand;
  document.title = "Briefing e valores | " + C.brand;

  /* Tabela de valores */
  $("#pkgs").innerHTML = D.packages.map(function (p, i) {
    return '<li class="pkg' + (i === D.packages.length - 1 ? " pkg--top" : "") + '">' +
      '<h4>' + esc(p.name) + '</h4>' +
      '<p class="price">' + money(p.price) + '</p>' +
      '<ul>' + p.items.map(function (t) { return "<li>" + esc(t) + "</li>"; }).join("") + '</ul>' +
      '<p class="rev">' + p.revisions + ' rodadas de ajustes</p>' +
      '<button type="button" class="btn btn--soft btn--block" data-pick="' + p.id + '">Escolher este</button>' +
      '</li>';
  }).join("");

  function priceList(list) {
    return list.map(function (x) {
      return "<li><span>" + esc(x.label) + "</span><b>" + (x.from ? "a partir de " : "") + money(x.price) + "</b></li>";
    }).join("");
  }
  $("#extras").innerHTML = priceList(D.extras);
  $("#social").innerHTML = priceList(D.social);
  $("#rules").innerHTML = D.rules.map(function (r) { return "<li>" + esc(r) + "</li>"; }).join("");

  /* Briefing */
  $("#audiences").innerHTML = D.audiences.map(function (a, i) {
    return '<label class="opt"><input type="checkbox" name="publico" value="' + esc(a) + '"><span>' + esc(a) + "</span></label>";
  }).join("");

  var choices = D.packages.map(function (p) {
    return { id: p.id, label: p.name, price: p.price };
  }).concat([{ id: "indeciso", label: "Ainda não sei, quero uma recomendação", price: 0 }]);

  $("#choose").innerHTML = choices.map(function (c) {
    return '<label class="opt opt--row"><input type="radio" name="pacote" value="' + c.id + '"><span>' + esc(c.label) +
      '</span>' + (c.price ? "<b>" + money(c.price) + "</b>" : "") + "</label>";
  }).join("");

  $("#addons").innerHTML = D.formExtras.map(function (x) {
    return '<label class="opt"><input type="checkbox" name="extra" value="' + x.id + '"><span>' + esc(x.label) + "</span></label>";
  }).join("");

  var form = $("#form");

  function state() {
    var pk = form.querySelector('input[name="pacote"]:checked');
    var pkg = pk ? choices.filter(function (c) { return c.id === pk.value; })[0] : null;
    var extras = Array.prototype.map.call(form.querySelectorAll('input[name="extra"]:checked'), function (el) {
      return D.formExtras.filter(function (x) { return x.id === el.value; })[0];
    });
    var pub = Array.prototype.map.call(form.querySelectorAll('input[name="publico"]:checked'), function (el) { return el.value; });
    var total = (pkg ? pkg.price : 0) + extras.reduce(function (s, x) { return s + x.price; }, 0);
    var hasFrom = extras.some(function (x) { return x.from; });
    return { pkg: pkg, extras: extras, pub: pub, total: total, hasFrom: hasFrom };
  }

  function render() {
    var s = state();
    $("#s-pkg").textContent = s.pkg ? s.pkg.label : "Nenhum";
    $("#s-add").textContent = s.extras.length ? s.extras.map(function (x) { return x.label; }).join(", ") : "Nenhum";
    $("#s-total").textContent = (s.hasFrom ? "a partir de " : "") + money(s.total);
    if (s.pkg) $("#err-pkg").hidden = true;
  }

  function val(name) { return (form.elements[name].value || "").trim(); }

  function message() {
    var s = state();
    var L = [];
    function line(k, v) { if (v) L.push("*" + k + ":* " + v); }
    L.push("*" + C.messageTitle + "*", "");
    line("Nome", val("nome"));
    line("Marca", val("marca"));
    line("Ramo", val("ramo"));
    line("Cidade", val("cidade"));
    line("Contato", val("contato"));
    line("Instagram ou site", val("redes"));
    L.push("");
    line("O que oferece", val("oferta"));
    line("Público", s.pub.join(", "));
    line("Diferencial", val("diferencial"));
    L.push("");
    line("Pacote", s.pkg ? s.pkg.label + (s.pkg.price ? " (" + money(s.pkg.price) + ")" : "") : "");
    line("Adicionais", s.extras.map(function (x) { return x.label; }).join(", "));
    line("Detalhes e quantidades", val("detalhes"));
    L.push("", "_Estimativa de referência: " + (s.hasFrom ? "a partir de " : "") + money(s.total) + " (1 unidade de cada item)._");
    return L.join("\n");
  }

  var toastTimer;
  function toast(t) {
    var el = $("#toast");
    el.textContent = t;
    el.classList.add("on");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.classList.remove("on"); }, 2600);
  }

  function valid() {
    var ok = true, first = null;
    ["nome", "marca", "contato"].forEach(function (n) {
      var el = form.elements[n];
      var bad = !el.value.trim();
      el.closest(".f").classList.toggle("bad", bad);
      el.setAttribute("aria-invalid", bad ? "true" : "false");
      if (bad) { ok = false; first = first || el; }
    });
    var noPkg = !state().pkg;
    $("#err-pkg").hidden = !noPkg;
    if (noPkg) { ok = false; first = first || form.querySelector('input[name="pacote"]'); }
    if (first) first.focus();
    return ok;
  }

  form.addEventListener("input", function (e) {
    var f = e.target.closest(".f");
    if (f && e.target.value.trim()) { f.classList.remove("bad"); e.target.setAttribute("aria-invalid", "false"); }
    render();
  });
  form.addEventListener("change", render);

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    if (!valid()) { toast("Falta preencher os campos marcados."); return; }
    var url = "https://wa.me/" + (C.whatsapp || "") + "?text=" + encodeURIComponent(message());
    window.open(url, "_blank", "noopener");
    toast("WhatsApp aberto com o resumo.");
  });

  function markdown() {
    var s = state();
    var L = ["# " + C.messageTitle + (val("marca") ? ": " + val("marca") : ""), ""];
    function row(k, v) { if (v) L.push("- **" + k + ":** " + v.replace(/\n+/g, " ")); }
    L.push("## Sobre você");
    row("Nome", val("nome")); row("Marca", val("marca")); row("Ramo", val("ramo"));
    row("Cidade", val("cidade")); row("Contato", val("contato")); row("Instagram ou site", val("redes"));
    L.push("", "## Sobre o negócio");
    row("O que oferece", val("oferta")); row("Público", s.pub.join(", ")); row("Diferencial", val("diferencial"));
    L.push("", "## Contratação");
    row("Pacote", s.pkg ? s.pkg.label + (s.pkg.price ? " (" + money(s.pkg.price) + ")" : "") : "");
    row("Adicionais", s.extras.map(function (x) { return x.label; }).join(", "));
    row("Detalhes e quantidades", val("detalhes"));
    L.push("", "## Estimativa de referência", "",
      (s.hasFrom ? "A partir de " : "") + money(s.total) + ". Considera 1 unidade de cada item. O orçamento final é fechado depois do briefing.",
      "", "_Gerado em " + new Date().toLocaleDateString("pt-BR") + "._", "");
    return L.join("\n");
  }

  $("#save").addEventListener("click", function () {
    if (!valid()) { toast("Falta preencher os campos marcados."); return; }
    var slug = (val("marca") || "briefing").normalize("NFD").replace(/[\u0300-\u036f]/g, "")
      .toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "") || "briefing";
    var blob = new Blob([markdown()], { type: "text/markdown;charset=utf-8" });
    var a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "briefing-" + slug + ".md";
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(function () { URL.revokeObjectURL(a.href); }, 1000);
    toast("Arquivo .md salvo.");
  });

  $("#copy").addEventListener("click", function () {
    var text = message();
    function done() { toast("Resumo copiado."); }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done, function () { toast("Não foi possível copiar."); });
    } else { toast("Não foi possível copiar."); }
  });

  /* "Escolher este" nos cards de pacote */
  $("#pkgs").addEventListener("click", function (e) {
    var b = e.target.closest("[data-pick]");
    if (!b) return;
    var r = form.querySelector('input[name="pacote"][value="' + b.getAttribute("data-pick") + '"]');
    if (r) { r.checked = true; render(); }
    $("#briefing").scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
    toast("Pacote marcado no briefing.");
  });

  /* Menu: destaca a seção visível */
  var links = document.querySelectorAll(".bar nav a");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        links.forEach(function (a) {
          if (a.getAttribute("href") === "#" + en.target.id) a.setAttribute("aria-current", "true");
          else a.removeAttribute("aria-current");
        });
      });
    }, { rootMargin: "-40% 0px -55% 0px" });
    ["valores", "briefing"].forEach(function (id) { io.observe(document.getElementById(id)); });
  }

  render();
})();
