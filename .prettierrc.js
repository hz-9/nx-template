const prettierConfig = require('@hz-9/prettier-config');

module.exports = {
  ...prettierConfig,
  plugins: [
    require.resolve('@trivago/prettier-plugin-sort-imports'),
  ],
  importOrder: [
    '^@core/(.*)$',
    '^@server/(.*)$',
    '^@hz-9/(.*)$',
    '^@hz-9-(.*)$',
    '^@/(.*)$',
    '^[./]',
  ],
  importOrderSeparation: true,
  importOrderSortSpecifiers: true,
  importOrderGroupNamespaceSpecifiers: true,
};
