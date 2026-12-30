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

  /* Briefing: formulário montado a partir de data.js */
  var choices = D.packages.map(function (p) {
    return { id: p.id, label: p.name, price: p.price };
  }).concat([{ id: "indeciso", label: "Ainda não sei, quero uma recomendação", price: 0 }]);

  function optHtml(f, type, o) {
    return '<label class="opt"><input type="' + type + '" name="' + f.k + '" value="' + esc(o) + '"><span>' + esc(o) + "</span></label>";
  }

  function fieldHtml(f) {
    var ph = f.placeholder ? ' placeholder="' + esc(f.placeholder) + '"' : "";
    if (f.type === "text" || f.type === "date") {
      return '<label class="f"><span>' + esc(f.label) + "</span><input" + (f.type === "date" ? ' type="date"' : "") +
        ' name="' + f.k + '"' + (f.req ? " required" : "") + (f.auto ? ' autocomplete="' + f.auto + '"' : "") + ph + "></label>";
    }
    if (f.type === "textarea") {
      return '<label class="f"><span>' + esc(f.label) + '</span><textarea name="' + f.k + '" rows="3"' + ph + "></textarea></label>";
    }
    var type = f.type === "single" ? "radio" : "checkbox";
    return '<div class="f" data-group="' + f.k + '"><span id="l-' + f.k + '">' + esc(f.label) + "</span>" +
      '<div class="opts" role="' + (type === "radio" ? "radiogroup" : "group") + '" aria-labelledby="l-' + f.k + '">' +
      f.options.map(function (o) { return optHtml(f, type, o); }).join("") + "</div>" +
      (f.type === "confirm" ? '<p class="err" hidden>Marque todos os itens para confirmar.</p>' : "") + "</div>";
  }

  function specialHtml(kind) {
    if (kind === "package") {
      return '<div class="opts opts--col" id="choose" role="radiogroup" aria-label="Pacote">' +
        choices.map(function (c) {
          return '<label class="opt opt--row"><input type="radio" name="pacote" value="' + c.id + '"><span>' + esc(c.label) +
            "</span>" + (c.price ? "<b>" + money(c.price) + "</b>" : "") + "</label>";
        }).join("") + '</div><p class="err" id="err-pkg" hidden>Escolha uma opção para continuar.</p>';
    }
    return '<div class="opts" id="addons" role="group" aria-label="Serviços adicionais">' +
      D.formExtras.map(function (x) {
        return '<label class="opt"><input type="checkbox" name="extra" value="' + x.id + '"><span>' + esc(x.label) + "</span></label>";
      }).join("") + "</div>";
  }

  $("#fields").innerHTML = D.sections.map(function (sec, i) {
    return '<h3 class="step"><b>' + (i + 1) + "</b>" + esc(sec.title) + "</h3>" +
      sec.cards.map(function (card) {
        return '<fieldset class="card"><legend>' + esc(card.title) + "</legend>" +
          (card.special ? specialHtml(card.special) : "") +
          (card.fields || []).map(fieldHtml).join("") + "</fieldset>";
      }).join("");
  }).join("") + '<p class="thanks">' + esc(D.thanks) + "</p>";

  var form = $("#form");
  var FIELDS = [];
  D.sections.forEach(function (s) { s.cards.forEach(function (c) { (c.fields || []).forEach(function (f) { FIELDS.push(f); }); }); });

  function checked(k) {
    return Array.prototype.map.call(form.querySelectorAll('input[name="' + k + '"]:checked'), function (el) { return el.value; });
  }
  function val(k) { return (form.elements[k].value || "").trim(); }

  function state() {
    var pk = form.querySelector('input[name="pacote"]:checked');
    var pkg = pk ? choices.filter(function (c) { return c.id === pk.value; })[0] : null;
    var extras = checked("extra").map(function (id) {
      return D.formExtras.filter(function (x) { return x.id === id; })[0];
    });
    var total = (pkg ? pkg.price : 0) + extras.reduce(function (s, x) { return s + x.price; }, 0);
    return {
      pkg: pkg, extras: extras, total: total,
      hasFrom: extras.some(function (x) { return x.from; }),
      hasQuote: extras.some(function (x) { return x.quote; }),
    };
  }

  function render() {
    var s = state();
    $("#s-pkg").textContent = s.pkg ? s.pkg.label : "Nenhum";
    $("#s-add").textContent = s.extras.length ? s.extras.map(function (x) { return x.label; }).join(", ") : "Nenhum";
    $("#s-total").textContent = (s.hasFrom ? "a partir de " : "") + money(s.total);
    $("#s-note").textContent = "Considera 1 unidade de cada item marcado." +
      (s.hasQuote ? " Itens sob consulta não entram no valor." : "") +
      " O orçamento final é fechado depois do briefing.";
    if (s.pkg) $("#err-pkg").hidden = true;
  }

  /* Dados coletados, em grupos (um por cartão), usados no WhatsApp e no .md */
  function fieldValue(f) {
    if (f.type === "single" || f.type === "multi") return checked(f.k).join(", ");
    if (f.type === "confirm") return checked(f.k).length === f.options.length ? "Confirmado" : checked(f.k).join(", ");
    if (f.type === "date") {
      var v = val(f.k);
      return v ? v.split("-").reverse().join("/") : "";
    }
    return val(f.k).replace(/\n+/g, " ");
  }

  function collect(onlyFirst) {
    var s = state(), groups = [];
    D.sections.forEach(function (sec, si) {
      if (onlyFirst && si > 0) return;
      sec.cards.forEach(function (card) {
        var rows = [];
        if (card.special === "package" && s.pkg) {
          rows.push(["Pacote", s.pkg.label + (s.pkg.price ? " (" + money(s.pkg.price) + ")" : "")]);
        }
        if (card.special === "extras" && s.extras.length) {
          rows.push(["Adicionais", s.extras.map(function (x) { return x.label; }).join(", ")]);
        }
        (card.fields || []).forEach(function (f) {
          var v = fieldValue(f);
          if (v) rows.push([f.label.replace(/\s*\(.*?\)\s*$/, "").replace(/\?$/, ""), v]);
        });
        if (rows.length) groups.push({ title: card.title, rows: rows });
      });
    });
    return groups;
  }

  function estimate() {
    var s = state();
    return (s.hasFrom ? "a partir de " : "") + money(s.total) + " (1 unidade de cada item" + (s.hasQuote ? "; itens sob consulta fora do valor" : "") + ")";
  }

  function whatsappText(onlyFirst) {
    var L = ["*" + C.messageTitle + "*"];
    collect(onlyFirst).forEach(function (g) {
      L.push("", "*" + g.title + "*");
      g.rows.forEach(function (r) { L.push(r[0] + ": " + r[1]); });
    });
    L.push("", "_Estimativa de referência: " + estimate() + "._");
    if (onlyFirst) L.push("_O briefing completo vai em arquivo, a seguir._");
    return L.join("\n");
  }

  function markdown() {
    var L = ["# " + C.messageTitle + (val("marca") ? ": " + val("marca") : "")];
    collect(false).forEach(function (g) {
      L.push("", "## " + g.title);
      g.rows.forEach(function (r) { L.push("- **" + r[0] + ":** " + r[1]); });
    });
    L.push("", "## Estimativa de referência", "", estimate() + ". O orçamento final é fechado depois do briefing.",
      "", "_Gerado em " + new Date().toLocaleDateString("pt-BR") + "._", "");
    return L.join("\n");
  }

  var toastTimer;
  function toast(t) {
    var el = $("#toast");
    el.textContent = t;
    el.classList.add("on");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.classList.remove("on"); }, 2800);
  }

  function valid() {
    var ok = true, first = null;
    FIELDS.forEach(function (f) {
      if (f.req) {
        var el = form.elements[f.k];
        var bad = !el.value.trim();
        el.closest(".f").classList.toggle("bad", bad);
        el.setAttribute("aria-invalid", bad ? "true" : "false");
        if (bad) { ok = false; first = first || el; }
      }
      if (f.type === "confirm") {
        var miss = checked(f.k).length !== f.options.length;
        var box = form.querySelector('[data-group="' + f.k + '"]');
        box.querySelector(".err").hidden = !miss;
        if (miss) { ok = false; first = first || box.querySelector("input"); }
      }
    });
    var noPkg = !state().pkg;
    $("#err-pkg").hidden = !noPkg;
    if (noPkg) { ok = false; first = first || form.querySelector('input[name="pacote"]'); }
    if (first) first.focus();
    return ok;
  }

  form.addEventListener("input", function (e) {
    var f = e.target.closest(".f");
    if (f && e.target.value && e.target.value.trim()) { f.classList.remove("bad"); e.target.setAttribute("aria-invalid", "false"); }
    render();
  });
  form.addEventListener("change", function (e) {
    var t = e.target;
    FIELDS.forEach(function (f) {
      if (f.max && t.name === f.k && checked(f.k).length > f.max) {
        t.checked = false;
        toast("Escolha até " + f.max + " opções.");
      }
      if (f.type === "confirm" && t.name === f.k && checked(f.k).length === f.options.length) {
        form.querySelector('[data-group="' + f.k + '"] .err').hidden = true;
      }
    });
    render();
  });

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    if (!valid()) { toast("Falta preencher os campos marcados."); return; }
    var base = "https://wa.me/" + (C.whatsapp || "") + "?text=";
    var url = base + encodeURIComponent(whatsappText(false));
    var short = false;
    if (url.length > 6500) { url = base + encodeURIComponent(whatsappText(true)); short = true; }
    window.open(url, "_blank", "noopener");
    toast(short ? "Resumo enviado. Use 'Salvar em .md' e mande o arquivo completo." : "WhatsApp aberto com o resumo.");
  });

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
    var text = whatsappText(false);
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () { toast("Resumo copiado."); }, function () { toast("Não foi possível copiar."); });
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
