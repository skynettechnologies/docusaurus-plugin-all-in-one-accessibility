import {Joi} from '@docusaurus/utils-validation';
import type {
  Plugin,
  OptionValidationContext,
} from '@docusaurus/types';
import type {PluginOptions, Options} from './options';

export default function pluginAllinOneAccessibility(
  options: PluginOptions,
): Plugin | null {
  return {
    name: 'docusaurus-plugin-all-in-one-accessibility',

    contentLoaded({actions}) {
      const {addRoute} = actions;

      actions.setGlobalData(options);
      addRoute({
        path: '/all-in-one-accessibility',
          component: '@site/plugins/docusaurus-plugin-all-in-one-accessibility/src/components/Settings/index.tsx',
          exact: true,
        });
    },
    injectHtmlTags() {
      return {
        headTags: [
          {
            tagName: 'script',
            attributes: {
              async: true,
              src: 'https://www.skynettechnologies.com/accessibility/js/all-in-one-accessibility-js-widget-minify.js?colorcode=#420083&token=&position=bottom_right',
              id: 'aioa-adawidget',
            },
          },
        ],
      };
    },
  };
}

const pluginOptionsSchema = Joi.object<PluginOptions>({
});

export function validateOptions({
  validate,
  options,
}: OptionValidationContext<Options, PluginOptions>): PluginOptions {
  return validate(pluginOptionsSchema, options);
}

export type {PluginOptions, Options};