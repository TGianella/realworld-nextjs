export default {
  extends: ["stylelint-config-standard", "stylelint-config-clean-order/error"],
  rules: {
    "selector-class-pattern": "^[a-z][a-zA-Z0-9]*(-?[a-zA-Z0-9]+)*$",
  },
};
