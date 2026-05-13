type TNSFormPattern =
  | 'alphabetic'
  | 'at-least-one-digit'
  | 'bank-institution-number'
  | 'BRL-account-number'
  | 'CAD-account-number'
  | 'email'
  | 'http'
  | 'iban-length'
  | 'iban-letters'
  | 'iban-numbers'
  | 'iban-pattern'
  | 'nsn-max-length'
  | 'nsn-min-length'
  | 'routing-number'
  | 'sort-code'
  | 'swift'
  | 'tax-id'
  | 'telegram-length'
  | 'telegram'
  | 'transit-number'
  | 'url';

export namespace NSFormPattern {
  export function get(type: TNSFormPattern): RegExp {
    switch (type) {
      case 'email': {
        return new RegExp(
          /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/,
        );
      }

      case 'http': {
        return new RegExp(/^(https?:\/\/)?([a-z0-9-]+[.]{1}){1,3}\w{2,10}$/i);
      }

      case 'sort-code': {
        return new RegExp(/^\d{6}$/);
      }

      case 'routing-number': {
        return new RegExp(/^\d{8}$/);
      }

      case 'iban-pattern': {
        return new RegExp(/^[A-Z0-9\s]+$/);
      }

      case 'iban-letters': {
        return new RegExp(/^[A-Z]{2}/);
      }

      case 'iban-numbers': {
        return new RegExp(/^.{2}\d{2}/);
      }

      case 'iban-length': {
        return new RegExp(/^.{0,42}$/);
      }

      case 'swift': {
        return new RegExp(/^[A-Z]{4}([A-Z]{2}){2}[0-9]{3}$/i);
      }

      case 'BRL-account-number': {
        return new RegExp(/^\d{4,12}$/);
      }

      case 'CAD-account-number': {
        return new RegExp(/^\d{7,12}$/);
      }

      case 'tax-id': {
        return new RegExp(/^(?:\d{11}|\d{14})$/);
      }

      case 'bank-institution-number': {
        return new RegExp(/^\d{3}$/);
      }

      case 'transit-number': {
        return new RegExp(/^\d{5}$/);
      }

      case 'alphabetic': {
        return new RegExp(/^[\p{L}'\s]*$/u);
      }

      case 'telegram': {
        return new RegExp(/^([@+]?[a-zA-Z0-9_]+)?$/);
      }

      case 'telegram-length': {
        return new RegExp(/^([@+]?[^@+]{5,32})?$/);
      }

      case 'nsn-min-length': {
        return new RegExp(/^\+?[\d-]{6,}$/);
      }

      case 'nsn-max-length': {
        return new RegExp(/^\+?[\d-]{0,29}$/);
      }

      case 'url': {
        return new RegExp(
          /^(?!https?:\/\/)^(?:[a-z0-9-]+\.)+[a-zA-Z]{2,}(?:\/[^\s#]*)?(?:#[^\s]*)?$/i,
        );
      }

      case 'at-least-one-digit': {
        return new RegExp(/.*\d.*/);
      }
    }
  }
}
