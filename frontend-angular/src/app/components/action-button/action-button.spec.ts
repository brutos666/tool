import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActionButton } from './action-button';
import { Button } from './button.js';
import { inputBinding, Signal, signal } from '@angular/core';

describe('ActionButton', () => {
  let component: ActionButton;
  let fixture: ComponentFixture<ActionButton>;
  let buttonDataSignal: Signal<Button>;
  const buttonTypeSignal = signal<'icon' | 'menu' | 'label' | 'primary' | 'ghost' | 'item-like'>(
    'menu',
  );

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ActionButton],
    }).compileComponents();

    buttonDataSignal = signal<Button>(new Button('id', 'Libellé', 'Description', '+'));
    fixture = TestBed.createComponent(ActionButton, {
      bindings: [
        inputBinding('data', buttonDataSignal),
        inputBinding('buttonType', buttonTypeSignal),
      ],
    });
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
