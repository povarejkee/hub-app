import { MaskitoOptions, MaskitoPlugin, maskitoUpdateElement } from '@maskito/core';

export class MaskitoBuilder {
  private static readonly EMAIL_ALLOWED_CHARS: RegExp = /^[\w\s@.-]*$/;
  private static readonly MULTIPLE_SPACES: RegExp = /\s{2,}/;
  private static readonly ALL_CHARS: RegExp = /^.*$/;

  public static getMaskWithDefault(
    defaultValue: number | string,
    baseMask?: MaskitoOptions,
  ): MaskitoOptions {
    const mask: MaskitoOptions = baseMask || {
      mask: MaskitoBuilder.ALL_CHARS,
      postprocessors: [],
      plugins: [],
    };

    return {
      ...mask,
      plugins: [
        ...mask.plugins,
        MaskitoBuilder.defaultValuePlugin(defaultValue),
      ],
    };
  }

  public static emailMask(): MaskitoOptions {
    return {
      mask: MaskitoBuilder.EMAIL_ALLOWED_CHARS,
      plugins: [
        MaskitoBuilder.trimValuePlugin(),
        MaskitoBuilder.collapseSpacesPlugin(),
      ],
    };
  }

  private static collapseSpacesPlugin(): MaskitoPlugin {
    return (element: HTMLInputElement) => {
      const inputHandler: (event: InputEvent) => void = (event: InputEvent) => {
        const currentValue: string = element.value;
        const shouldCollapseSpaces: boolean =
          event.data !== ' ' && MaskitoBuilder.MULTIPLE_SPACES.test(currentValue);

        if (shouldCollapseSpaces) {
          const newValue: string = currentValue.replace(/\s+/g, ' ');

          if (newValue !== currentValue) {
            maskitoUpdateElement(element, newValue);
          }
        }
      };

      element.addEventListener('input', inputHandler);

      return () => {
        element.removeEventListener('input', inputHandler);
      };
    };
  }

  private static trimValuePlugin(): MaskitoPlugin {
    return (element: HTMLInputElement) => {
      const blurHandler: () => void = () => {
        const trimmedValue: string = element.value.replace(/\s+/g, ' ').trim();

        if (element.value !== trimmedValue) {
          maskitoUpdateElement(element, trimmedValue);
        }
      };

      element.addEventListener('blur', blurHandler);

      return () => {
        element.removeEventListener('blur', blurHandler);
      };
    };
  }

  private static defaultValuePlugin(defaultValue: number | string): MaskitoPlugin {
    const defaultStr: string = defaultValue?.toString();

    return element => {
      // prevent early value update
      requestAnimationFrame(() => {
        if (!element.value.trim()) {
          maskitoUpdateElement(element, defaultStr);
        }
      });

      const keydownHandler: (event: KeyboardEvent) => void = (event: KeyboardEvent) => {
        const isControlKey: boolean = event.key.length > 1 || event.key === ' ';

        if (element.value === '0' && !isControlKey) {
          maskitoUpdateElement(element, '');
        }

        const shouldBlockLeadingZero: boolean =
          event.key === '0' &&
          element.selectionStart === 0 &&
          element.value.length > 0 &&
          !element.value.startsWith('0');

        if (shouldBlockLeadingZero) {
          event.preventDefault();
        }
      };

      const blurHandler: () => void = () => {
        if (!element.value.trim()) {
          maskitoUpdateElement(element, defaultStr);
        }
      };

      element.addEventListener('keydown', keydownHandler);
      element.addEventListener('blur', blurHandler);

      return () => {
        element.removeEventListener('keydown', keydownHandler);
        element.removeEventListener('blur', blurHandler);
      };
    };
  }
}
