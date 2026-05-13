import { Directive, Inject, Input, NgZone, Optional } from '@angular/core';
import { AbstractControl, NgControl } from '@angular/forms';

@Directive({
  standalone: true,
  selector: '[ngDisabled]',
})
export class DisabledDirective {
  @Input('ngDisabled') private set ngDisabled(value: boolean) {
    this.ngZone.runOutsideAngular(() => {
      queueMicrotask(() => {
        value ? this.control.disable() : this.control.enable();
      });
    });
  }

  constructor(
    @Optional() @Inject(NgControl) private formControl: NgControl,
    private ngZone: NgZone,
  ) {}

  private get control(): AbstractControl<any, any> {
    return this.formControl?.control;
  }
}
