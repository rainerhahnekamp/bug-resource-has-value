import { resource } from '@angular/core';

describe('type inference resources', () => {
  const loader = () => Promise.resolve(1);
  const params = () => 1;

  describe('works as expected', () => {
    it('explicit type + no default', () => {
      const n = resource<number, number>({ loader, params });
      if (n.hasValue()) {
      } else if (n.isLoading()) {
      } else if (n.error()) {
      }
    });

    it('implicit type + no default', () => {
      const n = resource({ loader, params });
      if (n.hasValue()) {
      } else if (n.isLoading()) {
      } else if (n.error()) {
      }
    });
  });

  describe('fails when default value is provided', () => {
    it('implicit type + default', () => {
      const n = resource({ loader, params, defaultValue: 0 });
      if (n.hasValue()) {
      } else if (n.isLoading()) {
      } else if (n.error()) {
      }
    });

    it('explicit type + default', () => {
      const n = resource<number, number>({ loader, params, defaultValue: 0 });
      if (n.hasValue()) {
      } else if (n.isLoading()) {
      } else if (n.error()) {
      }
    });
  });
});
