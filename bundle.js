(() => {
  "use strict";
  var e = {
      669: (e, t, n) => {
        function o(e, t = "info", n = 3e3) {
          const o = document.createElement("div");
          (o.className = `popup popup-${t}`),
            Object.assign(o.style, {
              position: "fixed",
              top: "20px",
              left: "50%",
              transform: "translateX(-50%)",
              padding: "12px 20px",
              borderRadius: "8px",
              color: "white",
              fontSize: "14px",
              fontWeight: "500",
              zIndex: "10000000",
              maxWidth: "400px",
              textAlign: "center",
              boxShadow: "0 4px 12px rgba(0, 0, 0, 0.3)",
              opacity: "0",
              transform: "translateX(-50%) translateY(-20px)",
              transition: "opacity 0.3s ease, transform 0.3s ease",
            });
          const r = {
              success: { background: "#28a745", border: "1px solid #1e7e34" },
              error: { background: "#dc3545", border: "1px solid #c82333" },
              warning: {
                background: "#ffc107",
                border: "1px solid #e0a800",
                color: "#212529",
              },
              info: { background: "#17a2b8", border: "1px solid #138496" },
            },
            s = r[t] || r.info;
          return (
            Object.assign(o.style, s),
            (o.textContent = e),
            document.body.appendChild(o),
            requestAnimationFrame(() => {
              (o.style.opacity = "1"),
                (o.style.transform = "translateX(-50%) translateY(0)");
            }),
            setTimeout(() => {
              (o.style.opacity = "0"),
                (o.style.transform = "translateX(-50%) translateY(-20px)"),
                setTimeout(() => {
                  o.parentNode && o.remove();
                }, 300);
            }, n),
            o
          );
        }
        n.d(t, { showPopup: () => o });
      },
    },
    t = {};
  function n(o) {
    var r = t[o];
    if (void 0 !== r) return r.exports;
    var s = (t[o] = { exports: {} });
    return e[o](s, s.exports, n), s.exports;
  }
  (n.d = (e, t) => {
    for (var o in t)
      n.o(t, o) &&
        !n.o(e, o) &&
        Object.defineProperty(e, o, { enumerable: !0, get: t[o] });
  }),
    (n.o = (e, t) => Object.prototype.hasOwnProperty.call(e, t));
  const o = [
      "script",
      "style",
      "input",
      "noscript",
      "next-route-announcer",
      "svg",
      "button",
      "path",
      "img",
      "meta",
      "picture",
      "header",
      "footer",
      "br",
      "iframe",
    ],
    r = ["digi-shield", "selector-parser-widget"],
    s = [
      "retailRocketContainer",
      "digi-recs",
      "digi-dolyame-product",
      "digi-dolyame-scheme-plus__list-item__price",
      "swiper",
    ],
    a = ["chkcodeform"],
    i = {
      productPageKeyWordsConfig: {
        id: {
          leafAnalyzatorsKeyWords: {
            contentAnalyzators: { keyWords: ["артикул"], dataType: "content" },
            idAnalyzators: { keyWords: [], dataType: "id" },
          },
          nodeAnalyzatorsKeyWords: {
            classAnalyzators: {
              keyWords: ["id", "sku", "articul"],
              dataType: "class",
            },
          },
        },
        name: {
          leafAnalyzatorsKeyWords: {
            contentAnalyzators: { keyWords: [], dataType: "content" },
            idAnalyzators: {
              keyWords: ["productName, pagetitle2"],
              dataType: "id",
            },
          },
          nodeAnalyzatorsKeyWords: {
            classAnalyzators: {
              keyWords: [
                "name",
                "title",
                "productHeader",
                "label",
                "productName",
              ],
              dataType: "class",
            },
          },
        },
        price: {
          leafAnalyzatorsKeyWords: {
            contentAnalyzators: { keyWords: [], dataType: "content" },
            idAnalyzators: { keyWords: [], dataType: "id" },
          },
          nodeAnalyzatorsKeyWords: {
            classAnalyzators: {
              keyWords: ["price", "product", "cost"],
              dataType: "class",
            },
          },
        },
      },
      instantSearchConfig: {
        site_search: {
          idAnalyzators: { keyWords: [], dataType: "id" },
          classAnalyzators: { keyWords: [], dataType: "class" },
        },
        open_is_button: {
          idAnalyzators: { keyWords: [], dataType: "id" },
          classAnalyzators: { keyWords: [], dataType: "class" },
        },
        close_by_click_outside: {},
        submit_button: {
          idAnalyzators: { keyWords: [], dataType: "id" },
          classAnalyzators: { keyWords: [], dataType: "class" },
        },
        position: {},
        container: {},
        position_mob: {},
      },
      customConfig: {},
    };
  class l {
    static _ancestorNode = null;
    static set ancestorNode(e) {
      l._ancestorNode = e;
    }
    static get ancestorNode() {
      return l._ancestorNode;
    }
    constructor(e) {
      this.node = e;
    }
    goUp() {
      return new l(this.node.parentElement);
    }
    goDown() {
      return new l(this.node.firstElementChild);
    }
    goAside() {
      return new l(this.node.nextElementSibling);
    }
    checkSiblings() {
      return !!this.node.nextElementSibling;
    }
    isRestricted = () =>
      o.includes(this.node.tagName.toLowerCase()) ||
      r.includes(this.node.id) ||
      a.includes(this.node.name) ||
      s.some((e) => Array.from(this.node.classList).includes(e));
    validate() {
      return this.isRestricted() || !this.hasText()
        ? this.findNextNode().validate()
        : this;
    }
    isLeaf() {
      return !this.node.children.length;
    }
    getFirstChild() {
      return this.goDown();
    }
    findNextNode() {
      return this.node === l.ancestorNode.node
        ? this
        : this.checkSiblings()
        ? this.goAside()
        : this.goUp().findNextNode();
    }
    getData(e) {
      switch (e) {
        case "content":
          return this.getText().toLowerCase();
        case "id":
          return this.getId();
        case "class":
          return this.getClassNames();
        case "dataAttributes":
          return this.getDataAttributes();
      }
    }
    hasText() {
      return !!this.node.textContent.trim().length;
    }
    getText() {
      return this.node.textContent.trim().length
        ? this.node.textContent.replace(/\s+/g, " ").trim()
        : "";
    }
    getClassNames() {
      return this.node.classList.value.replace(/\s+/g, " ").trim() ?? "";
    }
    getId() {
      return this.node.id;
    }
    getDataAttributes() {
      return this.node.dataset ?? [];
    }
  }
  class c {
    constructor(e) {
      this.keyWords = e;
    }
    getScore(e) {
      return e.reduce((e, t) => (this.keyWords.includes(t) ? (e += 1) : e), 0);
    }
    hasKeyWords(e) {
      return !!e.length && this.keyWords.some((t) => e.includes(t));
    }
    splitTextIntoTokens(e) {
      return e
        .replace(/[:_]/g, " ")
        .replace(/\s+/g, " ")
        .replaceAll("-", " ")
        .split(" ");
    }
    analyze(e) {
      const t = this.splitTextIntoTokens(e);
      return this.getScore(t);
    }
  }
  const d = (e, t) => {
    if (e)
      return Object.values(e).map((e) => {
        const { keyWords: n, dataType: o } = e;
        if (n) return [new t(n), o];
      });
  };
  var p = n(669);
  const u = (e) => {
      const t = e.split("__");
      if (t.length < 2) return !1;
      const n = t.slice(-1)[0];
      if ("" === n) return !1;
      const o = /\b\w*[A-Z]{2}\w*\b/g.test(n),
        r = /[aeiou]/i.test(n),
        s = /[bcdfghjklmnpqrstvwxyz]/i.test(n);
      return (
        /\d/.test(n) ||
        o ||
        !r ||
        !s ||
        (function (e) {
          const t = e.toLowerCase();
          return /q[bcdfghjklmnoprstvwxyz]|[bcdfghjklmnpqrstvwxyz]q|j[bcdfghjklnopqrstuvwxz]|[bfkpvw]j|b[pz]|f[pq]|k[qz]|v[qz]|w[qz]|x[jkqvwxz]|c[qz]/.test(
            t
          );
        })(n) ||
        ((e) => {
          const t = (function (e) {
            return e.includes("_")
              ? e.split("_")
              : e.replace(/([a-z])([A-Z])/g, "$1 $2").split(" ");
          })(e);
          return t.some(
            (e) =>
              !(function (e) {
                return (
                  !!new Set([
                    "is",
                    "no",
                    "in",
                    "on",
                    "up",
                    "go",
                    "at",
                    "js",
                    "sr",
                    "ui",
                    "el",
                    "id",
                    "lg",
                    "md",
                    "sm",
                    "xl",
                    "px",
                    "em",
                  ]).has(e.toLowerCase()) || e.length > 2
                );
              })(e)
          );
        })(n)
      );
    },
    y = (e) => 1 === document.querySelectorAll(e).length,
    m = (e, t) => {
      if (!t) return !0;
      const n = t + e,
        o = document.querySelectorAll(n);
      return !!o && document.querySelectorAll(t).length !== o.length;
    },
    h = (e) => {
      const t = (e) => /[:\[\]]/.test(e);
      let n = [];
      const o = e.getAttribute("id");
      if (y(o)) return o;
      o && n.push(`#${o}`);
      const r = Array.from(e.classList);
      if (r.length)
        for (const e of r)
          if (!t(e) && m(`.${e}`, n.join(""))) {
            if (u(e)) {
              const t = e.split("__");
              t.splice(-1);
              const o = t.join("__");
              n.push(`[class*='${o}']`);
              continue;
            }
            n.push(`.${e}`);
          }
      return n.length || n.push(e.tagName.toLowerCase()), n.join("");
    },
    g = (e) => {
      let t = e,
        n = "";
      try {
        do {
          let e = t.parentElement,
            o = Array.from(e.children).findIndex((e) => e === t),
            r = h(t),
            s = `:nth-child(${o + 1})`,
            a = m(s, r) ? r + s : r;
          (n = n ? `${a} > ${n}` : `${a}`), (t = e);
        } while (!y(n));
      } catch (e) {
        console.error("specific selector not found");
      }
      if (n && !y(n)) {
        const e = document.querySelectorAll(n).length;
        (0, p.showPopup)(
          `Внимание: Селектор не уникален. Найдено ${e} элементов с таким селектором`,
          "warning",
          4e3
        );
      }
      return n;
    };
  function f(e) {
    if (!e || !e.isConnected) return;
    const t = e.parentElement;
    t.style.position = "relative";
    const n = e.getBoundingClientRect(),
      o = t.getBoundingClientRect(),
      r = document.createElement("div");
    (r.style.cssText = `\n    position: absolute;\n    top: ${
      n.top - o.top
    }px;\n    left: ${n.left - o.left}px;\n    width: ${
      n.width
    }px;\n    height: ${
      n.height
    }px;\n    background-color: rgba(255, 0, 0, 0.3);\n    pointer-events: none;\n    z-index: 9999998;\n    border-radius: 2px;\n    opacity: 0;\n    transition: opacity 0.2s ease;\n  `),
      t.appendChild(r),
      requestAnimationFrame(() => {
        r.style.opacity = "1";
      }),
      setTimeout(() => {
        (r.style.transition = "opacity 0.3s ease"),
          (r.style.opacity = "0"),
          setTimeout(() => {
            r.parentNode && r.remove();
          }, 300);
      }, 2e3);
  }
  const b = (e, t) => {
      const n = [];
      return (
        e.forEach(([e, o]) => {
          if (e) {
            const r = t.getData(o),
              s = e.analyze(r);
            s && n.push({ analizatorType: o, score: s });
          }
        }),
        n
      );
    },
    x = (e, t, n) =>
      t.map((t) => {
        const { analizatorType: o, score: r } = t;
        return { parameter: e, analizatorType: o, node: n, score: r };
      });
  function v(e = "Новый параметр", t = !0, o = null) {
    const r = document.createElement("div");
    (r.className = "parameter-wrapper"),
      Object.assign(r.style, {
        display: "flex",
        flexDirection: "column",
        gap: "4px",
        width: "calc(50% - 15px)",
        minWidth: "200px",
      });
    const s = document.createElement("div");
    Object.assign(s.style, {
      display: "flex",
      alignItems: "center",
      gap: "8px",
    });
    const a = document.createElement("label");
    (a.textContent = e),
      (a.title = "Кликните для редактирования названия"),
      Object.assign(a.style, {
        fontSize: "12px",
        color: t ? "#ffcc00" : "#a0a0a0",
        fontWeight: "500",
        whiteSpace: "nowrap",
        overflow: "hidden",
        textOverflow: "ellipsis",
        flex: "1",
        display: t ? "none" : "block",
        cursor: "pointer",
        padding: "2px 4px",
        borderRadius: "4px",
        transition: "background-color 0.2s",
      });
    const i = document.createElement("input");
    (i.type = "text"),
      (i.value = e),
      (i.placeholder = "Введите название параметра"),
      Object.assign(i.style, {
        fontSize: "12px",
        color: "#ffcc00",
        fontWeight: "500",
        background: "transparent",
        border: "1px solid #333333",
        borderRadius: "4px",
        padding: "2px 6px",
        outline: "none",
        display: t ? "block" : "none",
        flex: "1",
      });
    const l = document.createElement("button");
    (l.innerHTML =
      '\n    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">\n      <polyline points="20 6 9 17 4 12"></polyline>\n    </svg>\n  '),
      Object.assign(l.style, {
        width: "20px",
        height: "20px",
        borderRadius: "50%",
        background: "#8a2be2",
        color: "white",
        border: "none",
        cursor: "pointer",
        display: t ? "flex" : "none",
        alignItems: "center",
        justifyContent: "center",
        padding: "0",
        transition: "background 0.2s, transform 0.1s",
        flexShrink: "0",
      }),
      l.addEventListener("mouseenter", () => {
        (l.style.background = "#7a1bb8"), (l.style.transform = "scale(1.1)");
      }),
      l.addEventListener("mouseleave", () => {
        (l.style.background = "#8a2be2"), (l.style.transform = "scale(1)");
      }),
      a.addEventListener("mouseenter", () => {
        a.style.backgroundColor = "#333333";
      }),
      a.addEventListener("mouseleave", () => {
        a.style.backgroundColor = "transparent";
      }),
      a.addEventListener("click", () => {
        (a.style.display = "none"),
          (i.style.display = "block"),
          (l.style.display = "flex"),
          i.focus(),
          i.select();
      });
    const c = document.createElement("button");
    (c.innerHTML =
      '\n    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">\n      <polyline points="3,6 5,6 21,6"></polyline>\n      <path d="M19,6v14a2,2 0 0,1 -2,2H7a2,2 0 0,1 -2,-2V6m3,0V4a2,2 0 0,1 2,-2h4a2,2 0 0,1 2,2v2"></path>\n      <line x1="10" y1="11" x2="10" y2="17"></line>\n      <line x1="14" y1="11" x2="14" y2="17"></line>\n    </svg>\n  '),
      Object.assign(c.style, {
        width: "20px",
        height: "20px",
        borderRadius: "50%",
        background: "#dc3545",
        color: "white",
        border: "none",
        cursor: "pointer",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "0",
        transition: "background 0.2s, transform 0.1s",
        flexShrink: "0",
      }),
      c.addEventListener("mouseenter", () => {
        (c.style.background = "#c82333"), (c.style.transform = "scale(1.1)");
      }),
      c.addEventListener("mouseleave", () => {
        (c.style.background = "#dc3545"), (c.style.transform = "scale(1)");
      }),
      c.addEventListener("click", () => {
        if (
          confirm("Удалить этот параметр?") &&
          (r.remove(), o && 0 === o.children.length)
        ) {
          const e = document.createElement("p");
          (e.id = "placeholder-text"),
            (e.textContent =
              'Нажмите на кнопку "Поиск элементов", здесь появятся селекторы'),
            Object.assign(e.style, {
              flex: "1 1 100%",
              color: "#888888",
              fontStyle: "italic",
              padding: "12px 0",
              textAlign: "center",
              margin: "0",
            }),
            o.appendChild(e);
        }
      }),
      l.addEventListener("click", () => {
        const e = i.value.trim() || "Новый параметр";
        (a.textContent = e),
          (a.title = "Кликните для редактирования названия"),
          (a.style.color = "#a0a0a0"),
          (i.style.color = "#a0a0a0"),
          (i.style.borderColor = "#333333"),
          (i.style.display = "none"),
          (l.style.display = "none"),
          (a.style.display = "block");
      }),
      i.addEventListener("keypress", (e) => {
        "Enter" === e.key && l.click();
      }),
      i.addEventListener("keydown", (e) => {
        "Escape" === e.key && ((i.value = a.textContent), l.click());
      }),
      s.appendChild(a),
      s.appendChild(c),
      s.appendChild(i),
      s.appendChild(l);
    const d = document.createElement("div");
    (d.className = "selector-picker-wrapper"),
      Object.assign(d.style, {
        position: "relative",
        display: "flex",
        alignItems: "center",
        gap: "8px",
        background: "#333333",
        borderRadius: "50px",
        padding: "2px",
      });
    const p = document.createElement("input");
    (p.type = "text"),
      (p.value = ""),
      (p.placeholder = "Введите CSS-селектор..."),
      (p.readOnly = !1),
      (p.title = "Введите CSS-селектор для этого параметра"),
      Object.assign(p.style, {
        padding: "8px 12px",
        fontSize: "13px",
        border: "none",
        borderRadius: "50px",
        background: "transparent",
        color: "#e0e0e0",
        fontFamily: "monospace",
        cursor: "text",
        flex: "1",
        minWidth: "0",
        outline: "none",
        cursor: "pointer",
      }),
      p.addEventListener("click", (e) => {
        e.stopPropagation(), e.preventDefault();
        const t = p.value.trim();
        if (t)
          try {
            const e = document.querySelectorAll(t);
            if (0 === e.length)
              return void console.warn("Элементы по селектору не найдены:", t);
            1 === e.length &&
              e[0].scrollIntoView({ behavior: "smooth", block: "center" }),
              Array.from(e).forEach((e) => {
                f(e);
              });
          } catch (e) {
            console.error("Ошибка при выполнении селектора:", e);
          }
      });
    const u = (function (e) {
        const t = document.createElement("button");
        return (
          (t.className = "copy-button"),
          (t.innerHTML =
            '\n    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">\n      <rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect>\n      <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>\n    </svg>\n  '),
          Object.assign(t.style, {
            width: "26px",
            height: "26px",
            borderRadius: "50%",
            background: "transparent",
            border: "none",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "#e0e0e0",
            padding: "0",
            marginRight: "4px",
            transition: "color 0.2s, transform 0.1s",
          }),
          t.addEventListener("mouseenter", () => {
            (t.style.color = "#ffffff"), (t.style.transform = "scale(1.1)");
          }),
          t.addEventListener("mouseleave", () => {
            (t.style.color = "#e0e0e0"), (t.style.transform = "scale(1)");
          }),
          t.addEventListener("mousedown", () => {
            t.style.transform = "scale(0.95)";
          }),
          t.addEventListener("mouseup", () => {
            t.style.transform = "scale(1.1)";
          }),
          t.addEventListener("click", async (o) => {
            o.stopPropagation();
            try {
              await navigator.clipboard.writeText(e.value);
              const o = t.innerHTML;
              (t.innerHTML =
                '\n        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">\n          <polyline points="20 6 9 17 4 12"></polyline>\n        </svg>\n      '),
                (t.style.color = "#2ea043");
              const { showPopup: r } = await Promise.resolve().then(
                n.bind(n, 669)
              );
              r("Селектор скопирован в буфер обмена!", "success", 2e3),
                setTimeout(() => {
                  (t.innerHTML = o),
                    (t.style.color = "#e0e0e0"),
                    (t.style.transform = "scale(1)");
                }, 1500);
            } catch (e) {
              console.error("Не удалось скопировать:", e);
              const { showPopup: t } = await Promise.resolve().then(
                n.bind(n, 669)
              );
              t("Ошибка копирования в буфер обмена", "error", 3e3);
            }
          }),
          t
        );
      })(p),
      y = (function (e, t) {
        const n = document.createElement("button");
        return (
          (n.className = "edit-button"),
          (n.innerHTML =
            '\n    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">\n      <path d="M12 20h9"></path>\n      <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"></path>\n    </svg>\n  '),
          Object.assign(n.style, {
            width: "26px",
            height: "26px",
            borderRadius: "50%",
            background: "transparent",
            border: "none",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "#a0a0a0",
            padding: "0",
            marginLeft: "4px",
            transition: "color 0.2s, transform 0.1s",
          }),
          n.addEventListener("mouseenter", () => {
            (n.style.color = "#ffffff"), (n.style.transform = "scale(1.1)");
          }),
          n.addEventListener("mouseleave", () => {
            (n.style.color = "#a0a0a0"), (n.style.transform = "scale(1)");
          }),
          n.addEventListener("mousedown", () => {
            n.style.transform = "scale(0.95)";
          }),
          n.addEventListener("mouseup", () => {
            n.style.transform = "scale(1)";
          }),
          n.addEventListener("click", (o) => {
            function r(e, t, n) {
              const o = document.createElement("button");
              return (
                (o.textContent = t),
                (o.title = n),
                o.setAttribute("data-direction", e),
                Object.assign(o.style, {
                  width: "20px",
                  height: "20px",
                  borderRadius: "50%",
                  background: "#666666",
                  color: "white",
                  border: "none",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  padding: "0",
                  fontSize: "12px",
                  fontWeight: "bold",
                  transition: "background 0.2s, transform 0.1s",
                  flexShrink: "0",
                }),
                o.addEventListener("mouseenter", () => {
                  o.disabled ||
                    ((o.style.background = "#777777"),
                    (o.style.transform = "scale(1.1)"));
                }),
                o.addEventListener("mouseleave", () => {
                  o.disabled ||
                    ((o.style.background = "#666666"),
                    (o.style.transform = "scale(1)"));
                }),
                o.addEventListener("mousedown", () => {
                  o.disabled || (o.style.transform = "scale(0.95)");
                }),
                o.addEventListener("mouseup", () => {
                  o.disabled || (o.style.transform = "scale(1.1)");
                }),
                o
              );
            }
            o.stopPropagation(), (e.readOnly = !1), (e.style.color = "#ffcc00");
            const s = t.getBoundingClientRect(),
              a = document.createElement("div");
            Object.assign(a.style, {
              position: "absolute",
              left: `${s.width + 5}px`,
              display: "flex",
              flexDirection: "column",
              gap: "5px",
            });
            const i = r("up", "↑", "Перейти к родительскому элементу"),
              l = r("down", "↓", "Перейти к дочернему элементу");
            l.disabled = !0;
            const c = (e) => {
              e.disabled
                ? ((e.style.background = "#333333"),
                  (e.style.color = "#666666"),
                  (e.style.cursor = "not-allowed"),
                  (e.style.opacity = "0.5"))
                : ((e.style.background = "#666666"),
                  (e.style.color = "white"),
                  (e.style.cursor = "pointer"),
                  (e.style.opacity = "1"));
            };
            c(l), a.appendChild(i), a.appendChild(l);
            const d = e.value,
              p = d ? document.querySelector(d) : "",
              u = [];
            u.push(p), t.appendChild(a);
            const y = (e) => {
              e.preventDefault(), e.stopPropagation();
            };
            document.body.addEventListener("click", y, !0),
              document.body.addEventListener("mousedown", y, !0),
              document.body.addEventListener("mouseup", y, !0),
              document.body.addEventListener("contextmenu", y, !0);
            const m = (t) => {
              if (
                (((t) => {
                  if (t.target !== i && t.target !== l) return;
                  if (!e.value) return;
                  const n = u.slice(-1)[0];
                  let o;
                  if (t.target === i) {
                    const e = n.parentElement;
                    (o = g(e)), f(e), u.push(e);
                  }
                  if (t.target === l) {
                    const e = u.slice(-2)[0];
                    (o = g(e)), f(e), u.splice(-1);
                  }
                  (l.disabled = 1 === u.length), c(l), (e.value = o);
                })(t),
                (e.contains(t.target) || a.contains(t.target)) &&
                  "click" === t.type)
              )
                return;
              const o = document.querySelector("#selector-parser-widget"),
                r = t.target;
              if (
                r &&
                r !== document.body &&
                !n.contains(r) &&
                "click" === t.type &&
                !o.contains(r)
              ) {
                const t = g(r);
                (e.value = t),
                  (e.title = r.textContent?.trim().substring(0, 100) || t),
                  f(r);
              }
              (e.readOnly = !0),
                (e.style.color = "#e0e0e0"),
                document.body.removeEventListener("click", m, !0),
                document.body.removeEventListener("click", y, !0),
                document.body.removeEventListener("mousedown", y, !0),
                document.body.removeEventListener("mouseup", y, !0),
                document.body.removeEventListener("contextmenu", y, !0),
                a.remove();
            };
            document.body.addEventListener("click", m, !0),
              document.body.addEventListener("keypress", (e) => {
                "Enter" === e.key && m(e);
              }),
              document.body.addEventListener("keydown", (e) => {
                "Escape" === e.key && m(e);
              }),
              e.focus();
          }),
          n
        );
      })(p, d);
    return (
      d.appendChild(y),
      d.appendChild(p),
      d.appendChild(u),
      r.appendChild(s),
      r.appendChild(d),
      r
    );
  }
  function k() {
    const e = (function () {
      const e = document.createElement("button");
      return (
        (e.id = "selector-expand-btn"),
        (e.textContent = "🔍"),
        (e.title = "Развернуть виджет поиска селекторов"),
        Object.assign(e.style, {
          position: "fixed",
          top: "30px",
          right: "30px",
          width: "48px",
          height: "48px",
          borderRadius: "50%",
          background: "#8a2be2",
          color: "white",
          border: "none",
          cursor: "pointer",
          fontSize: "18px",
          boxShadow: "0 4px 12px rgba(138, 43, 226, 0.4)",
          zIndex: "9999999",
          display: "none",
          opacity: "0",
          transform: "scale(0.8)",
          transition: "opacity 0.3s ease, transform 0.3s ease, box-shadow 0.2s",
        }),
        e.addEventListener("mouseenter", () => {
          (e.style.transform = "scale(1.1)"),
            (e.style.boxShadow = "0 6px 16px rgba(138, 43, 226, 0.6)");
        }),
        e.addEventListener("mouseleave", () => {
          (e.style.transform = "scale(1)"),
            (e.style.boxShadow = "0 4px 12px rgba(138, 43, 226, 0.4)");
        }),
        e
      );
    })();
    document.body.appendChild(e);
    const t = (function () {
        const e = document.createElement("div");
        return (
          (e.id = "selector-parser-widget"),
          Object.assign(e.style, {
            position: "fixed",
            top: "20px",
            right: "20px",
            zIndex: "9999999",
            background: "#1a1a1a",
            padding: "30px",
            borderRadius: "12px",
            boxShadow: "0 8px 32px rgba(0, 0, 0, 0.4)",
            fontFamily:
              "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
            maxHeight: "85vh",
            overflow: "auto",
            fontSize: "14px",
            border: "1px solid #333333",
            color: "#e0e0e0",
            maxWidth: "500px",
            minWidth: "500px",
            width: "auto",
            opacity: "1",
            transform: "scale(1)",
            transition: "opacity 0.3s ease, transform 0.3s ease",
          }),
          e
        );
      })(),
      { header: n, collapseBtn: o } = (function () {
        const e = document.createElement("div");
        Object.assign(e.style, {
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "16px",
          cursor: "move",
        });
        const t = document.createElement("h3");
        (t.textContent = "Поиск селекторов"),
          Object.assign(t.style, {
            margin: "0",
            color: "#ffffff",
            fontSize: "18px",
            fontWeight: "600",
          });
        const n = document.createElement("button");
        return (
          (n.textContent = "−"),
          (n.title = "Свернуть"),
          Object.assign(n.style, {
            width: "24px",
            height: "24px",
            borderRadius: "50%",
            background: "#333333",
            color: "#e0e0e0",
            border: "none",
            cursor: "pointer",
            fontSize: "14px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexShrink: "0",
          }),
          e.appendChild(t),
          e.appendChild(n),
          { header: e, collapseBtn: n }
        );
      })();
    t.appendChild(n);
    const { label: r, select: s } = (function () {
      const e = document.createElement("label");
      (e.textContent = "Тип страницы:"),
        Object.assign(e.style, {
          display: "block",
          marginBottom: "8px",
          fontWeight: "500",
          color: "#b0b0b0",
          fontSize: "13px",
        });
      const t = document.createElement("select");
      return (
        (t.id = "page-type"),
        Object.assign(t.style, {
          width: "100%",
          padding: "10px 30px 10px 12px",
          marginBottom: "20px",
          border: "1px solid #333333",
          borderRadius: "50px",
          fontSize: "14px",
          background: "#252525",
          color: "#e0e0e0",
          cursor: "pointer",
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpolyline points='6 9 12 15 18 9' fill='none' stroke='%23e0e0e0' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E\")",
          backgroundRepeat: "no-repeat",
          backgroundPosition: "right 12px center",
          backgroundSize: "20px 15px",
          paddingRight: "36px",
          appearance: "none",
        }),
        Object.keys(i).forEach((e) => {
          const n = document.createElement("option");
          (n.value = e), (n.textContent = e), t.appendChild(n);
        }),
        { label: e, select: t }
      );
    })();
    t.appendChild(r), t.appendChild(s);
    const {
      searchLabel: a,
      searchInput: u,
      searchButtonsDiv: y,
      pasteBtn: m,
      searchBtn: h,
    } = (function () {
      const e = document.createElement("label");
      (e.textContent = "Поиск по селектору:"),
        Object.assign(e.style, {
          display: "block",
          marginBottom: "8px",
          fontWeight: "500",
          color: "#b0b0b0",
          fontSize: "13px",
        });
      const t = document.createElement("input");
      (t.type = "text"),
        (t.placeholder = "Введите CSS-селектор..."),
        Object.assign(t.style, {
          width: "100%",
          padding: "10px",
          marginBottom: "12px",
          border: "1px solid #333333",
          borderRadius: "50px",
          fontSize: "14px",
          background: "#252525",
          color: "#e0e0e0",
          fontFamily: "monospace",
        });
      const n = document.createElement("div");
      Object.assign(n.style, {
        display: "flex",
        gap: "12px",
        marginBottom: "20px",
      });
      const o = document.createElement("button");
      (o.textContent = "Вставить из буфера"),
        Object.assign(o.style, {
          flex: "1",
          padding: "10px",
          background: "#444444",
          color: "white",
          border: "none",
          borderRadius: "50px",
          cursor: "pointer",
          fontWeight: "600",
          fontSize: "13px",
          transition: "background 0.2s, transform 0.1s",
          boxShadow: "0 2px 4px rgba(68,68,68,0.3)",
        });
      const r = document.createElement("button");
      return (
        (r.textContent = "Поиск"),
        Object.assign(r.style, {
          flex: "1",
          padding: "10px",
          background: "#8a2be2",
          color: "white",
          border: "none",
          borderRadius: "50px",
          cursor: "pointer",
          fontWeight: "600",
          fontSize: "13px",
          transition: "background 0.2s, transform 0.1s",
          boxShadow: "0 2px 4px rgba(138,43,226,0.3)",
        }),
        n.appendChild(o),
        n.appendChild(r),
        {
          searchLabel: e,
          searchInput: t,
          searchButtonsDiv: n,
          pasteBtn: o,
          searchBtn: r,
        }
      );
    })();
    t.appendChild(a), t.appendChild(u), t.appendChild(y);
    const {
      resultsHeaderContainer: k,
      resultsContainer: E,
      addParamBtn: C,
      clearAllBtn: L,
    } = (function () {
      const e = document.createElement("div");
      Object.assign(e.style, {
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        margin: "0 0 16px 0",
        borderBottom: "1px solid #333333",
        paddingBottom: "8px",
      });
      const t = document.createElement("div");
      Object.assign(t.style, {
        display: "flex",
        alignItems: "center",
        gap: "8px",
      });
      const n = document.createElement("h4");
      (n.textContent = "Найденные селекторы:"),
        Object.assign(n.style, {
          margin: "0",
          color: "#ffffff",
          fontSize: "16px",
          fontWeight: "600",
        });
      const o = document.createElement("button");
      (o.textContent = "+"),
        (o.title = "Добавить новый параметр"),
        Object.assign(o.style, {
          width: "20px",
          height: "20px",
          padding: "0",
          borderRadius: "50%",
          background: "#8a2be2",
          fontFamily: "Arial, sans-serif",
          lineHeight: "1",
          color: "white",
          border: "none",
          cursor: "pointer",
          fontSize: "18px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          transition: "background 0.2s, transform 0.1s",
          boxShadow: "0 2px 4px rgba(138,43,226,0.3)",
        });
      const r = document.createElement("button");
      (r.innerHTML =
        '\n    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">\n      <polyline points="3,6 5,6 21,6"></polyline>\n      <path d="M19,6v14a2,2 0 0,1 -2,2H7a2,2 0 0,1 -2,-2V6m3,0V4a2,2 0 0,1 2,-2h4a2,2 0 0,1 2,2v2"></path>\n      <line x1="10" y1="11" x2="10" y2="17"></line>\n      <line x1="14" y1="11" x2="14" y2="17"></line>\n    </svg>\n  '),
        (r.title = "Очистить все селекторы"),
        Object.assign(r.style, {
          width: "20px",
          height: "20px",
          padding: "0",
          borderRadius: "50%",
          background: "#dc3545",
          color: "white",
          border: "none",
          cursor: "pointer",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          transition: "background 0.2s, transform 0.1s",
          boxShadow: "0 2px 4px rgba(220,53,69,0.3)",
        }),
        t.appendChild(n),
        t.appendChild(o);
      const s = document.createElement("div");
      Object.assign(s.style, { display: "flex", alignItems: "center" }),
        s.appendChild(r),
        e.appendChild(t),
        e.appendChild(s);
      const a = document.createElement("div");
      return (
        (a.id = "results-container"),
        Object.assign(a.style, {
          display: "flex",
          flexWrap: "wrap",
          columnGap: "30px",
          rowGap: "16px",
          margin: "16px 0",
          minHeight: "30px",
        }),
        {
          resultsHeaderContainer: e,
          resultsContainer: a,
          addParamBtn: o,
          clearAllBtn: r,
        }
      );
    })();
    t.appendChild(k), t.appendChild(E);
    const {
      buttonsDiv: j,
      parseBtn: S,
      downloadBtn: z,
    } = (function () {
      const e = document.createElement("div");
      Object.assign(e.style, {
        display: "flex",
        gap: "12px",
        marginTop: "16px",
      });
      const t = document.createElement("button");
      (t.id = "parse-btn"),
        (t.textContent = "Поиск селекторов"),
        Object.assign(t.style, {
          flex: "1",
          padding: "12px",
          background: "#8a2be2",
          color: "white",
          border: "none",
          borderRadius: "50px",
          cursor: "pointer",
          fontWeight: "600",
          fontSize: "14px",
          transition: "background 0.2s, transform 0.1s",
          boxShadow: "0 2px 4px rgba(138,43,226,0.3)",
        });
      const n = document.createElement("button");
      return (
        (n.id = "download-btn"),
        (n.textContent = "Скачать конфиг"),
        Object.assign(n.style, {
          flex: "1",
          padding: "12px",
          background: "#666666",
          color: "white",
          border: "none",
          borderRadius: "50px",
          cursor: "pointer",
          fontWeight: "600",
          fontSize: "14px",
          transition: "background 0.2s, transform 0.1s",
          boxShadow: "0 2px 4px rgba(102,102,102,0.3)",
        }),
        e.appendChild(t),
        e.appendChild(n),
        { buttonsDiv: e, parseBtn: t, downloadBtn: n }
      );
    })();
    t.appendChild(j),
      document.body.appendChild(t),
      (function (e, t) {
        const n = i[e.value];
        n &&
          Object.keys(n).length > 0 &&
          Object.keys(n).forEach((e) => {
            const n = v(e, !1, t);
            t.appendChild(n);
          });
      })(s, E),
      (function (e) {
        const {
          expandButton: t,
          container: n,
          collapseBtn: o,
          select: r,
          resultsContainer: s,
          searchInput: a,
          pasteBtn: u,
          searchBtn: y,
          addParamBtn: m,
          clearAllBtn: h,
          parseBtn: k,
          downloadBtn: E,
        } = e;
        o.addEventListener("click", () =>
          (function (e, t) {
            (e.style.opacity = "0"),
              (e.style.transform = "scale(0.95)"),
              setTimeout(() => {
                (e.style.display = "none"),
                  (t.style.display = "block"),
                  setTimeout(() => {
                    (t.style.opacity = "1"), (t.style.transform = "scale(1)");
                  }, 10);
              }, 300);
          })(n, t)
        ),
          t.addEventListener("click", () =>
            (function (e, t) {
              (t.style.opacity = "0"),
                (t.style.transform = "scale(0.8)"),
                setTimeout(() => {
                  (t.style.display = "none"),
                    (e.style.display = "block"),
                    (e.style.opacity = "0"),
                    (e.style.transform = "scale(0.95)"),
                    requestAnimationFrame(() => {
                      (e.style.opacity = "1"), (e.style.transform = "scale(1)");
                    });
                }, 300);
            })(n, t)
          ),
          r.addEventListener("change", () =>
            (function (e, t) {
              t.innerHTML = "";
              const n = e.value,
                o = i[n];
              if (o && Object.keys(o).length > 0)
                Object.keys(o).forEach((e) => {
                  const n = v(e, !1, t);
                  t.appendChild(n);
                });
              else {
                const e = document.createElement("p");
                (e.id = "placeholder-text"),
                  (e.textContent =
                    'Нажмите на кнопку "Поиск селекторов", здесь появятся селекторы'),
                  Object.assign(e.style, {
                    flex: "1 1 100%",
                    color: "#888888",
                    fontStyle: "italic",
                    padding: "12px 0",
                    textAlign: "center",
                    margin: "0",
                  }),
                  t.appendChild(e);
              }
            })(r, s)
          ),
          u.addEventListener("click", async () => {
            try {
              const e = await navigator.clipboard.readText();
              (a.value = e), w(e);
            } catch (e) {
              console.error("Не удалось прочитать буфер обмена:", e),
                (0, p.showPopup)(
                  "Не удалось вставить из буфера обмена. Разрешите доступ к буферу обмена или скопируйте селектор вручную.",
                  "error",
                  4e3
                );
            }
          }),
          y.addEventListener("click", () => w(a.value)),
          a.addEventListener("keypress", (e) => {
            "Enter" === e.key && w(a.value);
          }),
          m.addEventListener("mouseenter", () => {
            (m.style.background = "#7a1bb8"),
              (m.style.transform = "scale(1.1)");
          }),
          m.addEventListener("mouseleave", () => {
            (m.style.background = "#8a2be2"), (m.style.transform = "scale(1)");
          }),
          m.addEventListener("click", () =>
            (function (e) {
              const t = document.getElementById("placeholder-text");
              t && t.remove();
              const n = v("Новый параметр", !0, e);
              e.appendChild(n);
              const o = n.querySelector('input[placeholder*="название"]');
              o &&
                setTimeout(() => {
                  o.focus(), o.select();
                }, 100),
                n.scrollIntoView({ behavior: "smooth", block: "nearest" });
            })(s)
          ),
          h.addEventListener("mouseenter", () => {
            (h.style.background = "#c82333"),
              (h.style.transform = "scale(1.1)");
          }),
          h.addEventListener("mouseleave", () => {
            (h.style.background = "#dc3545"), (h.style.transform = "scale(1)");
          }),
          h.addEventListener("click", () =>
            (function (e) {
              confirm("Очистить все селекторы?") &&
                e.querySelectorAll(".parameter-wrapper").forEach((e) => {
                  const t = e.querySelector(
                    'input[type="text"]:not([placeholder*="название"])'
                  );
                  t && (t.value = "");
                });
            })(s)
          ),
          k.addEventListener("click", () =>
            (function (e, t) {
              const n = e.value,
                o = i[n];
              if (
                !((e) =>
                  Object.values(e).some(
                    (e) =>
                      !!(
                        e &&
                        ((e.leafAnalyzatorsKeyWords &&
                          Object.values(e.leafAnalyzatorsKeyWords).some(
                            (e) => e.keyWords && e.keyWords.length > 0
                          )) ||
                          (e.nodeAnalyzatorsKeyWords &&
                            Object.values(e.nodeAnalyzatorsKeyWords).some(
                              (e) => e.keyWords && e.keyWords.length > 0
                            )))
                      )
                  ))(o)
              )
                return void (0, p.showPopup)(
                  "Для этого конфига поиск еще в разработке",
                  "warning",
                  3e3
                );
              const r = performance.now(),
                s = ((e, t) => {
                  const n = new l(e);
                  l.ancestorNode = n;
                  let o = n.getFirstChild(),
                    r = o.validate();
                  const s = [],
                    a = ((e) => {
                      const t = [];
                      for (let [n, o] of Object.entries(e)) {
                        const {
                            leafAnalyzatorsKeyWords: e,
                            nodeAnalyzatorsKeyWords: r,
                          } = o,
                          s = d(e, c),
                          a = d(r, c);
                        t.push({
                          paramName: n,
                          leafAnalyzators: s,
                          nodeAnalyzators: a,
                        });
                      }
                      return t;
                    })(t);
                  for (; r.node !== n.node; )
                    a.forEach(
                      ({
                        paramName: e,
                        leafAnalyzators: t,
                        nodeAnalyzators: n,
                      }) => {
                        if (r.isLeaf()) {
                          const n = b(t, r);
                          n.length && s.push(...x(e, n, r));
                        }
                        const o = b(n, r);
                        o.length && s.push(...x(e, o, r));
                      }
                    ),
                      (o = r.isLeaf() ? r.findNextNode() : r.getFirstChild()),
                      (r = o.validate());
                  return s;
                })(document.body, o);
              console.log("Parsing time:", performance.now() - r);
              const a = ((e) => {
                  var t, n;
                  return ((t = ((e) => {
                    const t = e.reduce((e, t) => {
                      if (!e.has(t.node)) {
                        const n = [];
                        return n.push(t), e.set(t.node, n), e;
                      }
                      const n = e.get(t.node);
                      return (
                        n.push(t),
                        ((e) => {
                          const t = e.reduce((e, t) => e + t.score, 0);
                          e.forEach((e) => (e.score = t));
                        })(n),
                        e.set(t.node, n),
                        e
                      );
                    }, new Map());
                    return Array.from(t.values()).flat();
                  })(e)),
                  (n = ["parameter", "analizatorType"]),
                  Object.values(
                    Object.groupBy(t, (e) => n.map((t) => e[t]).join("+"))
                  ).map((e) =>
                    ((e) => e.sort((e, t) => t.score - e.score)[0])(e)
                  )).map((e) => {
                    let { parameter: t, analizatorType: n, node: o } = e;
                    return (
                      "content" === n && (o = o.findNextNode()),
                      { parameter: t, selector: g(o.node), element: o.node }
                    );
                  });
                })(s),
                u = document.getElementById("placeholder-text");
              if ((u && u.remove(), 0 === a.length)) {
                if (0 === t.children.length) {
                  const e = document.createElement("p");
                  (e.textContent =
                    "Ничего не найдено. Попробуйте другой тип страницы."),
                    Object.assign(e.style, {
                      flex: "1 1 100%",
                      color: "#888888",
                      fontStyle: "italic",
                      padding: "12px 0",
                      textAlign: "center",
                      margin: "0",
                    }),
                    t.appendChild(e);
                }
                return void (0, p.showPopup)(
                  "Элементы не найдены. Попробуйте другой тип страницы.",
                  "warning",
                  3e3
                );
              }
              (0, p.showPopup)(`Найдено ${a.length} элементов`, "success", 2e3);
              const y = t.querySelectorAll(".parameter-wrapper");
              a.forEach((e) => {
                let n = null;
                y.forEach((t) => {
                  const o = t.querySelector("label");
                  o && o.textContent === e.parameter && (n = t);
                }),
                  n ||
                    ((n = v(e.parameter || "Без названия", !1, t)),
                    t.appendChild(n));
                const o = n.querySelector(
                  'input[type="text"]:not([placeholder*="название"])'
                );
                o &&
                  ((o.value = e.selector),
                  (o.readOnly = !0),
                  (o.title = e.parameter),
                  o.addEventListener("click", (e) => {
                    e.stopPropagation(), e.preventDefault();
                    const t = o.value.trim();
                    if (t)
                      try {
                        const e = document.querySelectorAll(t);
                        if (0 === e.length)
                          return (
                            console.warn(
                              "Элементы по селектору не найдены:",
                              t
                            ),
                            void (0, p.showPopup)(
                              "Элементы по селектору не найдены",
                              "warning",
                              3e3
                            )
                          );
                        Array.from(e).forEach((e) => {
                          e.scrollIntoView({
                            behavior: "smooth",
                            block: "center",
                          }),
                            f(e);
                        });
                      } catch (e) {
                        console.error("Ошибка при выполнении селектора:", e),
                          (0, p.showPopup)(
                            "Неверный CSS-селектор",
                            "error",
                            3e3
                          );
                      }
                  }));
              });
            })(r, s)
          ),
          E.addEventListener("click", () =>
            (function (e, t) {
              const n = ((e) => {
                const t = e.querySelectorAll(".parameter-wrapper"),
                  n = [];
                return (
                  t.forEach((e) => {
                    const t = e.querySelector("label"),
                      o = e.querySelector(
                        'input[type="text"]:not([placeholder*="название"])'
                      );
                    t &&
                      o &&
                      o.value.trim() &&
                      n.push({ name: t.textContent, selector: o.value.trim() });
                  }),
                  n
                );
              })(t);
              0 !== n.length
                ? (((e, t) => {
                    const n = {
                        configName: e,
                        parameters: t,
                        url: window.location.href,
                        timestamp: new Date().toISOString(),
                      },
                      o = new Blob([JSON.stringify(n, null, 2)], {
                        type: "application/json",
                      }),
                      r = URL.createObjectURL(o),
                      s = document.createElement("a");
                    (s.href = r),
                      (s.download = `selector-config-${e}-${Date.now()}.json`),
                      document.body.appendChild(s),
                      s.click(),
                      document.body.removeChild(s),
                      URL.revokeObjectURL(r);
                  })(e.value, n),
                  (0, p.showPopup)(
                    `Конфиг с ${n.length} параметрами успешно скачан!`,
                    "success",
                    3e3
                  ))
                : (0, p.showPopup)(
                    'Нет данных для сохранения. Сначала нажмите "Поиск селекторов" или добавьте параметры вручную.',
                    "warning",
                    4e3
                  );
            })(r, s)
          );
      })({
        expandButton: e,
        container: t,
        collapseBtn: o,
        select: s,
        resultsContainer: E,
        searchInput: u,
        pasteBtn: m,
        searchBtn: h,
        addParamBtn: C,
        clearAllBtn: L,
        parseBtn: S,
        downloadBtn: z,
      }),
      (function (e) {
        let t = !1,
          n = 0,
          o = 0;
        e.addEventListener("mousedown", (r) => {
          if (
            "BUTTON" === r.target.tagName ||
            "INPUT" === r.target.tagName ||
            "SELECT" === r.target.tagName ||
            "LABEL" === r.target.tagName ||
            r.target.closest("button") ||
            r.target.closest("input") ||
            r.target.closest("select") ||
            r.target.closest("label")
          )
            return;
          t = !0;
          const s = e.getBoundingClientRect();
          (n = r.clientX - s.left), (o = r.clientY - s.top), r.preventDefault();
        }),
          document.addEventListener("mousemove", (r) => {
            if (!t) return;
            const s = r.clientX - n,
              a = r.clientY - o,
              i = window.innerWidth - e.offsetWidth,
              l = window.innerHeight - e.offsetHeight,
              c = Math.max(0, Math.min(s, i)),
              d = Math.max(0, Math.min(a, l));
            (e.style.left = `${c}px`),
              (e.style.top = `${d}px`),
              (e.style.right = "auto"),
              (e.style.bottom = "auto");
          }),
          document.addEventListener("mouseup", () => {
            t = !1;
          });
      })(t);
  }
  function w(e) {
    if (e.trim())
      try {
        const t = document.querySelectorAll(e);
        if (0 === t.length)
          return void (0, p.showPopup)(
            "Элементы по указанному селектору не найдены",
            "warning",
            3e3
          );
        if (1 === t.length) {
          const e = t[0];
          e.scrollIntoView({ behavior: "smooth", block: "center" }),
            f(e),
            (0, p.showPopup)("Элемент найден и выделен", "success", 2e3);
        } else
          (0, p.showPopup)(`Найдено ${t.length} элементов`, "info", 2e3),
            Array.from(t).forEach((e) => {
              f(e);
            });
      } catch (e) {
        (0, p.showPopup)("Неверный CSS-селектор: " + e.message, "error", 3e3);
      }
    else (0, p.showPopup)("Пожалуйста, введите селектор", "warning", 3e3);
  }
  "loading" === document.readyState
    ? document.addEventListener("DOMContentLoaded", k)
    : k();
})();
