var mostrarSidebar = !1,
  mostrarToolbar = !1,
  sideBar = document.getElementById("pnlMenuGroup"),
  sideIcono = document.getElementById("pnlMenuIcono"),
  panelContenido = document.getElementById("pnlContenido"),
  topbarMenuClick = !1,
  wrapper = $(document.body).find(".layout-wrapper"),
  topbar = this.wrapper.children(".topbar"),
  topbarMenu = this.topbar.children(".topbar-menu"),
  topbarItems = this.topbarMenu.children("li"),
  topbarMenuButton = document.getElementById("topbar-menu-button");
function mostrarOcultaSidebar() {
  mostrarSidebar
    ? ((sideBar.className = sideBar.className.replace(
        "fadeInLeft",
        "fadeOutLeft",
      )),
      (sideIcono.className = sideIcono.className.replace(
        "fadeOutLeft",
        "fadeInLeft",
      )),
      (panelContenido.className = panelContenido.className.replace(
        "expandido",
        "colapsado",
      )),
      (mostrarSidebar = !1))
    : ((sideBar.className = sideBar.className.replace(
        "fadeOutLeft",
        "fadeInLeft",
      )),
      (sideIcono.className = sideIcono.className.replace(
        "fadeInLeft",
        "fadeOutLeft",
      )),
      (panelContenido.className = panelContenido.className.replace(
        "colapsado",
        "expandido",
      )),
      (mostrarSidebar = !0));
}
function mostrarOcultarToolbar() {
  ((topbarMenuClick = !0),
    topbarMenu.find("ul").removeClass("fadeInDown fadeOutUp"),
    topbarMenu.hasClass("topbar-menu-visible")
      ? (console.log("si  hay datos"),
        topbarMenu.addClass("fadeInDown"),
        setTimeout(function () {
          topbarMenu.removeClass("fadeOutUp topbar-menu-visible");
        }, 500))
      : (console.log("no hay datos"),
        topbarMenu.addClass("topbar-menu-visible fadeInDown")));
}
function cargarMigas() {
  var a = $("#breadcrumb"),
    b = $("#nombre-item").val(),
    c = "";
  ((c = $('ul a[onclick*=\'"nombre":"' + b + "\"']")),
    c.addClass("ui-state-active"));
  var d = null;
  ((c = c.attr("onclick")) !== void 0 &&
    ((d = c.replace("clickMenu(", "")),
    (d = d.replace("])", "]")),
    (d = JSON.parse(d))),
    a.html(formarLinks(d, a)));
}
var formarLinks = function (a, b) {
  var c = b.html();
  return (
    void 0 !== a &&
      null !== a &&
      a.forEach((a) => {
        c +=
          a.url.trim() && 0 !== a.url.length
            ? `<span class='fa fa-chevron-right ng-star-inserted' /> 
			<a href='${a.url}' title='${a.nombre}' class="fuente-roboto" >${a.nombre}</a> 
			`
            : `<span class='fa fa-chevron-right ng-star-inserted'> 
			<span class="ui-outputlabel ui-widget color-fuente-azul-fuerte">${a.nombre}</span>
			</span>`;
      }),
    c
  );
};
function esEnError(a) {
  const b = document.querySelector("#" + a);
  return b.classList.contains("ui-state-error");
}
window.onload = function () {
  var a = document.getElementById("id_nombre_razon_social").innerText;
  (90 < a.length &&
    (document.getElementById("id_nombre_razon_social").innerHTML = a.substring(
      0,
      90,
    )),
    cargarMigas());
};
