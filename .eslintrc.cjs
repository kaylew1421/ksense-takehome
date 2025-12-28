module.exports = {
  env: {
    node: true,
    jest: true,
    es2022: true,
  },
  extends: ["eslint:recommended"],
  rules: {
    // Keep it simple for take-home cleanliness
    "no-unused-vars": "warn",
  },
};
