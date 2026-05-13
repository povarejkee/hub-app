import { Directive, Input, OnInit } from '@angular/core';
import { FactoryResolveDirective } from '@noda-lib/utils/directives';

type NgValueCtx = { ngValue: any };
@Directive({
  standalone: true,
  selector: '[ngValue]',
})
export class ValueDirective extends FactoryResolveDirective<null> implements OnInit {
  private ctx: NgValueCtx = { ngValue: null };

  @Input('ngValue')
  private set ngValue(value: any) {
    this.ctx.ngValue = value;
  }

  ngOnInit(): void {
    this.insertTemplate(this.ctx);
  }
}
