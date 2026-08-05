const stamp = () => new Date().toISOString().slice(11, 19);
module.exports = {
  info: (...a) => console.log(`[${stamp()}] ℹ`, ...a),
  step: (...a) => console.log(`[${stamp()}] ▶`, ...a),
  error: (...a) => console.error(`[${stamp()}] ✖`, ...a),
};
