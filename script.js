const secret =
  "PHAKICAgICAgICAgIHN0eWxlPSJ0ZXh0LWFsaWduOiBjZW50ZXI7IGZvbnQtc2l6ZTogMi41cmVtOyBtYXJnaW46IDAiCiAgICAgICAgICBhcmlhLWhpZGRlbj0idHJ1ZSIKICAgICAgICA+CiAgICAgICAgICDwn46ECiAgICAgICAgPC9wPgogICAgICAgIDxwPk1lcnJ5IENocmlzdG1hcy48L3A+CiAgICAgICAgPHA+CiAgICAgICAgICBJIGhvcGUgdG9kYXkgYnJpbmdzIHlvdSBzb21ldGhpbmcgdGhhdCBtYWtlcyB5b3Ugc21pbGUsIGFuZCBhIGxpdHRsZQogICAgICAgICAgcGVhY2UgdG9vLgogICAgICAgIDwvcD4KICAgICAgICA8cD4KICAgICAgICAgIFRoZXJl4oCZcyBzb21ldGhpbmcgSSBzaG91bGQgaGF2ZSBzYWlkIGJldHRlcjogdGhhbmsgeW91LiBZb3VyIGtpbmRuZXNzCiAgICAgICAgICBzdGF5ZWQgd2l0aCBzb21lb25lIGxvbmdlciB0aGFuIHlvdSBtaWdodCB0aGluay4KICAgICAgICA8L3A+CiAgICAgICAgPHA+CiAgICAgICAgICBJ4oCZbSBhbHNvIHNvcnJ5LiBJIGh1cnQgeW91LCBhbmQgeW91IGRlc2VydmVkIGJldHRlci4gSeKAmW0gbm90IHdyaXRpbmcgdG8KICAgICAgICAgIGV4cGxhaW4gaXQgYXdheSBvciB0byBhc2sgZm9yIGFueXRoaW5nLgogICAgICAgIDwvcD4KICAgICAgICA8cD4KICAgICAgICAgIFlvdSBkb27igJl0IGhhdmUgdG8gcmVwbHkuIEkganVzdCBob3BlIHlvdeKAmXJlIHdlbGwsIGFuZCB0aGF0IHRoZSBuZXcgeWVhcgogICAgICAgICAgaXMgZ29vZCB0byB5b3UuCiAgICAgICAgPC9wPgogICAgICAgIDxwPllvdSBkb27igJl0IGhhdmUgdG8ga25vdyB3aG8gSSBhbS4g8J+SmjwvcD4=";
document.getElementById("open").onclick = () => {
  const n = document.getElementById("note");
  document.getElementById("cover").hidden = true;
  n.innerHTML = new TextDecoder().decode(
    Uint8Array.from(atob(secret), (c) => c.charCodeAt(0)),
  );
  n.hidden = false;
  n.focus();
};
for (let i = 0; i < 24; i++) {
  const f = document.createElement("span");
  f.className = "snow";
  f.textContent = "❄";
  f.setAttribute("aria-hidden", "true");
  f.style.cssText = `left:${Math.random() * 96}%;animation-duration:${7 + Math.random() * 8}s;animation-delay:${-Math.random() * 15}s;font-size:${0.6 + Math.random()}rem`;
  document.body.append(f);
}
