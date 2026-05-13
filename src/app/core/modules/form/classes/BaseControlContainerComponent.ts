import {
  DestroyRef,
  Directive,
  inject,
  input,
  InputSignal,
  OnInit,
  output,
  OutputEmitterRef,
} from '@angular/core';
import { AbstractControl, ControlContainer, FormGroup } from '@angular/forms';

@Directive({
  standalone: true,
})
export abstract class BaseControlContainerComponent<T = any> implements OnInit {
  private parentContainer: ControlContainer = inject(ControlContainer);
  protected destroyRef: DestroyRef = inject(DestroyRef);
  protected parentFormGroup!: FormGroup;

  protected controlKey: InputSignal<string> = input.required();
  protected data: InputSignal<T> = input(null);

  protected ready: OutputEmitterRef<void> = output();

  ngOnInit(): void {
    this.parentFormGroup = this.parentContainer.control as FormGroup;
    this.init();
    this.ready.emit();
  }

  protected abstract init(): void;

  protected addControl(name: string, control: AbstractControl): void {
    this.parentFormGroup.addControl(name, control);
  }

  protected removeControl(name: string): void {
    this.parentFormGroup.removeControl(name);
  }

  protected getControl<U extends AbstractControl = AbstractControl>(
    controlName: string,
    controlKey: string = this.controlKey(),
  ): U {
    return this.parentFormGroup?.controls[controlKey]?.get(controlName) as U;
  }
}
