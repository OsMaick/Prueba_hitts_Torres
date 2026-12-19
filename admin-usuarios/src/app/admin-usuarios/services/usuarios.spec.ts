import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting, HttpTestingController } from '@angular/common/http/testing';
import { Usuarios } from './usuarios';
describe('Usuarios', () => {
  it('solicita la página y los filtros indicados', () => {
    TestBed.configureTestingModule({ providers: [provideHttpClient(), provideHttpClientTesting()] });
    const service = TestBed.inject(Usuarios);
    const http = TestBed.inject(HttpTestingController);
    service.fetchUsuarios(2, 10, 'Ana').subscribe();
    const request = http.expectOne(r => r.params.get('page') === '2' && r.params.get('search') === 'Ana');
    expect(request.request.params.get('per_page')).toBe('10');
    request.flush({ data: [], meta: { total: 0 } });
    http.verify();
  });
});
