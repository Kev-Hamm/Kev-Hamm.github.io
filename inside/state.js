// Only the divider position belongs in a shared URL.
function position(hash) {
  const match = /^#light=(100|[1-9]?\d)$/.exec(hash);
  return match ? Number(match[1]) : 62;
}

function permalink(base, value) {
  return new URL('/inside/#light=' + value, base).href;
}
