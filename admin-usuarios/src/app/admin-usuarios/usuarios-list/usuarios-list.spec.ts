import { TestBed, ComponentFixture } from '@angular/core/testing';
import { signal } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { provideNoopAnimations } from '@angular/platform-browser/animations';
import { Router } from '@angular/router';
import { of } from 'rxjs';
import { UsuariosList } from './usuarios-list';
import { Usuarios } from '../services/usuarios';
import { AuthService } from '../../auth/auth.service';
describe('UsuariosList', () => {
  let fixture: ComponentFixture<UsuariosList>;
  const fetch = jasmine.createSpy('fetch').and.returnValue(of({ data: [], meta: { total: 0 } }));
  beforeEach(async () => {
    fetch.calls.reset();
    await TestBed.configureTestingModule({ imports: [UsuariosList], providers: [
      provideNoopAnimations(),
      { provide: Usuarios, useValue: { usuarios: signal([]), fetchUsuarios: fetch, departamentos: () => of([]), cargos: () => of([]) } },
      { provide: MatDialog, useValue: {} },
      { provide: MatSnackBar, useValue: { open: () => {} } },
      { provide: Router, useValue: { navigate: () => {} } },
      { provide: AuthService, useValue: {} }
    ] }).compileComponents();
    fixture = TestBed.createComponent(UsuariosList);
    fixture.detectChanges();
  });
  it('solicita la primera página una sola vez', () => {
    expect(fetch).toHaveBeenCalledTimes(1);
    expect(fetch).toHaveBeenCalledWith(1, 10, '', '', '');
  });
  it('reinicia la página al buscar', () => {
    fixture.componentInstance.onPageChange({ pageIndex: 1, pageSize: 10, length: 20 });
    fixture.componentInstance.applyFilter(' Ana ');
    expect(fetch).toHaveBeenCalledWith(1, 10, 'Ana', '', '');
  });
});
