import {
  afterRenderEffect,
  AfterViewInit,
  Component,
  computed,
  ElementRef,
  inject,
  input,
  model,
  SecurityContext,
  signal,
  viewChild,
} from '@angular/core';
import { NodeElement } from '../common/NodeElement.js';
import { DomSanitizer } from '@angular/platform-browser';
import { Focusable } from '../../directives/focusable';

@Component({
  imports: [],
  selector: 'text-input',
  styleUrl: './text-input.scss',
  templateUrl: './text-input.html',
  hostDirectives: [{ directive: Focusable, inputs: ['hidden'] }],
  providers: [{ provide: NodeElement, useExisting: TextInput }],
  host: {
    '[class.empty]': 'empty()',
    '(keydown)': 'onKeyDown($event)',
  },
})
export class TextInput extends NodeElement implements AfterViewInit {
  name = 'TextInput';

  private sanitizer = inject(DomSanitizer);
  private focusable = inject(Focusable, { self: true });
  editable = input<boolean>(true);

  private input = viewChild.required<ElementRef>('input');

  id = input.required<string>();
  label = input.required<string>();
  value = model<string>('');
  placeholder = input<string>('');
  inputValue: string = '';
  empty = signal<boolean>(false);

  safeValue = computed(() => this.sanitizer.sanitize(SecurityContext.HTML, this.value()) || '');

  private inside: boolean = false;

  constructor() {
    super();

    // Astuce pour mettre à jour la valeur au format HTML lorsqu'il y a une actualisation des données
    afterRenderEffect(() => {
      this.empty.set(this.value().trim().length === 0);
      if (this.value() && this.inside) {
        this.input().nativeElement.innerText = this.input().nativeElement.innerHTML;
      }
    });
  }

  ngAfterViewInit(): void {
    this.focusable.setElement(this.input().nativeElement);
  }

  enter() {
    const input = this.input();
    this.inside = true;
    this.inputValue = input.nativeElement.innerHTML;
    input.nativeElement.innerText = this.inputValue;
  }
  change() {
    const input = this.input();
    this.inputValue = input.nativeElement.innerText;
    this.empty.set(this.inputValue.replace(/\s+/g, ' ').trim().length === 0);
  }
  exit() {
    const input = this.input();
    this.inside = false;
    const safeValue = this.sanitizer.sanitize(SecurityContext.HTML, this.inputValue) || '';
    input.nativeElement.innerHTML = safeValue;
    this.value.set(input.nativeElement.innerHTML);
  }

  onKeyDown(event: KeyboardEvent) {
    if (this.inside && event.key === 'Enter') {
      event.preventDefault();
      document.execCommand('insertLineBreak');
      this.change();
      return;
    }
    if (this.inside && !['Escape', 'Tab'].includes(event.key)) {
      event.stopPropagation();
    }
  }
}
