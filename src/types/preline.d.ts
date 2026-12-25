/** Preline ships no types for its "non-auto" files, the ones that wait for us to start them. */
type PrelinePlugin = { default: { autoInit(): void } };

declare module "preline/plugins/accordion-non-auto" {
  const plugin: PrelinePlugin;
  export default plugin.default;
}
declare module "preline/plugins/collapse-non-auto" {
  const plugin: PrelinePlugin;
  export default plugin.default;
}
declare module "preline/plugins/dropdown-non-auto" {
  const plugin: PrelinePlugin;
  export default plugin.default;
}
