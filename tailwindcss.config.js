module.exports = {
  purge: [],
  darkMode: false, // or 'media' or 'class'
  theme: {
    extend: {
      screens: {
        lmd: { max: "48rem" }, // @media (max-width: 768px)
      },
    },
  },
  variants: {
    extend: {},
  },
  plugins: [],
};
