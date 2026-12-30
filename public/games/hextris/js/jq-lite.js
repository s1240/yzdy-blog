/*! minimal $ for Hextris - covers ready/on/css/html/attr/show/hide/fadeIn/fadeOut */
(function(w){
  function Q(sel, ctx){
    if (typeof sel === 'function') { return Q.ready(sel); }
    if (sel && sel.nodeType) return new W([sel]);
    if (sel instanceof W) return sel;
    ctx = ctx || document;
    var nodes;
    if (typeof sel === 'string') {
      if (sel.charAt(0) === '<' && sel.charAt(sel.length-1) === '>') {
        var d = document.createElement('div'); d.innerHTML = sel; nodes = Array.prototype.slice.call(d.childNodes);
      } else {
        nodes = Array.prototype.slice.call(ctx.querySelectorAll(sel));
      }
    } else if (Array.isArray(sel)) nodes = sel;
    else nodes = [];
    return new W(nodes);
  }
  function W(nodes){ this.nodes = nodes || []; this.length = this.nodes.length; if (this.nodes[0]) this[0] = this.nodes[0]; }
  W.prototype = {
    each: function(fn){ this.nodes.forEach(function(n,i){ fn.call(n,i,n); }); return this; },
    on: function(ev, fn){ return this.each(function(){ this.addEventListener(ev, fn, false); }); },
    off: function(ev, fn){ return this.each(function(){ this.removeEventListener(ev, fn, false); }); },
    css: function(k,v){
      if (typeof k === 'object') { for (var p in k) this.css(p,k[p]); return this; }
      if (v === undefined) return this.nodes[0] ? getComputedStyle(this.nodes[0])[k] : undefined;
      return this.each(function(){ this.style[k] = v; });
    },
    attr: function(k,v){
      if (v === undefined) return this.nodes[0] ? this.nodes[0].getAttribute(k) : undefined;
      return this.each(function(){ this.setAttribute(k,v); });
    },
    html: function(h){
      if (h === undefined) return this.nodes[0] ? this.nodes[0].innerHTML : undefined;
      return this.each(function(){ this.innerHTML = h; });
    },
    text: function(t){
      if (t === undefined) return this.nodes[0] ? this.nodes[0].textContent : undefined;
      return this.each(function(){ this.textContent = t; });
    },
    show: function(){ return this.css('display',''); },
    hide: function(){ return this.css('display','none'); },
    fadeIn: function(ms){ ms=ms||200; return this.each(function(){ var el=this; el.style.opacity=0; el.style.display=''; el.style.transition='opacity '+ms+'ms'; requestAnimationFrame(function(){ el.style.opacity=1; }); }); },
    fadeOut: function(ms){ ms=ms||200; return this.each(function(){ var el=this; el.style.transition='opacity '+ms+'ms'; el.style.opacity=0; setTimeout(function(){ el.style.display='none'; }, ms); }); },
    fadeTo: function(ms, op){ return this.each(function(){ this.style.transition='opacity '+(ms||200)+'ms'; this.style.opacity=op; }); },
    addClass: function(c){ return this.each(function(){ this.classList.add(c); }); },
    removeClass: function(c){ return this.each(function(){ this.classList.remove(c); }); },
    hasClass: function(c){ return this.nodes[0] && this.nodes[0].classList.contains(c); },
    width: function(){ return this.nodes[0] ? this.nodes[0].offsetWidth : 0; },
    height: function(){ return this.nodes[0] ? this.nodes[0].offsetHeight : 0; },
    append: function(x){ return this.each(function(){ if (typeof x==='string') this.insertAdjacentHTML('beforeend', x); else if (x.nodes) x.nodes.forEach(function(n){ this.appendChild(n); }.bind(this)); else this.appendChild(x); }); },
    remove: function(){ return this.each(function(){ if (this.parentNode) this.parentNode.removeChild(this); }); },
    click: function(fn){ return fn ? this.on('click', fn) : this.each(function(){ this.click(); }); }
  };
  Q.ready = function(fn){
    if (document.readyState !== 'loading') fn();
    else document.addEventListener('DOMContentLoaded', fn);
  };
  Q.fn = W.prototype;
  w.$ = w.jQuery = Q;
})(window);
