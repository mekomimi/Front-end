document.addEventListener("DOMContentLoaded", () => {
  fetch("./template/sidebar.html")
    .then(res => res.text())
    .then(html => {
      // 临时 DOM 解析 template
      const parser = new DOMParser();
      //传入解析的字符串
      //设置解析的格式为 text/html
      const doc = parser.parseFromString(html, "text/html");
      const template = doc.getElementById("sidebar-template");

      if (template) {
        const clone = template.content.cloneNode(true);
        // 插入到最前面
        //document.body.insertBefore(clone, document.body.firstChild);
        // 插入到指定位置
        document.getElementById("sidebar").appendChild(clone);


        // 定义切换逻辑
        window.toggleSidebar = function () {
          document.getElementById("sidebar").classList.toggle("collapsed");
        };
      }
    });
});
