function i(t,r){let n=r.trim();if(n==="")return t;let e=t.includes("?")?"&":"?";return`${t}${e}text=${encodeURIComponent(n)}`}export{i as a};
