import { Component, ViewChild, inject, effect } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatPaginatorModule, PageEvent } from '@angular/material/paginator';
import { MatSort, MatSortModule } from '@angular/material/sort';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Router } from '@angular/router';
import { Usuarios, UsuarioDTO } from '../services/usuarios';
import { UsuarioForm } from '../usuario-form/usuario-form';
import { ConfirmDialog } from '../confirm-dialog/confirm-dialog';
import { AuthService } from '../../auth/auth.service';

@Component({
  selector: 'app-usuarios-list',
  standalone: true,
  imports: [CommonModule, MatTableModule, MatPaginatorModule, MatSortModule, MatDialogModule,
    MatIconModule, MatButtonModule, MatFormFieldModule, MatInputModule, MatSelectModule],
  templateUrl: './usuarios-list.html',
  styleUrls: ['./usuarios-list.scss']
})
export class UsuariosList {
  private readonly service = inject(Usuarios);
  private readonly dialog = inject(MatDialog);
  private readonly snack = inject(MatSnackBar);
  private readonly router = inject(Router);
  private readonly auth = inject(AuthService);
  @ViewChild(MatSort) sort!: MatSort;
  page = 1;
  perPage = 10;
  total = 0;
  loading = false;
  error = '';
  globalSearch = '';
  filtros = { departamentoId: '', cargoId: '' };
  departamentos: { id: number; nombre: string }[] = [];
  cargos: { id: number; nombre: string }[] = [];
  displayedColumns = ['usuario', 'nombres', 'apellidos', 'departamento', 'cargo', 'email', 'acciones'];
  dataSource = new MatTableDataSource<UsuarioDTO>();

  constructor() {
    this.dataSource.sortingDataAccessor = (row, key) => {
      if (key === 'departamento') return row.departamento?.nombre ?? '';
      if (key === 'cargo') return row.cargo?.nombre ?? '';
      return String(row[key as keyof UsuarioDTO] ?? '');
    };
    effect(() => { this.dataSource.data = this.service.usuarios(); });
  }

  ngOnInit(): void {
    this.service.departamentos().subscribe({ next: rows => this.departamentos = rows, error: () => {} });
    this.service.cargos().subscribe({ next: rows => this.cargos = rows, error: () => {} });
    this.loadPage();
  }

  ngAfterViewInit(): void { this.dataSource.sort = this.sort; }

  filtrar(): void {
    this.page = 1;
    this.loadPage();
  }

  applyFilter(term: string): void {
    this.globalSearch = term.trim();
    this.filtrar();
  }

  onPageChange(event: PageEvent): void {
    this.page = event.pageIndex + 1;
    this.perPage = event.pageSize;
    this.loadPage();
  }

  loadPage(): void {
    this.loading = true;
    this.error = '';
    this.service.fetchUsuarios(this.page, this.perPage, this.globalSearch,
      this.filtros.departamentoId, this.filtros.cargoId).subscribe({
      next: res => { this.total = res.meta.total; this.loading = false; },
      error: () => { this.loading = false; this.error = 'No se pudo cargar la lista. Intenta de nuevo.'; }
    });
  }

  openForm(usuario?: UsuarioDTO): void {
    this.dialog.open(UsuarioForm, { data: usuario ?? null, width: '620px', maxWidth: '94vw' })
      .afterClosed().subscribe(saved => { if (saved) this.loadPage(); });
  }

  confirmDelete(id: number): void {
    this.dialog.open(ConfirmDialog, { data: { text: '¿Eliminar este usuario?' } })
      .afterClosed().subscribe(confirmed => {
        if (!confirmed) return;
        this.service.delete(id).subscribe({
          next: () => {
            if (this.page > 1 && (this.page - 1) * this.perPage >= this.total - 1) this.page--;
            this.loadPage();
            this.snack.open('Usuario eliminado', 'Cerrar', { duration: 3000 });
          },
          error: () => this.snack.open('No se pudo eliminar el usuario', 'Cerrar', { duration: 4000 })
        });
      });
  }

  logout(): void {
    this.auth.logout();
    this.router.navigate(['/login']);
  }
}
