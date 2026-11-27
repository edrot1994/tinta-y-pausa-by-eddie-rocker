(function () {
  "use strict";
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var root = document.documentElement;
  var page = document.body.dataset.page;
  var TIPOS = { articulo: "Artículo", meditacion: "Meditación" };

  /* ---------- Utilidades ---------- */
  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }
  function norm(s) { return String(s).normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase(); }
  function fecha(f) {
    return new Date(f + "T12:00:00").toLocaleDateString("es", { day: "numeric", month: "long", year: "numeric" });
  }
  function minutos(post) {
    var palabras = post.contenido.join(" ").split(/\s+/).filter(Boolean).length;
    return Math.max(1, Math.round(palabras / 200));
  }
  function ordenados() {
    return window.POSTS.slice().sort(function (a, b) { return a.fecha < b.fecha ? 1 : -1; });
  }
  function etiquetas(lista) {
    var ul = el("ul", "etiquetas");
    lista.forEach(function (t) { ul.appendChild(el("li", null, t)); });
    return ul;
  }

  /* ---------- Tema claro / oscuro ---------- */
  var btnTema = $("#tema");
  function pintarTema() {
    var oscuro = root.dataset.tema === "oscuro";
    btnTema.textContent = oscuro ? "Modo claro" : "Modo oscuro";
    btnTema.setAttribute("aria-pressed", String(oscuro));
    var m = $('meta[name="theme-color"]');
    if (m) m.content = oscuro ? "#1D1C1A" : "#F3EFE6";
  }
  btnTema.addEventListener("click", function () {
    var nuevo = root.dataset.tema === "oscuro" ? "claro" : "oscuro";
    root.dataset.tema = nuevo;
    try { localStorage.setItem("tema", nuevo); } catch (e) {}
    pintarTema();
  });
  pintarTema();
  var anio = $("#anio"); if (anio) anio.textContent = new Date().getFullYear();

  /* ---------- Cita del día ---------- */
  function citaDelDia() {
    var h = new Date();
    var dia = Math.floor(Date.UTC(h.getFullYear(), h.getMonth(), h.getDate()) / 864e5);
    return window.CITAS[dia % window.CITAS.length];
  }
  function iniciarCita() {
    var c = citaDelDia();
    $("#cita-texto").textContent = c.texto;
    $("#cita-autor").textContent = c.autor + (c.obra ? ", " + c.obra : "");
    $("#cita-reflexion").textContent = c.reflexion || "";
    var aviso = $("#aviso");
    var completa = "“" + c.texto + "” — " + c.autor;
    function decir(t) { aviso.textContent = t; setTimeout(function () { aviso.textContent = ""; }, 2500); }
    $("#copiar").addEventListener("click", function () {
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(completa).then(function () { decir("Cita copiada"); },
          function () { decir("No se pudo copiar"); });
      } else {
        var ta = el("textarea"); ta.value = completa; document.body.appendChild(ta); ta.select();
        try { document.execCommand("copy"); decir("Cita copiada"); } catch (e) { decir("No se pudo copiar"); }
        ta.remove();
      }
    });
    if (navigator.share) {
      var b = $("#compartir"); b.hidden = false;
      b.addEventListener("click", function () {
        navigator.share({ title: "Cita del día", text: completa, url: location.href.split("#")[0] }).catch(function () {});
      });
    }
  }

  /* ---------- Asistente IA Tinta y Pausa ---------- */
  function iniciarIA() {
    var btnEnviar = $("#ia-enviar");
    var btnCopiar = $("#ia-copiar");
    var entrada = $("#ia-entrada");
    var respuesta = $("#ia-respuesta");
    if (!btnEnviar || !entrada || !respuesta) return;

    btnEnviar.addEventListener("click", async function () {
      var mensaje = entrada.value.trim();
      if (!mensaje) return;

      btnEnviar.disabled = true;
      btnEnviar.textContent = "Pensando...";
      if (btnCopiar) btnCopiar.hidden = true;
      respuesta.hidden = false;
      respuesta.textContent = "Escribiendo despacio...";

      try {
        var res = await fetch("https://tinta-y-pausa-ia.edrot1994.workers.dev", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ mensaje: mensaje })
        });
        var data = await res.json();
        if (!res.ok) {
          respuesta.textContent = "Hubo un inconveniente: " + (data.error || "Intentá de nuevo en un momento.");
        } else {
          respuesta.textContent = data.respuesta;
          if (btnCopiar) btnCopiar.hidden = false;
        }
      } catch (err) {
        respuesta.textContent = "No se pudo conectar con el asistente. Revisá tu conexión.";
      } finally {
        btnEnviar.disabled = false;
        btnEnviar.textContent = "Generar reflexión";
      }
    });

    if (btnCopiar) {
      btnCopiar.addEventListener("click", async function () {
        try {
          await navigator.clipboard.writeText(respuesta.textContent);
          btnCopiar.textContent = "¡Copiado!";
          setTimeout(function () { btnCopiar.textContent = "Copiar reflexión"; }, 2000);
        } catch (err) {}
      });
    }
  }

  /* ---------- Feed con filtros y búsqueda ---------- */
  function iniciarFeed() {
    var estado = { tipo: "todos", q: "" };
    var lista = $("#lista"), vacio = $("#vacio");
    function pintar() {
      var q = norm(estado.q.trim());
      var visibles = ordenados().filter(function (p) {
        if (estado.tipo !== "todos" && p.tipo !== estado.tipo) return false;
        if (!q) return true;
        return norm(p.titulo + " " + p.etiquetas.join(" ")).indexOf(q) !== -1;
      });
      lista.textContent = "";
      visibles.forEach(function (p) {
        var li = el("li", "item");
        var meta = el("div", "item-meta");
        meta.appendChild(el("span", "tipo", TIPOS[p.tipo]));
        meta.appendChild(el("span", null, fecha(p.fecha) + " · " + minutos(p) + " min"));
        var cuerpo = el("div");
        var h = el("h3"); var a = el("a", null, p.titulo);
        a.href = "./articulo.html?id=" + encodeURIComponent(p.id);
        h.appendChild(a);
        cuerpo.appendChild(h);
        cuerpo.appendChild(el("p", null, p.resumen));
        cuerpo.appendChild(etiquetas(p.etiquetas));
        li.appendChild(meta); li.appendChild(cuerpo);
        lista.appendChild(li);
      });
      vacio.hidden = visibles.length > 0;
    }
    document.querySelectorAll(".filtro").forEach(function (b) {
      b.addEventListener("click", function () {
        estado.tipo = b.dataset.tipo;
        document.querySelectorAll(".filtro").forEach(function (x) {
          x.setAttribute("aria-pressed", String(x === b));
        });
        pintar();
      });
    });
    $("#buscar").addEventListener("input", function (e) { estado.q = e.target.value; pintar(); });
    pintar();
  }

  /* ---------- Vista de lectura ---------- */
  function setMeta(sel, attr, val) { var m = $(sel); if (m) m.setAttribute(attr, val); }
  function iniciarLectura() {
    var cont = $("#lectura");
    var id = new URLSearchParams(location.search).get("id");
    var todos = ordenados();
    var i = todos.findIndex(function (p) { return p.id === id; });
    cont.textContent = "";
    if (i === -1) {
      var v = el("div", "vacio");
      v.appendChild(el("p", null, "No encontramos esa publicación. Puede que el enlace esté incompleto."));
      var volver = el("a", null, "Volver al inicio"); volver.href = "./index.html";
      v.appendChild(volver); cont.appendChild(v);
      return;
    }
    var p = todos[i];
    document.title = p.titulo + " · Tinta y Pausa";
    setMeta('meta[name="description"]', "content", p.resumen);
    setMeta('meta[property="og:title"]', "content", p.titulo);
    setMeta('meta[property="og:description"]', "content", p.resumen);

    var cab = el("header", "lectura-cab");
    cab.appendChild(el("span", "tipo", TIPOS[p.tipo]));
    cab.appendChild(el("h1", null, p.titulo));
    cab.appendChild(el("p", "meta", fecha(p.fecha) + " · " + minutos(p) + " min de lectura"));
    cont.appendChild(cab);

    var cuerpo = el("div", "cuerpo" + (p.tipo === "meditacion" ? " verso" : ""));
    p.contenido.forEach(function (t) {
      if (t.indexOf("## ") === 0) cuerpo.appendChild(el("h2", null, t.slice(3)));
      else if (t.indexOf("> ") === 0) cuerpo.appendChild(el("blockquote", null, t.slice(2)));
      else cuerpo.appendChild(el("p", null, t));
    });
    cont.appendChild(cuerpo);
    cont.appendChild(etiquetas(p.etiquetas));

    var pager = $("#pager");
    function enlace(post, rotulo, cls) {
      var a = el("a", cls); a.href = "./articulo.html?id=" + encodeURIComponent(post.id);
      a.appendChild(el("small", null, rotulo));
      a.appendChild(el("span", null, post.titulo));
      return a;
    }
    var anterior = todos[i + 1], siguiente = todos[i - 1];
    if (anterior) pager.appendChild(enlace(anterior, "Anterior", "ant"));
    if (siguiente) pager.appendChild(enlace(siguiente, "Siguiente", "sig"));
    pager.hidden = !(anterior || siguiente);
  }

  if (page === "home") { iniciarCita(); iniciarIA(); iniciarFeed(); }
  if (page === "articulo") iniciarLectura();
})();
