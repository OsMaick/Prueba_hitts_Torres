import { TestBed, ComponentFixture } from '@angular/core/testing';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { provideNoopAnimations } from '@angular/platform-browser/animations';
import { of } from 'rxjs';
import { UsuarioForm } from './usuario-form';
import { Usuarios } from '../services/usuarios';
describe('UsuarioForm', () => {
  let fixture: ComponentFixture<UsuarioForm>;
  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [UsuarioForm], providers: [
      provideNoopAnimations(),
      { provide: MAT_DIALOG_DATA, useValue: null },
      { provide: MatDialogRef, useValue: { close: () => {} } },
      { provide: MatSnackBar, useValue: { open: () => {} } },
      { provide: Usuarios, useValue: { departamentos: () => of([]), cargos: () => of([]) } }
    ] }).compileComponents();
    fixture = TestBed.createComponent(UsuarioForm);
    fixture.detectChanges();
  });
  it('crea el formulario con los campos requeridos', () => {
    expect(fixture.componentInstance.form.invalid).toBeTrue();
  });
});
