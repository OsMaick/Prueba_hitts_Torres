import { TestBed } from '@angular/core/testing';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { ConfirmDialog } from './confirm-dialog';
describe('ConfirmDialog', () => {
  it('muestra el mensaje y permite cancelar', async () => {
    const close = jasmine.createSpy('close');
    await TestBed.configureTestingModule({ imports: [ConfirmDialog], providers: [
      { provide: MAT_DIALOG_DATA, useValue: { text: '¿Continuar?' } },
      { provide: MatDialogRef, useValue: { close } }
    ] }).compileComponents();
    const fixture = TestBed.createComponent(ConfirmDialog);
    fixture.detectChanges();
    expect(fixture.nativeElement.textContent).toContain('¿Continuar?');
    fixture.componentInstance.dialog.close(false);
    expect(close).toHaveBeenCalledWith(false);
  });
});
